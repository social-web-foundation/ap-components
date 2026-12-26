import { ActivityPubElement } from './ap-element.js';
import { html, css } from 'lit';
import DOMPurify from 'dompurify';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

// Base class for object elements: name, summary, content, url,
// published. Subclasses override renderBody() for type-specific
// rendering.
export class ActivityPubObjectBase extends ActivityPubElement {

  static styles = [super.styles, css`
    .object {
      display: block;
      min-width: var(--_ap-min-width);
      min-height: var(--_ap-min-height);
      background: var(--_ap-color-surface);
      border: 1px solid var(--_ap-color-border);
      border-radius: var(--_ap-radius);
      padding: calc(var(--_ap-spacing) * 1.5);
    }
    .name { font-weight: 600; margin: 0 0 var(--_ap-spacing); }
    .type, .published { color: var(--_ap-color-muted); font-size: 0.875em; }
    img, video { max-width: 100%; border-radius: var(--_ap-radius); }
    ap-object, ap-actor-item {
      --ap-color-border: transparent;
      --ap-color-surface: transparent;
    }
  `];

  // Media URL for Image/Video/Audio/Document: url link href, or id.
  get mediaUrl() {
    const url = ActivityPubElement.first(this.as2, 'url');
    return url?.href ?? url?.id ?? this.as2?.id ?? null;
  }

  renderBody() {
    return html`
      ${this.name ? html`<p class="name" part="name">${this.name}</p>` : ''}
      ${this.summary ? html`<div class="summary" part="summary">${unsafeHTML(DOMPurify.sanitize(this.summary))}</div>` : ''}
      ${this.content ? html`<div class="content" part="content">${unsafeHTML(DOMPurify.sanitize(this.content))}</div>` : ''}
    `;
  }

  render() {
    if (this._error) {
      return html`<div class="object" part="object"><p>${this._error}</p></div>`;
    } else if (!this.as2) {
      return html`<div class="object" part="object"><div class="skeleton"></div></div>`;
    } else {
      return html`
        <div class="object" part="object">
          ${this.renderBody()}
          ${this.url ? html`<p class="url"><a class="url-link" href="${this.url}">${this.url}</a></p>` : ''}
          ${this.published ? html`<p class="published" part="published">${this.published}</p>` : ''}
        </div>
      `;
    }
  }
}
