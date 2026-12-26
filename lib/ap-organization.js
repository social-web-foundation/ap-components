import { ActivityPubActorItem } from './ap-actor-item.js';

export class ActivityPubOrganization extends ActivityPubActorItem {}

customElements.define('ap-organization', ActivityPubOrganization);
