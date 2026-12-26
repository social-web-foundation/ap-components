import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubRemoveActivity extends ActivityPubActivityBase {
  static verb = 'removed';
  static preposition = 'from';
}

customElements.define('ap-remove-activity', ActivityPubRemoveActivity);
