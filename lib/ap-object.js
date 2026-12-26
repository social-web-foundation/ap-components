import { html, css } from 'lit';
import { ActivityPubElement } from './ap-element.js';
import { ActivityPubNote } from './ap-note.js';
import { ActivityPubArticle } from './ap-article.js';

export class ActivityPubObject extends ActivityPubElement {

  static styles = [super.styles, css`
  :host {
    display: block;
    min-width: var(--_ap-min-width);
    min-height: var(--_ap-min-height);
  }
  .object {
    background: var(--_ap-color-surface);
    border: 1px solid var(--_ap-color-border);
    border-radius: var(--_ap-radius);
    padding: calc(var(--_ap-spacing) * 1.5);
  }
  .name { margin: 0; font-weight: 600; }
  .type, .published { color: var(--_ap-color-muted); font-size: 0.875em; }
  .summary { overflow-wrap: anywhere; }
  `];

  constructor() {
    super();
  }

  static typeMap = {
    'Note': ActivityPubNote,
    'Article': ActivityPubArticle
  }

  render() {
    if (this._error) {
      return html`
        <div class="object" part="object">
          <p>${this._error}</p>
        </div>
      `;
    } else if (!this.json) {
      return html`
      <div class="object" part="object">
        <div class="skeleton"></div>
      </div>
      `;
    } else {
      const cls = this.constructor.typeMap[this.json.type];
      if (cls) {
        const el = new cls();
        el.json = this.json;
        return html`<div class="object" part="object">${el}</div>`;
      } else {
        return html`
          <div class="object" part="object">
          <p class="name">${this.name}</p>
          <p class="type">${this.type}</p>
          <p class="summary">${this.summary}</p>
          <p class="url"><a class="url-link" href="${this.url}">${this.url}</a></p>
          <p class="published">${this.published}</p>
          </div>
        `;
      }
    }
  }
}

customElements.define('ap-object', ActivityPubObject);
