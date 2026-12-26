import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubUpdateActivity extends ActivityPubActivityBase {
  static verb = 'updated';

}

customElements.define('ap-update-activity', ActivityPubUpdateActivity);
