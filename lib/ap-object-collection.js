import { ActivityPubCollectionElement } from './ap-collection.js'
import { ActivityPubObject } from './ap-object.js'

export class ActivityPubObjectCollection extends ActivityPubCollectionElement {
  static _itemElement = ActivityPubObject
}

customElements.define('ap-object-collection', ActivityPubObjectCollection)
