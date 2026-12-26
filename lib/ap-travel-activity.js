import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubTravelActivity extends ActivityPubActivityBase {
  static verb = 'travelled to';

}

customElements.define('ap-travel-activity', ActivityPubTravelActivity);
