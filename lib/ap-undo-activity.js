import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubUndoActivity extends ActivityPubActivityBase {
  static verb = 'undid';

}

customElements.define('ap-undo-activity', ActivityPubUndoActivity);
