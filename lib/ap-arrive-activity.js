import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubArriveActivity extends ActivityPubActivityBase {
  static verb = 'arrived at';

}

customElements.define('ap-arrive-activity', ActivityPubArriveActivity);
