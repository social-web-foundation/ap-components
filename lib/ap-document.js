import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubDocument extends ActivityPubObjectBase {
  renderBody() {
    return html`${super.renderBody()}${this.mediaUrl ? html`<p><a href="${this.mediaUrl}">${this.name ?? this.mediaUrl}</a></p>` : ''}`;
  }
}

customElements.define('ap-document', ActivityPubDocument);
