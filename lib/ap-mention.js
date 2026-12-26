import { ActivityPubObjectBase } from './ap-object-base.js';
import { html } from 'lit';

export class ActivityPubMention extends ActivityPubObjectBase {
  renderBody() {
    const href = this.as2?.href ?? this.url ?? this.as2?.id;
    return html`
      ${href
        ? html`<a class="mention" part="mention" href="${href}">${this.name ?? href}</a>`
        : html`<span class="mention" part="mention">${this.name ?? ''}</span>`}
    `;
  }
}

customElements.define('ap-mention', ActivityPubMention);
