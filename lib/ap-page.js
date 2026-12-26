import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubPage extends ActivityPubObjectBase {}

customElements.define('ap-page', ActivityPubPage);
