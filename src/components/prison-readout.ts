import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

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
      <p class="eyebrow">Nearest prison</p>
      <h1>
        <a href=${this.sourceUrl} target="_blank" rel="noreferrer">${this.prisonName}</a>
      </h1>
      <p class="distance">${this.distanceLabel}</p>
      <p class="address">${this.address}</p>
      <a class="maps-link" href=${this.mapsUrl} target="_blank" rel="noreferrer">
        Open in Google Maps
      </a>
      ${!this.hasHeading
        ? html`<p class="hint">
            Compass heading is unavailable in this browser, so only prison info and
            distance are shown.
          </p>`
        : null}
    `;
  }

  static styles = css`
    :host {
      display: grid;
      gap: 0.7rem;
      justify-items: center;
      text-align: center;
    }

    .eyebrow,
    .distance,
    .address,
    .hint,
    h1 {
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
      max-width: min(100%, 46rem);
      font-size: clamp(2.1rem, 8vw, 5rem);
      line-height: 0.95;
      text-wrap: balance;
    }

    a {
      color: inherit;
      text-decoration-color: rgb(247 195 95 / 0.7);
      text-decoration-thickness: 0.08em;
      text-underline-offset: 0.12em;
    }

    a:focus-visible {
      border-radius: 0.25rem;
      outline: 3px solid #f6f1e8;
      outline-offset: 4px;
    }

    .distance {
      color: rgb(246 241 232 / 0.84);
      font-size: clamp(1.05rem, 3vw, 1.4rem);
      font-weight: 700;
    }

    .address,
    .hint {
      max-width: 38rem;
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
        justify-items: start;
        text-align: left;
      }
    }
  `;
}
