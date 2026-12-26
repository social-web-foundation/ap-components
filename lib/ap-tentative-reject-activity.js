import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubTentativeRejectActivity extends ActivityPubActivityBase {
  static verb = 'tentatively rejected';

}

customElements.define('ap-tentative-reject-activity', ActivityPubTentativeRejectActivity);
