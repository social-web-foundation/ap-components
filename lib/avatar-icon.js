// Usage: <avatar-icon url="https://example.com/avatar.jpg" size="128"></avatar-icon>
// Displays a square avatar or a gray square if missing

import { html, css, LitElement } from 'lit';

export class AvatarIcon extends LitElement {

  static get properties() {
    return {
      'url': { type: String },
      'size': { type: String }
    }
  }

  static styles = css`
  :host {
    display: inline-block;
    min-width: var(--ap-min-width, 48px);
    min-height: var(--ap-min-height, 48px);
  }
  .avatar {
      background-color: lightgray;
      background-size: cover;
      background-position: center;
      border-radius: var(--ap-radius, 8px);
  }
  `;

  constructor() {
    super();
    this.size = 128;
  }

  render() {
    return html`
      <div
        class="avatar"
        style="width: ${this.size}px; height: ${this.size}px; background-image: url('${this.url}');">
      </div>
    `;
  }
}

// Define the custom element
customElements.define('avatar-icon', AvatarIcon);
