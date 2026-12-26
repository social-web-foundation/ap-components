import { ActivityPubElement } from './ap-element.js';
import { html, css } from 'lit';
import { ActivityPubCreateActivity } from './ap-create-activity.js';
import { ActivityPubAnnounceActivity } from './ap-announce-activity.js';
import { ActivityPubAcceptActivity } from './ap-accept-activity.js';
import { ActivityPubAddActivity } from './ap-add-activity.js';
import { ActivityPubArriveActivity } from './ap-arrive-activity.js';
import { ActivityPubBlockActivity } from './ap-block-activity.js';
import { ActivityPubDeleteActivity } from './ap-delete-activity.js';
import { ActivityPubDislikeActivity } from './ap-dislike-activity.js';
import { ActivityPubFlagActivity } from './ap-flag-activity.js';
import { ActivityPubFollowActivity } from './ap-follow-activity.js';
import { ActivityPubIgnoreActivity } from './ap-ignore-activity.js';
import { ActivityPubInviteActivity } from './ap-invite-activity.js';
import { ActivityPubJoinActivity } from './ap-join-activity.js';
import { ActivityPubLeaveActivity } from './ap-leave-activity.js';
import { ActivityPubLikeActivity } from './ap-like-activity.js';
import { ActivityPubListenActivity } from './ap-listen-activity.js';
import { ActivityPubMoveActivity } from './ap-move-activity.js';
import { ActivityPubOfferActivity } from './ap-offer-activity.js';
import { ActivityPubReadActivity } from './ap-read-activity.js';
import { ActivityPubRejectActivity } from './ap-reject-activity.js';
import { ActivityPubRemoveActivity } from './ap-remove-activity.js';
import { ActivityPubTentativeAcceptActivity } from './ap-tentative-accept-activity.js';
import { ActivityPubTentativeRejectActivity } from './ap-tentative-reject-activity.js';
import { ActivityPubTravelActivity } from './ap-travel-activity.js';
import { ActivityPubUndoActivity } from './ap-undo-activity.js';
import { ActivityPubUpdateActivity } from './ap-update-activity.js';
import { ActivityPubViewActivity } from './ap-view-activity.js';

export class ActivityPubActivityItem extends ActivityPubElement {

  constructor() {
    super();
  }

  // Lazy so standalone imports of type elements do not hit
  // circular-import initialization order.
  static get typeMap() {
    return {
    'Create': ActivityPubCreateActivity,
    'Announce': ActivityPubAnnounceActivity,
    'Accept': ActivityPubAcceptActivity,
    'Add': ActivityPubAddActivity,
    'Arrive': ActivityPubArriveActivity,
    'Block': ActivityPubBlockActivity,
    'Delete': ActivityPubDeleteActivity,
    'Dislike': ActivityPubDislikeActivity,
    'Flag': ActivityPubFlagActivity,
    'Follow': ActivityPubFollowActivity,
    'Ignore': ActivityPubIgnoreActivity,
    'Invite': ActivityPubInviteActivity,
    'Join': ActivityPubJoinActivity,
    'Leave': ActivityPubLeaveActivity,
    'Like': ActivityPubLikeActivity,
    'Listen': ActivityPubListenActivity,
    'Move': ActivityPubMoveActivity,
    'Offer': ActivityPubOfferActivity,
    'Read': ActivityPubReadActivity,
    'Reject': ActivityPubRejectActivity,
    'Remove': ActivityPubRemoveActivity,
    'TentativeAccept': ActivityPubTentativeAcceptActivity,
    'TentativeReject': ActivityPubTentativeRejectActivity,
    'Travel': ActivityPubTravelActivity,
    'Undo': ActivityPubUndoActivity,
    'Update': ActivityPubUpdateActivity,
    'View': ActivityPubViewActivity
    };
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
    div.activity.dispatch {
        background: transparent;
        border: none;
        padding: 0;
        margin: 0;
    }
  `];

  render() {
    if (this._error) {
      return html`
      <div class="activity" part="activity">
        <p>${this._error}</p>
      </div>
    `;
    } else if (!this.as2) {
      return html`
      <div class="activity" part="activity">
        <div class="skeleton"></div>
      </div>
    `;
    } else {
      const cls = this.constructor.typeMap[this.typeName];
      if (cls) {
        const el = new cls();
        el.as2 = this.as2;
        return html`<div class="activity dispatch" part="activity">${el}</div>`;
      } else {
          return html`
          <div class="activity" part="activity">
            <p>${this.typeName}</p>
          </div>
        `;
      }
    }
  }
}

export class ActivityPubActivity extends ActivityPubActivityItem {}

customElements.define('ap-activity-item', ActivityPubActivityItem);
customElements.define('ap-activity', ActivityPubActivity);
