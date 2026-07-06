import { html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";
import {
  type Coordinates,
  findNearestPrison,
  formatDistance,
  normalizeDegrees,
} from "../geo";
import { prisons } from "../prisons";
import "./app-layout";
import "./direction-indicator";
import "./permission-prompt";
import "./prison-readout";
import type { PermissionState } from "./types";

const googleMapsUrl = ({ latitude, longitude }: Coordinates) =>
  `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

type DeviceOrientationWithCompass = DeviceOrientationEvent & {
  readonly webkitCompassHeading?: number;
};

const getOrientationPermission = () => {
  const orientationEvent =
    DeviceOrientationEvent as typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<PermissionState | "granted" | "denied">;
    };

  return orientationEvent.requestPermission?.();
};

const headingFromEvent = (event: DeviceOrientationWithCompass) => {
  if (typeof event.webkitCompassHeading === "number") {
    return normalizeDegrees(event.webkitCompassHeading);
  }

  if (event.absolute === true && typeof event.alpha === "number") {
    return normalizeDegrees(360 - event.alpha);
  }

  return null;
};

@customElement("vankilaan-app")
export class App extends LitElement {
  @state()
  private location: Coordinates | null = null;

  @state()
  private heading: number | null = null;

  @state()
  private locationState: PermissionState = "idle";

  @state()
  private orientationState: PermissionState = "idle";

  @state()
  private statusMessage = "";

  private watchId: number | null = null;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener(
      "deviceorientationabsolute",
      this.handleOrientation,
    );
    window.addEventListener("deviceorientation", this.handleOrientation);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener(
      "deviceorientationabsolute",
      this.handleOrientation,
    );
    window.removeEventListener("deviceorientation", this.handleOrientation);

    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
  }

  private readonly handleOrientation = (event: DeviceOrientationEvent) => {
    const nextHeading = headingFromEvent(event as DeviceOrientationWithCompass);

    if (nextHeading === null) {
      return;
    }

    this.heading = nextHeading;
    this.orientationState = "active";
  };

  private readonly enableLocation = () => {
    if (!("geolocation" in navigator)) {
      this.locationState = "unsupported";
      this.statusMessage = "Geolocation is not available in this browser.";
      return;
    }

    this.locationState = "pending";
    this.statusMessage = "Waiting for your location...";

    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
    }

    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        this.location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        this.locationState = "active";
        this.statusMessage = "Location active.";
      },
      (error) => {
        this.locationState = "blocked";
        this.location = null;
        this.statusMessage =
          error.code === GeolocationPositionError.PERMISSION_DENIED
            ? "Location permission was denied."
            : "Could not read your location.";
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 15000,
      },
    );
  };

  private readonly enableOrientation = async () => {
    if (!("DeviceOrientationEvent" in window)) {
      this.orientationState = "unsupported";
      return;
    }

    this.orientationState = "pending";

    try {
      const permission = await getOrientationPermission();

      if (permission === "denied") {
        this.orientationState = "blocked";
        return;
      }

      this.orientationState = this.heading === null ? "idle" : "active";
    } catch {
      this.orientationState = "blocked";
    }
  };

  private readonly enableSensors = () => {
    this.enableLocation();
    void this.enableOrientation();
  };

  private get nearest() {
    return this.location === null
      ? null
      : findNearestPrison(this.location, prisons);
  }

  private get compassRotation() {
    const nearest = this.nearest;

    if (nearest === null) {
      return 0;
    }

    return this.heading === null
      ? normalizeDegrees(nearest.bearing)
      : normalizeDegrees(nearest.bearing - this.heading);
  }

  render() {
    const nearest = this.nearest;
    const hasLocation = this.locationState === "active" && nearest !== null;
    const hasHeading = this.heading !== null;

    if (!hasLocation) {
      return html`
        <app-layout>
          <permission-prompt
            .locationState=${this.locationState}
            .orientationState=${this.orientationState}
            .statusMessage=${this.statusMessage}
            @enable-sensors=${this.enableSensors}
          ></permission-prompt>
        </app-layout>
      `;
    }

    return html`
      <app-layout>
        ${
          hasHeading
            ? html`<section class="direction" aria-label="Direction">
                <direction-indicator
                  .rotation=${this.compassRotation}
                ></direction-indicator>
              </section>`
            : null
        }

        <prison-readout
          .prisonName=${nearest.prison.name}
          .distanceLabel=${`${formatDistance(nearest.distance)} away`}
          .address=${nearest.prison.address}
          .sourceUrl=${nearest.prison.sourceUrl}
          .mapsUrl=${googleMapsUrl(nearest.prison.coordinates)}
          .hasHeading=${hasHeading}
        ></prison-readout>
      </app-layout>
    `;
  }
}
