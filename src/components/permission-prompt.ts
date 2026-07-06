import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { sharedStyles } from "./shared-styles";
import type { PermissionState } from "./types";

@customElement("permission-prompt")
export class PermissionPrompt extends LitElement {
  @property({ type: String })
  locationState: PermissionState = "idle";

  @property({ type: String })
  orientationState: PermissionState = "idle";

  @property({ type: String })
  statusMessage = "";

  private readonly dispatchEnableSensors = () => {
    this.dispatchEvent(
      new CustomEvent("enable-sensors", {
        bubbles: true,
        composed: true,
      }),
    );
  };

  private get isPending() {
    return (
      this.locationState === "pending" || this.orientationState === "pending"
    );
  }

  render() {
    return html`
      <section class="column" aria-live="polite">
        ${
          this.statusMessage === ""
            ? null
            : html`<p class="status supporting-copy">${this.statusMessage}</p>`
        }
        <button
          type="button"
          ?disabled=${this.isPending}
          @click=${this.dispatchEnableSensors}
        >
          ${this.isPending ? "Waiting..." : "Enable location"}
        </button>
      </section>
    `;
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        width: min(100%, 48rem);
      }

      .status {
        color: rgb(246 241 232 / 0.9);
        font-weight: 700;
      }

      button {
        min-width: min(100%, 12rem);
        min-height: 3rem;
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
    `,
  ];
}
