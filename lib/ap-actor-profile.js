import { html, css, LitElement } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import DOMPurify from 'dompurify';
import './avatar-icon.js';

export class ActivityPubActorProfile extends LitElement {
  static get properties() {
    return {
      'name': { type: String },
      'webfinger': { type: String },
      'webfingerHref': { type: String },
      'summary': { type: String },
      'url': { type: String },
      'icon': { type: String }
    }
  }

  constructor() {
    super();
  }

  static styles = css`
    :host {
      display: block;
      min-width: var(--ap-min-width, 48px);
      min-height: var(--ap-min-height, 48px);
      font-family: var(--ap-font-family, inherit);
      font-size: var(--ap-font-size, 1rem);
      line-height: var(--ap-line-height, 1.5);
      color: var(--ap-color-text, inherit);
    }
    a { color: var(--ap-color-accent, LinkText); }
    .icon {
      float: left;
      margin-right: calc(var(--ap-spacing, 8px) * 2);
    }
    .name { margin-top: 0; }
    .webfinger a {
      color: var(--ap-color-muted, inherit);
      text-decoration: none;
    }
    .webfinger a:hover { text-decoration: underline; }
    .summary { overflow-wrap: anywhere; }`;

  render() {
    return html`
        <avatar-icon class="icon" size="128" url="${this.icon}"></avatar-icon>
        <h2 class="name">${this.name}</h2>
        ${
          (this.webfinger && this.webfingerHref)
          ? html`<p class="webfinger"><a class="webfinger" href="${this.webfingerHref}">${this.webfinger}</a></p>`
          : ''
        }
        <div class="summary">${unsafeHTML(DOMPurify.sanitize(this.summary))}</div>
        <p><a class="url" href="${this.url}">${this.url}</a></p>
      `;
  }
}

// Define the custom element
customElements.define('ap-actor-profile', ActivityPubActorProfile);
