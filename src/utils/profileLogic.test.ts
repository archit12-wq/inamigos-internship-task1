import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PROFILE } from '../data/defaultProfile';
import {
  buildLinkedInPost,
  buildProfileSummaryText,
  filterSkillsByCategory,
  hasContactFormErrors,
  mergeStoredProfile,
  resolveLiveWebsiteUrl,
  validateContactForm,
  validateProfileIdentity,
} from './profileLogic';

test('filterSkillsByCategory returns all skills for All and filters specific categories', () => {
  const all = filterSkillsByCategory(DEFAULT_PROFILE.skills, 'All');
  assert.equal(all.length, DEFAULT_PROFILE.skills.length);

  const technical = filterSkillsByCategory(DEFAULT_PROFILE.skills, 'Technical');
  assert.ok(technical.length > 0);
  assert.ok(technical.every((skill) => skill.category === 'Technical'));

  const leadership = filterSkillsByCategory(DEFAULT_PROFILE.skills, 'Leadership');
  assert.ok(leadership.length > 0);
  assert.ok(leadership.every((skill) => skill.category === 'Leadership'));
});

test('validateContactForm catches missing or invalid fields and accepts complete input', () => {
  const emptyErrors = validateContactForm({
    senderName: '',
    senderEmail: 'not-an-email',
    subject: 'Hi',
    message: 'short',
  });
  assert.equal(hasContactFormErrors(emptyErrors), true);
  assert.ok(emptyErrors.senderName);
  assert.ok(emptyErrors.senderEmail);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    senderName: 'Priya Nair',
    senderEmail: 'priya.nair@example.com',
    subject: 'Collaboration opportunity',
    message: 'Loved your personal profile website and would love to collaborate.',
  });
  assert.equal(hasContactFormErrors(validErrors), false);
});

test('validateProfileIdentity rejects blank names or invalid emails', () => {
  const invalidName = validateProfileIdentity({
    ...DEFAULT_PROFILE,
    fullName: 'A',
  });
  assert.ok(invalidName);

  const invalidEmail = validateProfileIdentity({
    ...DEFAULT_PROFILE,
    contact: { ...DEFAULT_PROFILE.contact, email: 'bad-email' },
  });
  assert.ok(invalidEmail);

  assert.equal(validateProfileIdentity(DEFAULT_PROFILE), null);
});

test('mergeStoredProfile safely handles corrupt JSON and preserves valid partial overrides', () => {
  assert.deepEqual(mergeStoredProfile('not valid json {', DEFAULT_PROFILE), DEFAULT_PROFILE);

  const merged = mergeStoredProfile(
    JSON.stringify({
      fullName: 'Riya Kapoor',
      contact: { email: 'riya@example.com' },
    }),
    DEFAULT_PROFILE,
  );
  assert.equal(merged.fullName, 'Riya Kapoor');
  assert.equal(merged.contact.email, 'riya@example.com');
  assert.equal(merged.contact.phone, DEFAULT_PROFILE.contact.phone);
  assert.equal(merged.skills.length, DEFAULT_PROFILE.skills.length);
});

test('buildLinkedInPost includes name, live URL, top skills, and InAmigos Foundation tag', () => {
  const liveUrl = resolveLiveWebsiteUrl('', 'https://my-profile.example.com/#contact');
  assert.equal(liveUrl, 'https://my-profile.example.com/');

  const post = buildLinkedInPost(DEFAULT_PROFILE, liveUrl);
  assert.ok(post.includes(DEFAULT_PROFILE.fullName));
  assert.ok(post.includes(liveUrl));
  assert.ok(post.includes('@InAmigos Foundation'));
});

test('buildProfileSummaryText outputs structured text with contact details', () => {
  const summary = buildProfileSummaryText(DEFAULT_PROFILE, 'https://my-profile.example.com');
  assert.ok(summary.includes(DEFAULT_PROFILE.fullName));
  assert.ok(summary.includes(DEFAULT_PROFILE.contact.email));
  assert.ok(summary.includes('https://my-profile.example.com'));
});
