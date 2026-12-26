import { html, css } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import DOMPurify from 'dompurify';
import { ActivityPubElement } from './ap-element.js';

export class ActivityPubArticle extends ActivityPubElement {

  static styles = [super.styles, css`
  :host {
    display: block;
    min-width: var(--_ap-min-width);
    min-height: var(--_ap-min-height);
  }
  .article {
    background: var(--_ap-color-surface);
    border: 1px solid var(--_ap-color-border);
    border-radius: var(--_ap-radius);
    padding: calc(var(--_ap-spacing) * 1.5);
  }
  .name { margin: 0 0 var(--_ap-spacing); }
  .summary { overflow-wrap: anywhere; }
  .published { color: var(--_ap-color-muted); font-size: 0.875em; }
  `];

  constructor() {
    super();
  }

  render() {
    if (this._error) {
      return html`
      <div class="article" part="article">
        <p>${this._error}</p>
      </div>
    `;
    } else if (!this.json) {
      return html`
      <div class="article" part="article">
        <div class="skeleton"></div>
      </div>
    `;
    } else {
      return html`
        <div class="article" part="article">
        <h3 class="name">${this.name}</h3>
        <p class="summary">${unsafeHTML(DOMPurify.sanitize(this.summary))}</p>
        <p class="url">
          <a class="url-link" href="${this.url}">${this.url}</a>
        </p>
        <p class="published">${this.published}</p>
        </div>
      `;
    }
  }
}

customElements.define('ap-article', ActivityPubArticle);
