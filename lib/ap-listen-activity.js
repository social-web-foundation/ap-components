import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubListenActivity extends ActivityPubActivityBase {
  static verb = 'listened to';

}

customElements.define('ap-listen-activity', ActivityPubListenActivity);
