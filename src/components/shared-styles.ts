import { css } from "lit";

export const sharedStyles = css`
  p,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 0;
  }

  .display-heading {
    font-size: clamp(2.5rem, 10vw, 4rem);
    font-weight: 700;
    line-height: 1;
    text-wrap: balance;
  }

  .supporting-copy {
    color: rgb(246 241 232 / 0.72);
    font-size: 1rem;
    line-height: 1.5;
  }

  .text-link {
    color: inherit;
    text-decoration-color: rgb(247 195 95 / 0.7);
    text-decoration-thickness: 0.08em;
    text-underline-offset: 0.12em;
  }

  .text-link:focus-visible {
    border-radius: 0.25rem;
    outline: 3px solid #f6f1e8;
    outline-offset: 4px;
  }

  .column {
    display: flex;
    flex-direction: column;
    gap: 24px;
    align-items: center;
    text-align: center;
  }
`;
