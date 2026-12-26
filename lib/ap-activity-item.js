import { ActivityPubElement } from './ap-element.js';
import { html, css } from 'lit';
import { ActivityPubCreateActivity } from './ap-create-activity.js';
import { ActivityPubAnnounceActivity } from './ap-announce-activity.js';

export class ActivityPubActivityItem extends ActivityPubElement {

  constructor() {
    super();
  }

  static typeMap = {
    'Create': ActivityPubCreateActivity,
    'Announce': ActivityPubAnnounceActivity
  }

  static styles = [super.styles, css`
    :host {
        display: block;
        min-width: var(--_ap-min-width);
        min-height: var(--_ap-min-height);
    }
    div.activity {
        background: var(--_ap-color-surface);
        border: 1px solid var(--_ap-color-border);
        border-radius: var(--_ap-radius);
        padding: calc(var(--_ap-spacing) * 1.5);
        margin: var(--_ap-spacing) 0;
    }
  `];

  render() {
    if (this._error) {
      return html`
      <div class="activity" part="activity">
        <p>${this._error}</p>
      </div>
    `;
    } else if (!this.json) {
      return html`
      <div class="activity" part="activity">
        <div class="skeleton"></div>
      </div>
    `;
    } else {
      const cls = this.constructor.typeMap[this.json.type];
      if (cls) {
        const el = new cls();
        el.json = this.json;
        return html`<div class="activity" part="activity">${el}</div>`;
      } else {
          return html`
          <div class="activity" part="activity">
            <p>${this.json.type}</p>
          </div>
        `;
      }
    }
  }
}

export class ActivityPubActivity extends ActivityPubActivityItem {}

customElements.define('ap-activity-item', ActivityPubActivityItem);
customElements.define('ap-activity', ActivityPubActivity);
