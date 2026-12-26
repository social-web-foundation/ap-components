import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubDislikeActivity extends ActivityPubActivityBase {
  static verb = 'disliked';

}

customElements.define('ap-dislike-activity', ActivityPubDislikeActivity);
