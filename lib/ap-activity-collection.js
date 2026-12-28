import { ActivityPubCollectionElement } from './ap-collection.js'
import { ActivityPubActivityItem } from './ap-activity-item.js'

export class ActivityPubActivityCollection extends ActivityPubCollectionElement {
  static _itemElement = ActivityPubActivityItem
}

customElements.define('ap-activity-collection', ActivityPubActivityCollection)
