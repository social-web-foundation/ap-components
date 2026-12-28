import { ActivityPubObjectBase } from './ap-object-base.js'

export class ActivityPubPage extends ActivityPubObjectBase {}

customElements.define('ap-page', ActivityPubPage)
