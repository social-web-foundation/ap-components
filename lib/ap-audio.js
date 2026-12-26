import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubAudio extends ActivityPubObjectBase {
  renderBody() {
    return html`${this.mediaUrl ? html`<audio controls src="${this.mediaUrl}"></audio>` : ''}${super.renderBody()}`;
  }
}

customElements.define('ap-audio', ActivityPubAudio);
