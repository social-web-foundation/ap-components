import { expect } from 'chai';
import '../index.js';
import { setupMockServer } from './mock-server.js'

setupMockServer()

const actor = {
  type: 'Person',
  id: 'https://example.com/user/1',
  name: 'Sample Q. Person'
};
const note = {
  type: 'Note',
  id: 'https://example.com/note/1',
  name: 'A note',
  content: 'Hello world!'
};

const activities = [
  'accept', 'add', 'arrive', 'block', 'delete', 'dislike', 'flag',
  'follow', 'ignore', 'invite', 'join', 'leave', 'like', 'listen',
  'move', 'offer', 'read', 'reject', 'remove', 'tentative-accept',
  'tentative-reject', 'travel', 'undo', 'update', 'view'
];

const objects = {
  'ap-audio': { type: 'Audio', name: 'A song', url: 'https://example.com/song.mp3' },
  'ap-document': { type: 'Document', name: 'A document', url: 'https://example.com/doc.pdf' },
  'ap-event': { type: 'Event', name: 'A party', startTime: '2026-12-31T20:00:00Z' },
  'ap-hashtag': { type: 'Hashtag', name: 'fediverse', href: 'https://example.com/tags/fediverse' },
  'ap-image': { type: 'Image', name: 'A photo', url: 'https://example.com/photo.png' },
  'ap-mention': { type: 'Mention', name: '@sample', href: 'https://example.com/user/1' },
  'ap-page': { type: 'Page', name: 'A page', content: 'Page content' },
  'ap-place': { type: 'Place', name: 'Montreal', latitude: 45.5, longitude: -73.57 },
  'ap-profile': { type: 'Profile', name: 'A profile', describes: actor },
  'ap-question': { type: 'Question', name: 'Best?', oneOf: [{ type: 'Note', name: 'Option A' }] },
  'ap-relationship': { type: 'Relationship', subject: actor, relationship: { type: 'Object', name: 'follows' }, object: actor },
  'ap-tombstone': { type: 'Tombstone', formerType: 'Note', deleted: '2026-12-26T00:00:00Z' },
  'ap-video': { type: 'Video', name: 'A video', url: 'https://example.com/video.mp4' }
};

const actors = ['application', 'group', 'organization', 'person', 'service'];

describe('type coverage', () => {

  for (const activity of activities) {
    it(`<ap-${activity}-activity> loads and renders`, async () => {
      const el = document.createElement(`ap-${activity}-activity`);
      el.json = {
        '@context': 'https://www.w3.org/ns/activitystreams',
        type: activity.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(''),
        actor,
        object: note,
        target: { type: 'Collection', name: 'A collection' }
      };
      document.body.appendChild(el);
      await el.updateComplete;
      expect(el.shadowRoot.textContent).to.include('Sample Q. Person');
      el.remove();
    });
  }

  for (const [tag, json] of Object.entries(objects)) {
    it(`<${tag}> loads and renders`, async () => {
      const el = document.createElement(tag);
      el.json = {
        '@context': 'https://www.w3.org/ns/activitystreams',
        id: `https://example.com/${tag}/1`,
        ...json
      };
      document.body.appendChild(el);
      await el.updateComplete;
      expect(el.shadowRoot.textContent.trim().length).to.be.above(0);
      expect(el._error).to.not.exist;
      el.remove();
    });
  }

  for (const actorType of actors) {
    it(`<ap-${actorType}> loads and renders`, async () => {
      const el = document.createElement(`ap-${actorType}`);
      el.json = {
        '@context': 'https://www.w3.org/ns/activitystreams',
        type: actorType[0].toUpperCase() + actorType.slice(1),
        id: 'https://example.com/user/1',
        name: 'Sample Q. Person',
        preferredUsername: 'one'
      };
      document.body.appendChild(el);
      await el.updateComplete;
      expect(el.shadowRoot.textContent).to.include('Sample Q. Person');
      el.remove();
    });
  }

  it('ap-object dispatches to type-specific elements', async () => {
    const el = document.createElement('ap-object');
    el.json = {
      '@context': 'https://www.w3.org/ns/activitystreams',
      type: 'Image',
      name: 'A photo',
      url: 'https://example.com/photo.png'
    };
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot.querySelector('ap-image')).to.exist;
    el.remove();
  });

  it('ap-activity dispatches to type-specific elements', async () => {
    const el = document.createElement('ap-activity-item');
    el.json = {
      '@context': 'https://www.w3.org/ns/activitystreams',
      type: 'Like',
      actor,
      object: note
    };
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot.querySelector('ap-like-activity')).to.exist;
    el.remove();
  });
});
