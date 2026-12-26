import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubTentativeAcceptActivity extends ActivityPubActivityBase {
  static verb = 'tentatively accepted';

}

customElements.define('ap-tentative-accept-activity', ActivityPubTentativeAcceptActivity);
