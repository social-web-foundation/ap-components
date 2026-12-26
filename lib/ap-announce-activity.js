import { ActivityPubElement } from './ap-element.js';
import { html, css } from 'lit';
import './ap-object.js';

export class ActivityPubAnnounceActivity extends ActivityPubElement {

  static get properties() {
    return {
      _object: { type: Object, state: true }
    };
  }

  constructor() {
    super();
  }

  static styles = [super.styles, css`
  :host {
    display: block;
    min-width: var(--_ap-min-width);
    min-height: var(--_ap-min-height);
  }
  .announce-activity {
    display: block;
  }
  `]

  static activityTypes = [
    'Accept',
    'Add',
    'Announce',
    'Arrive',
    'Block',
    'Create',
    'Delete',
    'Dislike',
    'Flag',
    'Follow',
    'Ignore',
    'Invite',
    'Join',
    'Leave',
    'Like',
    'Listen',
    'Move',
    'Offer',
    'Question',
    'Reject',
    'Read',
    'Remove',
    'TentativeReject',
    'TentativeAccept',
    'Travel',
    'Undo',
    'Update',
    'View'
  ];

  static isActivity(type) {
    return this.activityTypes.includes(type);
  }

  render() {
    if (this._error) {
      return html`
      <div class="announce-activity">
        <p>${this._error}</p>
      </div>
    `;
    } else if (!this.as2) {
      return html`
      <div class="announce-activity">
        <div class="skeleton"></div>
      </div>
    `;
    } else if (!this._object) {
      return html`
      <div class="announce-activity">
        <div class="skeleton"></div>
      </div>
      `
    } else {
      const type = ActivityPubElement.typeName(this._object);
      if (this.constructor.isActivity(type)) {
        // XXX: using ap-activity when we're not sure it's defined,
        // but importing it causes a circular dependency.
        return html`
        <div class="announce-activity">
          <ap-activity .as2=${this._object}></ap-activity>
        </div>
      `;
      } else {
        return html`
        <div class="announce-activity">
          <ap-object .as2=${this._object}></ap-object>
        </div>
      `;
      }
    }
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has('as2') && this.as2) {
      this._pendingLoad = this.fetchObject();
    }
  }

  async fetchObject() {
    try {
      this._object = await this.resolve(
        ActivityPubElement.first(this.as2, 'object'));
    } catch (error) {
      this._error = error.message;
    }
  }
}

customElements.define('ap-announce-activity', ActivityPubAnnounceActivity);
