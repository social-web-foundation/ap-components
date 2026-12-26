import { ActivityPubElement } from './ap-element.js';
import { html, css } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { webfingerFromJson } from 'activitypub-webfinger';
import { WEBFINGER_IRI } from './ap-element.js';
import { toAcctUri } from 'webfinger';
import DOMPurify from 'dompurify';

export class ActivityPubActorItem extends ActivityPubElement {

  static styles = [super.styles, css`
    :host { display: block; }
    div.actor {
      display: grid;
      grid-template-columns: var(--_ap-avatar-size) 1fr;
      column-gap: calc(var(--_ap-spacing) * 1.5);
      padding: calc(var(--_ap-spacing) * 1.5);
      margin: var(--_ap-spacing) 0;
      background: var(--_ap-color-surface);
      border: 1px solid var(--_ap-color-border);
      border-radius: var(--_ap-radius);
    }
    .icon { grid-row: span 4; }
    /* Keep text in the content column even when there is no icon,
       so it does not auto-place into the avatar column. */
    .name, .webfinger, .summary, .url-wrap { grid-column: 2; }
    div.actor.no-icon { grid-template-columns: 1fr; }
    div.actor.no-icon .name, div.actor.no-icon .webfinger,
    div.actor.no-icon .summary, div.actor.no-icon .url-wrap { grid-column: 1; }
    .name { margin: 0; font-weight: 600; }
    .webfinger { color: var(--_ap-color-muted); text-decoration: none; font-size: 0.875em; }
    .webfinger:hover { text-decoration: underline; }
    .summary { overflow-wrap: anywhere; }
    .summary p { margin: 0; }
    .url { margin: var(--_ap-spacing) 0 0; font-size: 0.875em; overflow-wrap: anywhere; }
  `]

  static get properties() {
    return {
      ...super.properties
    }
  }

  constructor() {
    super();
  }

  render() {
    if (this._error) {
      return html`
      <div class="actor" part="actor">
        <p>${this._error}</p>
      </div>
    `;
    } else if (!this.as2) {
      return html`
      <div class="actor" part="actor">
        <div class="skeleton"></div>
      </div>
    `;
    } else {
      return html`
      <div class="actor${this.icon ? '' : ' no-icon'}" part="actor">
        ${(this.icon)
          ? html`<avatar-icon class="icon" part="avatar" size="48" url="${this.icon}"></avatar-icon>`
          : ''
        }
        <p class="name" part="name">${this.name}</p>
        ${
          (this._wf && this._wfhref)
          ? html`<a class="webfinger" href="${this._wfhref}">${this._wf}</a>`
          : ''
        }
        <div class="summary" part="summary">${unsafeHTML(DOMPurify.sanitize(this.summary))}</div>
        ${
          (this.url)
          ? html`<p class="url-wrap"><a class="url" href="${this.url}">${this.url}</a></p>`
          : ''
        }

      </div>
    `;
    }
  }

  get _wfhref() {
    const wf = this._wf
    if (!wf) {
      return null
    }
    try {
      return `web+${toAcctUri(wf)}`
    } catch (err) {
      return null
    }
  }

  get _wf() {
    if (this.as2) {
      try {
        return webfingerFromJson({
          id: this.as2.id,
          preferredUsername: this.as2.get(
            'https://www.w3.org/ns/activitystreams#preferredUsername')?.first,
          webfinger: this.as2.get(WEBFINGER_IRI)?.first,
        })
      } catch (err) {
        return null
      }
    } else {
      return null
    }
  }
}

customElements.define('ap-actor-item', ActivityPubActorItem);
