import { ActivityPubObjectBase } from './ap-object-base.js';
import { ActivityPubElement } from './ap-element.js';
import { html } from 'lit';
import './ap-actor-item.js';

export class ActivityPubProfile extends ActivityPubObjectBase {
  renderBody() {
    const describes = ActivityPubElement.first(this.as2, 'describes');
    return html`
      ${super.renderBody()}
      ${describes ? html`<ap-actor-item .as2=${describes}></ap-actor-item>` : ''}
    `;
  }
}

customElements.define('ap-profile', ActivityPubProfile);
