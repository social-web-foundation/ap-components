import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubReadActivity extends ActivityPubActivityBase {
  static verb = 'read';

}

customElements.define('ap-read-activity', ActivityPubReadActivity);
