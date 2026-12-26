import { ActivityPubActorItem } from './ap-actor-item.js';

export class ActivityPubPerson extends ActivityPubActorItem {}

customElements.define('ap-person', ActivityPubPerson);
