import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubImage extends ActivityPubObjectBase {
  renderBody() {
    return html`${this.mediaUrl ? html`<img src="${this.mediaUrl}" alt="${this.name ?? ''}">` : ''}${super.renderBody()}`;
  }
}

customElements.define('ap-image', ActivityPubImage);
