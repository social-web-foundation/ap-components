import { ActivityPubCollectionElement } from './ap-collection.js'
import { ActivityPubActorItem } from './ap-actor-item.js'

export class ActivityPubActorCollection extends ActivityPubCollectionElement {
  static _itemElement = ActivityPubActorItem
}

customElements.define('ap-actor-collection', ActivityPubActorCollection)
