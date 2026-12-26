import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubViewActivity extends ActivityPubActivityBase {
  static verb = 'viewed';

}

customElements.define('ap-view-activity', ActivityPubViewActivity);
