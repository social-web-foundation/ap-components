import { ActivityPubActorItem } from './ap-actor-item.js';

export class ActivityPubService extends ActivityPubActorItem {}

customElements.define('ap-service', ActivityPubService);
