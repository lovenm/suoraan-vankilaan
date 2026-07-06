import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { sharedStyles } from "./shared-styles";

@customElement("prison-readout")
export class PrisonReadout extends LitElement {
  @property({ type: String })
  prisonName = "Unknown";

  @property({ type: String })
  distanceLabel = "Location needed";

  @property({ type: String })
  address = "";

  @property({ type: String })
  sourceUrl = "";

  @property({ type: String })
  mapsUrl = "";

  @property({ type: Boolean })
  hasHeading = false;

  render() {
    return html`
      <h2 class="prison-heading">
        <a
          class="text-link"
          href=${this.sourceUrl}
          target="_blank"
          rel="noreferrer"
          >${this.prisonName}</a
        >
      </h2>
      <p class="distance">${this.distanceLabel}</p>
      <p class="address">${this.address}</p>
      <a
        class="maps-link text-link"
        href=${this.mapsUrl}
        target="_blank"
        rel="noreferrer"
      >
        Open in Google Maps
      </a>
      ${
        !this.hasHeading
          ? html`<p class="hint">
              Compass heading is unavailable in this browser, so only prison
              info and distance are shown.
            </p>`
          : null
      }
    `;
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: 16px;
        align-items: center;
        text-align: center;
      }

      .prison-heading {
        font-size: clamp(1.5rem, 5vw, 2.6rem);
        font-weight: 850;
        line-height: 0.98;
        text-wrap: balance;
      }

      .distance {
        color: rgb(246 241 232 / 0.84);
        font-size: clamp(1.05rem, 3vw, 1.4rem);
        font-weight: 700;
      }

      .address,
      .hint {
        color: rgb(246 241 232 / 0.7);
        font-size: 0.95rem;
        line-height: 1.45;
      }

      .maps-link {
        color: #f7c35f;
        font-size: 0.95rem;
        font-weight: 800;
      }

      @media (min-width: 860px) {
        :host {
          align-items: flex-start;
          text-align: left;
        }
      }
    `,
  ];
}
