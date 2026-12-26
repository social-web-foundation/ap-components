import { LitElement, css } from 'lit';
import as from 'activitystrea.ms';

export const AS2_NS = 'https://www.w3.org/ns/activitystreams#';
export const WEBFINGER_IRI =
  'https://purl.archive.org/socialweb/webfinger#webfinger';

// Terms we read that are not in the Activity Streams context.
// Without a definition, JSON-LD expansion drops them, so we add
// definitions when importing a document that does not define them.
const EXTENSION_CONTEXT = {
  webfinger: WEBFINGER_IRI,
};

function withExtensionContext(doc) {
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) {
    return doc;
  }
  const context = doc['@context'];
  const contexts = Array.isArray(context)
    ? context
    : (context ? [context] : ['https://www.w3.org/ns/activitystreams']);
  const definesWebfinger = contexts.some(
    (c) => c && typeof c === 'object' && 'webfinger' in c);
  if (definesWebfinger) {
    return doc;
  }
  return { ...doc, '@context': [...contexts, EXTENSION_CONTEXT] };
}

export class ActivityPubElement extends LitElement {

  static styles = css`
    :host {
      /* Design tokens (--ap-*) are set from outside the shadow DOM,
         e.g. by themes/default.css or a downstream theme. The private
         --_ap-* properties below supply neutral, host-following
         fallbacks when no theme sets a token. Defining the public
         tokens here instead would shadow inherited theme values. */
      --_ap-font-family: var(--ap-font-family, inherit);
      --_ap-font-size: var(--ap-font-size, 1rem);
      --_ap-line-height: var(--ap-line-height, 1.5);
      --_ap-color-text: var(--ap-color-text, inherit);
      --_ap-color-muted: var(--ap-color-muted, color-mix(in srgb, currentColor 60%, transparent));
      --_ap-color-surface: var(--ap-color-surface, transparent);
      --_ap-color-border: var(--ap-color-border, color-mix(in srgb, currentColor 18%, transparent));
      --_ap-color-accent: var(--ap-color-accent, LinkText);
      --_ap-color-skeleton: var(--ap-color-skeleton, color-mix(in srgb, currentColor 12%, transparent));
      --_ap-radius: var(--ap-radius, 8px);
      --_ap-spacing: var(--ap-spacing, 8px);
      --_ap-avatar-size: var(--ap-avatar-size, 48px);
      --_ap-min-width: var(--ap-min-width, 48px);
      --_ap-min-height: var(--ap-min-height, 48px);
      font-family: var(--_ap-font-family);
      font-size: var(--_ap-font-size);
      line-height: var(--_ap-line-height);
      color: var(--_ap-color-text);
    }
    a { color: var(--_ap-color-accent); }
    .skeleton {
      min-width: var(--_ap-min-width);
      min-height: var(--_ap-min-height);
      border-radius: var(--_ap-radius);
      background-color: var(--_ap-color-skeleton);
    }
    .error { color: var(--_ap-color-muted); }
  `;

  // Override fetchFunction to use a different fetch implementation
  // For example, to use a custom fetch function that adds authentication headers

  static fetchFunction = (url, options) => fetch(url, options);
  static MEDIA_TYPES = [
    'application/activity+json',
    'application/ld+json',
    'application/json'
  ];

  // The three ways to give a component its object, in priority order:
  //   as2       an activitystrea.ms model object, used directly
  //   json      a plain AS2 document (object or JSON string),
  //             parsed into as2 with as.import()
  //   object-id an https: URL, fetched and parsed into as2
  // Components render when as2 is present.
  static get properties() {
    return {
      objectId: { type: String, attribute: 'object-id' },
      json: { type: Object, default: null },
      as2: { type: Object, attribute: false, default: null },
      _error: { type: String, state: true },
    };
  }

  constructor() {
    super();
    this._loadToken = 0;
    this._pendingLoad = null;
  }

