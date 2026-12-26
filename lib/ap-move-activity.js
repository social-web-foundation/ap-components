import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubMoveActivity extends ActivityPubActivityBase {
  static verb = 'moved';
  static preposition = 'to';
}

customElements.define('ap-move-activity', ActivityPubMoveActivity);
