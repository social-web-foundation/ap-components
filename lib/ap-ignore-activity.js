import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubIgnoreActivity extends ActivityPubActivityBase {
  static verb = 'ignored';

}

customElements.define('ap-ignore-activity', ActivityPubIgnoreActivity);
