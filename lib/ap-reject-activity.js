import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubRejectActivity extends ActivityPubActivityBase {
  static verb = 'rejected';

}

customElements.define('ap-reject-activity', ActivityPubRejectActivity);
