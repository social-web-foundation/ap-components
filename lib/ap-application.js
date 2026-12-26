import { ActivityPubActorItem } from './ap-actor-item.js';

export class ActivityPubApplication extends ActivityPubActorItem {}

customElements.define('ap-application', ActivityPubApplication);
