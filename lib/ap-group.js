import { ActivityPubActorItem } from './ap-actor-item.js';

export class ActivityPubGroup extends ActivityPubActorItem {}

customElements.define('ap-group', ActivityPubGroup);
