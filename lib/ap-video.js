import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubVideo extends ActivityPubObjectBase {
  renderBody() {
    return html`${this.mediaUrl ? html`<video controls src="${this.mediaUrl}"></video>` : ''}${super.renderBody()}`;
  }
}

customElements.define('ap-video', ActivityPubVideo);
