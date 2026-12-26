import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubAcceptActivity extends ActivityPubActivityBase {
  static verb = 'accepted';

}

customElements.define('ap-accept-activity', ActivityPubAcceptActivity);
