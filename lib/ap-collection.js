
import { ActivityPubElement } from './ap-element.js';
import { html, css } from 'lit';
import 'infinite-scroll-component/dist/infinite-scroll.es.js';
import { ActivityPubObject } from './ap-object.js';

export class ActivityPubCollectionElement extends ActivityPubElement {

  static _itemElement = ActivityPubObject;

  static get properties() {
    return {
      ...super.properties,
      pageSize: { type: Number, attribute: 'page-size' },
      _items: { type: Array, state: true },
      _title: { type: String, state: true },
      _next: { type: String, state: true }
    }
  }

  static styles = [super.styles, css`
    :host {
      display: block;
      min-width: var(--_ap-min-width);
      min-height: var(--_ap-min-height);
    }
    ol.items {
      list-style: none;
      list-style-type: none;
      padding-left: 0;
      margin: 0;
    }
    li.item { margin: var(--_ap-spacing) 0; }
    .title { margin: 0 0 var(--_ap-spacing); }
    ol.items > li.item::before {
      content: '';
    }
    ol.items::marker {
      display: none;
    }
  `];

  constructor() {
    super();
    this.pageSize = 20;
  }

  render() {
    if (this._error) {
      return html`
      <div class="items">
        <p>${this._error}</p>
      </div>
    `;
    } else if (!this.as2) {
      return html`
      <div class="items">
        <p>Loading...</p>
      </div>
    `;
    } else {
      const cls = this.constructor._itemElement;
      return html`

        <header>
          <h2 class="title">
            ${this._title}${this.as2?.totalItems !== undefined
              ? ` (${this.as2.totalItems})`
              : ''}
          </h2>
        </header>

        <infinite-scroll
          @infinite-scroll-fetch=${this.fetchMore}
            >
          <ol class="items">
            ${this._items?.map(item => {
              const el = new cls();
              el.as2 = item;
              return html`
              <li class="item">
              ${el}
              </li>
              `
            })}
          </ol>
        </infinite-scroll>
      `;
    }
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has('as2') && this.as2) {
      this._title = this.name ?? this.summary ?? 'Collection';
      this._pendingLoad = this.fetchItems();
    }
  }

  // Items of a collection or page model. activitystrea.ms exposes
  // both items and orderedItems through `items`.
  static itemsOf(model) {
    return model?.items ? [...model.items] : [];
  }

  async fetchPage(url) {
    const res = await this.constructor.fetchFunction(url, {
      headers: { Accept: this.constructor.MEDIA_TYPES.join(', ') }
    });
    if (!res.ok) {
      console.error('Failed to fetch collection page', res);
      return null;
    }
    return ActivityPubElement.importDocument(await res.json());
  }

  async fetchItems() {
    const items = ActivityPubCollectionElement.itemsOf(this.as2);
    let next = null;

    if (items.length === 0 && this.as2.first) {
      // `first` may be an embedded page or a reference to one.
      let page = this.as2.first;
      while (page && items.length < this.pageSize) {
        if (page.id &&
            ActivityPubCollectionElement.itemsOf(page).length === 0) {
          page = await this.fetchPage(page.id);
          if (!page) {
            break;
          }
        }
        items.push(...ActivityPubCollectionElement.itemsOf(page));
        next = page.next?.id ?? null;
        page = next ? { id: next } : null;
      }
    }

    this._next = next;
    this._items = items;
  }

  async fetchMore() {
    const items = [];
    let next = this._next;
    if (!next) {
      return;
    }
    while (next &&
      items.length < this.pageSize) {
      const page = await this.fetchPage(next);
      if (!page) {
        break;
      }
      items.push(...ActivityPubCollectionElement.itemsOf(page));
      next = page.next?.id ?? null;
    }
    this._next = next;
    this._items = [...this._items, ...items];
  }
}
