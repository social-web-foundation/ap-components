import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubAddActivity extends ActivityPubActivityBase {
  static verb = 'added';
  static preposition = 'to';
}

customElements.define('ap-add-activity', ActivityPubAddActivity);
