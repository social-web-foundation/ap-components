import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubLeaveActivity extends ActivityPubActivityBase {
  static verb = 'left';

}

customElements.define('ap-leave-activity', ActivityPubLeaveActivity);
