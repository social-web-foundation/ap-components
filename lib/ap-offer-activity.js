import { ActivityPubActivityBase } from './ap-activity-base.js';

export class ActivityPubOfferActivity extends ActivityPubActivityBase {
  static verb = 'offered';
  static preposition = 'to';
}

customElements.define('ap-offer-activity', ActivityPubOfferActivity);
