import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubFlagActivity extends ActivityPubActivityBase {
  static verb = 'flagged';

}

customElements.define('ap-flag-activity', ActivityPubFlagActivity);
