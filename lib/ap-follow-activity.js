import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubFollowActivity extends ActivityPubActivityBase {
  static verb = 'followed';

}

customElements.define('ap-follow-activity', ActivityPubFollowActivity);
