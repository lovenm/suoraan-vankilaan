import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { sharedStyles } from "./shared-styles";

@customElement("app-layout")
export class AppLayout extends LitElement {
  render() {
    return html`
      <main>
        <h1 class="display-heading">Vankilaan, suoraan vankilaan</h1>
        <slot></slot>
      </main>
    `;
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        min-height: 100vh;
        color: #f6f1e8;
        background: #000;
        font-family:
          Inter,
          ui-sans-serif,
          system-ui,
          -apple-system,
          BlinkMacSystemFont,
          "Segoe UI",
          sans-serif;
      }

      main {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: start;
        align-items: center;
        gap: 48px;
        min-height: 100vh;
        padding: 96px 24px;
        text-align: center;
      }
    `,
  ];
}
