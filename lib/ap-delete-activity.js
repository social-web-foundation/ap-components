import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubDeleteActivity extends ActivityPubActivityBase {
  static verb = 'deleted';

}

customElements.define('ap-delete-activity', ActivityPubDeleteActivity);
