import { html, css } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import DOMPurify from 'dompurify';
import { ActivityPubElement } from './ap-element.js';

export class ActivityPubNote extends ActivityPubElement {

  static get properties() {
    return {
      ...super.properties,
      _attributedTo: { type: Object, state: true },
    }
  }

  static styles = [super.styles, css`
    :host { display: block; }
    .note {
      display: grid;
      grid-template-columns: var(--_ap-avatar-size) 1fr;
      column-gap: calc(var(--_ap-spacing) * 1.5);
      padding: calc(var(--_ap-spacing) * 1.5);
      background: var(--_ap-color-surface);
      border: 1px solid var(--_ap-color-border);
      border-radius: var(--_ap-radius);
    }
    .icon { grid-row: span 3; }
    .name { margin: 0; font-weight: 600; }
    .content { overflow-wrap: anywhere; }
    .content p { margin: 0 0 var(--_ap-spacing); }
    .content p:last-child { margin-bottom: 0; }
    .published { margin: var(--_ap-spacing) 0 0; font-size: 0.875em; }
    .published a { color: var(--_ap-color-muted); text-decoration: none; }
    .published a:hover { text-decoration: underline; }
  `];

  constructor() {
    super();
  }

  render() {

    if (this._error) {
      return html`
      <div class="note" part="note">
        <p class="error">${this._error}</p>
      </div>
      `
    } else if (!this.json) {
      return html`
      <div class="note" part="note">
        <div class="skeleton"></div>
      </div>
      `
    } else if (!this._attributedTo) {
      return html`
      <div class="note" part="note">
        <div class="skeleton"></div>
      </div>
      `
    } else {
      return html`
        <div class="note" part="note">
          <avatar-icon class="icon" part="avatar" size="48" url="${this.getIcon(this._attributedTo)}"></avatar-icon>
          <p class="name" part="name">${this._attributedTo.name}</p>
          <div class="content" part="content">
            ${unsafeHTML(DOMPurify.sanitize(this.content))}
          </div>
          <p class="published" part="published">
            <a class="url" href="${this.url}">
              ${this.published}
            </a>
          </p>
        </div>
    `;
    }
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has('json')) {
      this.fetchAttributedTo();
    }
  }

  async fetchAttributedTo() {
    if (this.json?.attributedTo) {
      if (typeof this.json.attributedTo === 'object') {
        this._attributedTo = this.json.attributedTo;
      } else if (typeof this.json.attributedTo === 'string') {
        try {
          const fn = this.constructor.fetchFunction;
          const headers = { Accept: this.constructor.MEDIA_TYPES.join(', ') };
          const response = await fn(this.json.attributedTo, { headers });
          if (!response.ok) {
            throw new Error(`HTTP ${response.status} ${response.statusText}`);
          }
          const json = await response.json();
          this._attributedTo = json;
        } catch (error) {
          this._error = error.message;
        }
      }
    }
  }
}

customElements.define('ap-note', ActivityPubNote);
