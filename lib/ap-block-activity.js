import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubBlockActivity extends ActivityPubActivityBase {
  static verb = 'blocked';

}

customElements.define('ap-block-activity', ActivityPubBlockActivity);
