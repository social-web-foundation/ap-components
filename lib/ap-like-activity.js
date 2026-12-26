import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubLikeActivity extends ActivityPubActivityBase {
  static verb = 'liked';

}

customElements.define('ap-like-activity', ActivityPubLikeActivity);
