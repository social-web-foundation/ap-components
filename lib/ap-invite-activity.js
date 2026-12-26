import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubInviteActivity extends ActivityPubActivityBase {
  static verb = 'invited';
  static preposition = 'to';
}

customElements.define('ap-invite-activity', ActivityPubInviteActivity);
