// Usage: <ap-actor-page webfinger="webfinger:example@domain"></ap-actor-page>
// Description: Fetches the actor object from the given webfinger and displays the name, summary, and url of the actor.

import { html, css } from 'lit';
import { actorIdOf, webfingerFromJson } from 'activitypub-webfinger';
import { toAcctUri } from 'webfinger';
import { ActivityPubElement, WEBFINGER_IRI } from './ap-element.js';
import './ap-actor-profile.js';
import './ap-activity-collection.js';
import './ap-actor-collection.js';
import './ap-object-collection.js';

export class ActivityPubActorPage extends ActivityPubElement {

  static get properties() {
    return {
      ...super.properties,
      webfinger: { type: String },
      _feed: { type: String, state: true }
    }
  }

  static styles = [super.styles, css`
  :host { display: block; }
  .actor {
    display: block;
  }
  .feed-selector, .feed {
    display: block;
    visibility: visible;
  }
  .feed-selector menu {
    display: flex;
    gap: var(--_ap-spacing);
    list-style: none;
    margin: calc(var(--_ap-spacing) * 2) 0;
    padding: 0;
  }
  .feed-selector button {
    font: inherit;
    color: var(--_ap-color-text);
    background: var(--_ap-color-surface);
    border: 1px solid var(--_ap-color-border);
    border-radius: var(--_ap-radius);
    padding: var(--_ap-spacing) calc(var(--_ap-spacing) * 2);
    cursor: pointer;
  }
  .feed-selector button.selected {
    color: var(--_ap-color-accent);
    border-color: var(--_ap-color-accent);
    font-weight: 600;
  }
  .feed-selector button:disabled {
    color: var(--_ap-color-muted);
    cursor: default;
  }
  `];

  constructor() {
    super();
    this._feed = 'outbox';
  }

  render() {
    if (this._error) {
      return html`
      <style>
      </style>
      <div class="actor">
        <p>${this._error}</p>
      </div>
    `;
    } else if (!this.as2) {
      return html`
      <style>
      </style>
      <div class="actor">
        <p>Loading...</p>
      </div>
    `;
    } else {
      return html`
      <div class="actor">
        <div class="actor-profile">
          <ap-actor-profile class="profile"
            webfinger="${this.wf}"
            webfingerHref="${this.webfingerHref}"
            name="${this.name}"
            summary="${this.summary}"
            url="${this.url}"
            icon="${this.icon}">
          </ap-actor-profile>
        </div>
        <nav class="feed-selector">
          <menu>
          ${['outbox', 'following', 'followers', 'liked'].map(
            feed => html`
              <button
                @click="${() => this._feed = feed}"
                class="${feed}${this._feed === feed ? ' selected' : ''}"
                ${(this[feed]) ? '' : 'disabled title="Feed unavailable"'}
                data-feed="${this[feed]}"
              >
                ${feed[0].toUpperCase() + feed.slice(1)}
              </button>
            `)}
          </menu>
        </nav>
        <div class="feed">
          ${(this._feed === 'outbox')
          ? html`<ap-activity-collection class="outbox-feed" object-id="${this.outbox}"></ap-activity-collection>`
          : (this._feed === 'following')
            ? html`<ap-actor-collection class="following-feed" object-id="${this.following}"></ap-actor-collection>`
            : (this._feed === 'followers')
              ? html`<ap-actor-collection class="followers-feed" object-id="${this.followers}"></ap-actor-collection>`
              : (this._feed === 'liked')
                ? html`<ap-object-collection class="liked-feed" object-id="${this.liked}"></ap-object-collection>`
                : html`<p>Unknown feed: ${this._feed}</p>`
        }
        </div>
      </div>
      `;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.objectId && !this.json && !this.as2) {
      if (!this.webfinger) {
        this._error ??= 'No object ID or Webfinger provided';
      } else {
        actorIdOf(this.webfinger)
          .then((actorId) => {
            if (!actorId) {
              throw new Error(`No actorId for ${this.webfinger}`)
            }
            this.objectId = actorId
          })
          .catch(err => { this._error = err.message; });
      }
    }
  }

  get outbox() {
    return ActivityPubElement.first(this.as2, 'outbox')?.id ?? null;
  }

  get following() {
    return ActivityPubElement.first(this.as2, 'following')?.id ?? null;
  }

  get followers() {
    return ActivityPubElement.first(this.as2, 'followers')?.id ?? null;
  }

  get liked() {
    return ActivityPubElement.first(this.as2, 'liked')?.id ?? null;
  }

  get webfingerHref() {
    const wf = this.wf
    if (!wf) {
      return null
    }
    try {
      return `web+${toAcctUri(wf)}`
    } catch (err) {
      return null
    }
  }

  get wf() {
    if (this.webfinger) {
      return this.webfinger
    } else if (this.as2) {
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

// Define the custom element
customElements.define('ap-actor-page', ActivityPubActorPage);
