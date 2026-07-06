import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { nearestEquivalentDegrees } from "../geo";

@customElement("direction-indicator")
export class DirectionIndicator extends LitElement {
  @property({ type: Number })
  rotation = 0;

  private displayRotation = 0;

  protected willUpdate(changedProperties: Map<PropertyKey, unknown>) {
    if (!changedProperties.has("rotation")) {
      return;
    }

    const previousRotation = changedProperties.get("rotation");
    this.displayRotation =
      typeof previousRotation === "number"
        ? nearestEquivalentDegrees(this.displayRotation, this.rotation)
        : this.rotation;
  }

  render() {
    return html`
      <div class="direction" style=${`--rotation: ${this.displayRotation}deg;`}>
        <div class="needle" aria-hidden="true"></div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      width: min(58vw, 38vh, 18rem);
      aspect-ratio: 1;
    }

    .direction {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .needle {
      position: absolute;
      top: 50%;
      left: 50%;
      width: clamp(2rem, 9vw, 4rem);
      height: 82%;
      transform: translate(-50%, -88%) rotate(var(--rotation));
      transform-origin: 50% 88%;
      transition: transform 240ms ease-out;
    }

    .needle::before {
      position: absolute;
      inset: 0;
      content: "";
      clip-path: polygon(50% 0, 100% 100%, 50% 78%, 0 100%);
      background: linear-gradient(180deg, #ffcf70, #d94d36);
      filter: drop-shadow(0 1rem 1rem rgb(0 0 0 / 0.42));
    }
  `;
}
