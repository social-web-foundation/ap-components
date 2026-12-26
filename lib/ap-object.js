import { html, css } from 'lit';
import { ActivityPubElement } from './ap-element.js';
import { ActivityPubNote } from './ap-note.js';
import { ActivityPubArticle } from './ap-article.js';
import { ActivityPubAudio } from './ap-audio.js';
import { ActivityPubDocument } from './ap-document.js';
import { ActivityPubEvent } from './ap-event.js';
import { ActivityPubHashtag } from './ap-hashtag.js';
import { ActivityPubImage } from './ap-image.js';
import { ActivityPubMention } from './ap-mention.js';
import { ActivityPubPage } from './ap-page.js';
import { ActivityPubPlace } from './ap-place.js';
import { ActivityPubProfile } from './ap-profile.js';
import { ActivityPubQuestion } from './ap-question.js';
import { ActivityPubRelationship } from './ap-relationship.js';
import { ActivityPubTombstone } from './ap-tombstone.js';
import { ActivityPubVideo } from './ap-video.js';
import { ActivityPubApplication } from './ap-application.js';
import { ActivityPubGroup } from './ap-group.js';
import { ActivityPubOrganization } from './ap-organization.js';
import { ActivityPubPerson } from './ap-person.js';
import { ActivityPubService } from './ap-service.js';

export class ActivityPubObject extends ActivityPubElement {

  static styles = [super.styles, css`
  :host {
    display: block;
    min-width: var(--_ap-min-width);
    min-height: var(--_ap-min-height);
  }
  .object {
    background: var(--_ap-color-surface);
    border: 1px solid var(--_ap-color-border);
    border-radius: var(--_ap-radius);
    padding: calc(var(--_ap-spacing) * 1.5);
  }
  .name { margin: 0; font-weight: 600; }
  .type, .published { color: var(--_ap-color-muted); font-size: 0.875em; }
  .summary { overflow-wrap: anywhere; }
  /* When dispatching to a type-specific element, that element
     provides the card; the wrapper must not add a second one. */
  .object.dispatch {
    background: transparent;
    border: none;
    padding: 0;
  }
  `];

  constructor() {
    super();
  }

  // Lazy so standalone imports of type elements do not hit
  // circular-import initialization order.
  static get typeMap() {
    return {
    'Note': ActivityPubNote,
    'Article': ActivityPubArticle,
    'Audio': ActivityPubAudio,
    'Document': ActivityPubDocument,
    'Event': ActivityPubEvent,
    'Hashtag': ActivityPubHashtag,
    'Image': ActivityPubImage,
    'Mention': ActivityPubMention,
    'Page': ActivityPubPage,
    'Place': ActivityPubPlace,
    'Profile': ActivityPubProfile,
    'Question': ActivityPubQuestion,
    'Relationship': ActivityPubRelationship,
    'Tombstone': ActivityPubTombstone,
    'Video': ActivityPubVideo,
    'Application': ActivityPubApplication,
    'Group': ActivityPubGroup,
    'Organization': ActivityPubOrganization,
    'Person': ActivityPubPerson,
    'Service': ActivityPubService
    };
  }

  render() {
    if (this._error) {
      return html`
        <div class="object" part="object">
          <p>${this._error}</p>
        </div>
      `;
    } else if (!this.as2) {
      return html`
      <div class="object" part="object">
        <div class="skeleton"></div>
      </div>
      `;
    } else {
      const cls = this.constructor.typeMap[this.typeName];
      if (cls) {
        const el = new cls();
        el.as2 = this.as2;
        return html`<div class="object dispatch" part="object">${el}</div>`;
      } else {
        return html`
          <div class="object" part="object">
          <p class="name">${this.name}</p>
          <p class="type">${this.typeName}</p>
          <p class="summary">${this.summary}</p>
          <p class="url"><a class="url-link" href="${this.url}">${this.url}</a></p>
          <p class="published">${this.published}</p>
          </div>
        `;
      }
    }
  }
}

customElements.define('ap-object', ActivityPubObject);