  // updateComplete also waits for any in-flight fetch/import, so
  // awaiting it means the object has loaded (or failed to).
  async getUpdateComplete() {
    let result = await super.getUpdateComplete();
    while (this._pendingLoad) {
      const pending = this._pendingLoad;
      await pending;
      if (this._pendingLoad === pending) {
        this._pendingLoad = null;
      }
      result = await super.getUpdateComplete();
    }
    return result;
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.as2 && !this.json && !this.objectId && !this.webfinger && !this._error) {
      this._error = 'No object ID or JSON provided';
    }
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has('as2') && this.as2) {
      // A directly assigned model supersedes any load still in
      // flight; invalidate it so it cannot overwrite this one.
      this._loadToken++;
      this._error = null;
      if (!this.objectId && this.as2.id) {
        this.objectId = this.as2.id;
      }
      if (!this.as2.type && this.as2.id) {
        // A bare reference, e.g. passed down from a collection:
        // fetch the full object.
        this.resolveReference(this.as2);
      }
    } else if (changedProperties.has('json') && this.json) {
      this.importJson(this.json);
    } else if (changedProperties.has('objectId') && this.objectId &&
        !this.json && !this.as2) {
      this.fetchJson();
    }
  }

  static async importDocument(json) {
    const doc = (typeof json === 'string') ? JSON.parse(json) : json;
    return as.import(withExtensionContext(doc));
  }

  importJson(json) {
    this._pendingLoad = this._importJson(json);
    return this._pendingLoad;
  }

  async _importJson(json) {
    const token = ++this._loadToken;
    try {
      const model = await ActivityPubElement.importDocument(json);
      if (token === this._loadToken) {
        this.as2 = model;
      }
    } catch (error) {
      if (token === this._loadToken) {
        this._error = error.message;
      }
    }
  }

  resolveReference(ref) {
    this._pendingLoad = this._resolveReference(ref);
    return this._pendingLoad;
  }

  async _resolveReference(ref) {
    const token = ++this._loadToken;
    try {
      const model = await this.resolve(ref);
      if (token === this._loadToken && model !== ref) {
        this.as2 = model;
      }
    } catch (error) {
      if (token === this._loadToken) {
        this._error = error.message;
      }
    }
  }

  fetchJson() {
    this._pendingLoad = this._fetchJson();
    return this._pendingLoad;
  }

  async _fetchJson() {
    const token = ++this._loadToken;
    try {
      const fn = this.constructor.fetchFunction;
      const headers = { Accept: this.constructor.MEDIA_TYPES.join(', ') };
      const response = await fn(this.objectId, { headers });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }
      const json = await response.json();
      if (token === this._loadToken) {
        this.json = json;
      }
    } catch (error) {
      if (token === this._loadToken) {
        this._error = error.message;
      }
    }
  }

  // Fetch a referenced object and return its model, or return the
  // embedded model as-is. A reference is a model with an id but no
  // type; anything with a type is treated as embedded.
  async resolve(ref) {
    if (!ref) {
      return null;
    }
    if (ref.type || !ref.id) {
      return ref;
    }
    const fn = this.constructor.fetchFunction;
    const headers = { Accept: this.constructor.MEDIA_TYPES.join(', ') };
    const response = await fn(ref.id, { headers });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }
    const json = await response.json();
    return ActivityPubElement.importDocument(json);
  }

  // Short type name ('Note') for a model, or null.
  static typeName(model) {
    const types = Array.isArray(model?.type)
      ? model.type
      : (model?.type ? [model.type] : []);
    if (types.length === 0) {
      return null;
    }
    const type = types.find((t) => t.startsWith(AS2_NS)) ?? types[0];
    return type.startsWith(AS2_NS) ? type.slice(AS2_NS.length) : type;
  }

  get typeName() {
    return this.constructor.typeName(this.as2);
  }

  // First value of an object-valued property, or null.
  static first(model, property) {
    return model?.[property]?.first ?? null;
  }

  // Language-negotiated text of a text property, or null.
  static text(model, property) {
    return model?.[property]?.get() ?? null;
  }

  static iconOf(model) {
    const icon = ActivityPubElement.first(model, 'icon');
    if (!icon) {
      return null;
    }
    const href = icon.href ?? icon.get?.(`${AS2_NS}href`)?.first;
    if (href) {
      return href;
    }
    const url = ActivityPubElement.first(icon, 'url');
    // A bare URL icon imports as a reference whose id is the URL.
    return url?.href ?? url?.id ?? icon.id ?? null;
  }

  static webPageOf(model) {
    if (!model?.url) {
      return null;
    }
    for (const link of model.url) {
      if (typeof link === 'string') {
        return link;
      }
      const mediaType = link.mediaType ??
        link.get?.(`${AS2_NS}mediaType`)?.first;
      if (!mediaType || mediaType === 'text/html') {
        return link.href ??
          link.get?.(`${AS2_NS}href`)?.first ??
          link.id ?? null;
      }
    }
    return null;
  }

  get icon() {
    return ActivityPubElement.iconOf(this.as2);
  }

  get name() {
    return ActivityPubElement.text(this.as2, 'name');
  }

  get summary() {
    return ActivityPubElement.text(this.as2, 'summary');
  }

  get content() {
    return ActivityPubElement.text(this.as2, 'content');
  }

  get url() {
    return ActivityPubElement.webPageOf(this.as2);
  }

  get published() {
    const published = this.as2?.published;
    return (published instanceof Date)
      ? published.toISOString()
      : (published ?? null);
  }
}
