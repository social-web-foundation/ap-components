import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubJoinActivity extends ActivityPubActivityBase {
  static verb = 'joined';

}

customElements.define('ap-join-activity', ActivityPubJoinActivity);
