import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { PermissionState } from "./types";

@customElement("permission-prompt")
export class PermissionPrompt extends LitElement {
  @property({ type: String })
  locationState: PermissionState = "idle";

  @property({ type: String })
  orientationState: PermissionState = "idle";

  @property({ type: String })
  statusMessage = "Enable location and compass access to find the nearest prison.";

  private readonly dispatchEnableSensors = () => {
    this.dispatchEvent(
      new CustomEvent("enable-sensors", {
        bubbles: true,
        composed: true,
      }),
    );
  };

  private get isPending() {
    return this.locationState === "pending" || this.orientationState === "pending";
  }

  render() {
    return html`
      <section class="prompt" aria-live="polite">
        <p class="eyebrow">Permission needed</p>
        <h1>Find the nearest prison</h1>
        <p class="message">
          This app needs your location to find the nearest prison in Finland. Compass access
          lets it show the direction when your browser provides a heading.
        </p>
        <p class="status">${this.statusMessage}</p>
        <button type="button" ?disabled=${this.isPending} @click=${this.dispatchEnableSensors}>
          ${this.isPending ? "Waiting..." : "Enable location"}
        </button>
      </section>
    `;
  }

  static styles = css`
    :host {
      display: block;
      width: min(100%, 38rem);
    }

    .prompt {
      display: grid;
      gap: 0.9rem;
      justify-items: center;
      text-align: center;
    }

    .eyebrow,
    .message,
    .status {
      margin: 0;
    }

    .eyebrow {
      color: #f7c35f;
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0;
      text-transform: uppercase;
    }

    h1 {
      margin: 0;
      font-size: clamp(2.4rem, 10vw, 5.4rem);
      line-height: 0.95;
      text-wrap: balance;
    }

    .message,
    .status {
      color: rgb(246 241 232 / 0.72);
      font-size: 1rem;
      line-height: 1.5;
    }

    .status {
      color: rgb(246 241 232 / 0.9);
      font-weight: 700;
    }

    button {
      min-width: min(100%, 12rem);
      min-height: 3rem;
      margin-top: 0.2rem;
      border: 0;
      border-radius: 0.5rem;
      color: #141816;
      background: #f7c35f;
      box-shadow: 0 0.9rem 2rem rgb(0 0 0 / 0.25);
      cursor: pointer;
      font: inherit;
      font-weight: 850;
    }

    button:disabled {
      cursor: wait;
      opacity: 0.72;
    }

    button:focus-visible {
      outline: 3px solid #f6f1e8;
      outline-offset: 4px;
    }
  `;
}
