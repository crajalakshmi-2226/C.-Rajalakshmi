import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATIONS,
  CERTIFICATIONS_SUMMARY,
  EDUCATION,
  EXPERIENCE,
  INTERESTS,
  KEY_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TECHNICAL_EVENTS,
} from '../data/portfolioData';
import {
  INTRO_FADE_DURATION_MS,
  INTRO_PLAY_DURATION_MS,
  computeCardTilt,
  filterCertifications,
  filterProjects,
  filterSkillGroups,
  shouldSkipIntro,
  validateContactForm,
} from './portfolioFilters';
import { buildResumeLines, generateResumePdfBytes } from './resumePdf';

test('portfolio dataset contains all verified entries without omissions', () => {
  assert.equal(PROFILE.name, 'C. Rajalakshmi');
  assert.equal(PROFILE.resumeUrl, '/assets/aistudio/latest_resume_226a599d.pdf');
  assert.equal(KEY_METRICS[0].value, '9');
  assert.equal(PROJECTS.length, 9);
  assert.equal(CERTIFICATIONS.length, 23);
  assert.ok(CERTIFICATIONS_SUMMARY.startsWith('35+'));
  assert.equal(KEY_METRICS[1].value, '35+');
  assert.equal(TECHNICAL_EVENTS.length, 7);
  assert.equal(SKILL_GROUPS.length, 5);
  assert.equal(EDUCATION.length, 3);
  assert.equal(EXPERIENCE.length, 2);
  assert.equal(EXPERIENCE[0].overallScore, '91.52%');
  assert.equal(EXPERIENCE[1].organization, 'AFFORDABLE WEAR – Client Project');
  assert.deepEqual(EXPERIENCE[1].technologies, ['Firebase', 'PostgreSQL', 'Vercel', 'Render']);
  assert.equal(INTERESTS.length, 12);
  assert.ok(INTERESTS.includes('Web Development'));
  assert.ok(INTERESTS.includes('Frontend Developer'));
  assert.ok(INTERESTS.includes('E-Commerce'));
  const emergingIdx = INTERESTS.indexOf('Emerging Technologies');
  assert.ok(emergingIdx > 0);
  assert.equal(INTERESTS[emergingIdx - 1], 'PHP');
  assert.equal(INTERESTS[emergingIdx + 1], 'Self-Learning');
});

test('filterProjects separates completed and currently developing projects', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 9);
  const completed = filterProjects(PROJECTS, 'Completed');
  assert.equal(completed.length, 8);
  const affordableWear = completed.find((p) => p.slug === 'affordable-wear');
  assert.ok(affordableWear);
  assert.equal(affordableWear.liveDemoUrl, 'https://affordable-wears.vercel.app');
  const developing = filterProjects(PROJECTS, 'Currently Developing');
  assert.equal(developing.length, 1);
  assert.equal(developing[0].title, 'AuraVision');
});

test('filterSkillGroups isolates requested category cleanly', () => {
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'All').length, 5);
  const aiOnly = filterSkillGroups(SKILL_GROUPS, 'Artificial Intelligence');
  assert.equal(aiOnly.length, 1);
  assert.ok(aiOnly[0].skills.includes('Agentic AI'));
  assert.ok(aiOnly[0].skills.includes('Responsible AI'));
  const webOnly = filterSkillGroups(SKILL_GROUPS, 'Web Development & Tools');
  assert.ok(webOnly[0].skills.includes('Web Development'));
  assert.ok(webOnly[0].skills.includes('Frontend Developer'));
  assert.ok(webOnly[0].skills.includes('E-Commerce'));
});

test('filterCertifications filters by provider group and search query', () => {
  assert.equal(filterCertifications(CERTIFICATIONS, 'Recognitions', '').length, 2);
  assert.equal(filterCertifications(CERTIFICATIONS, 'Microsoft', '').length, 4);
  assert.equal(filterCertifications(CERTIFICATIONS, 'IBM SkillsBuild', '').length, 3);
  assert.equal(filterCertifications(CERTIFICATIONS, 'HP LIFE', '').length, 7);
  assert.equal(filterCertifications(CERTIFICATIONS, 'All', 'MongoDB').length, 1);
  assert.equal(filterCertifications(CERTIFICATIONS, 'All', 'SIDP').length, 1);
  assert.equal(filterCertifications(CERTIFICATIONS, 'All', '15,000+').length, 1);
  assert.equal(filterCertifications(CERTIFICATIONS, 'All', 'nonexistent-xyz').length, 0);
});

test('validateContactForm enforces valid name, email, and message', () => {
  const empty = validateContactForm({
    name: '',
    email: 'invalid',
    subject: '',
    message: 'hi',
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const valid = validateContactForm({
    name: 'Recruiter Name',
    email: 'team@example.com',
    subject: 'AI Internship',
    message: 'Would love to connect about an AI engineering role.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('computeCardTilt bounds rotation angles within maxTiltDeg', () => {
  const center = computeCardTilt(150, 100, 300, 200, 5);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);

  const corner = computeCardTilt(300, 0, 300, 200, 6);
  assert.equal(corner.rotateX, 6);
  assert.equal(corner.rotateY, 6);
});

test('generateResumePdfBytes outputs a valid multi-page PDF document', () => {
  const lines = buildResumeLines();
  assert.ok(lines.length > 40);
  const bytes = generateResumePdfBytes();
  const text = new TextDecoder().decode(bytes);
  assert.ok(text.startsWith('%PDF-1.4'));
  assert.ok(text.includes('C. RAJALAKSHMI'));
  assert.ok(text.includes('%%EOF'));
});

import {
  STORY_ANIMATION_END_MS,
  STORY_EXIT_FADE_MS,
  STORY_REVEAL_COMPLETE_MS,
  STORY_SCENES,
  STORY_TOTAL_DURATION_MS,
  getStoryPhaseState,
  sampleInterpolatedStrokes,
} from './storyAnimation';

test('intro loader plays across 3000ms zero-gravity cosmic sequence and skips on autostart or reduced motion', () => {
  assert.equal(INTRO_PLAY_DURATION_MS, 3000);
  assert.equal(INTRO_FADE_DURATION_MS, 450);
  assert.equal(shouldSkipIntro('', false), false);
  assert.equal(shouldSkipIntro('?autostart=1', false), true);
  assert.equal(shouldSkipIntro('', true), true);
});

test('story animation defines 8 continuous-line scenes and transitions cleanly into opaque final portrait hold', () => {
  assert.equal(STORY_SCENES.length, 8);

  const startState = getStoryPhaseState(0);
  assert.equal(startState.sceneIndex, 0);
  assert.equal(startState.lineOpacity, 1);
  assert.equal(startState.portraitOpacity, 0);

  const midState = getStoryPhaseState(STORY_ANIMATION_END_MS * 0.5);
  assert.ok(midState.sceneIndex >= 3 && midState.sceneIndex <= 4);

  const holdState = getStoryPhaseState(STORY_REVEAL_COMPLETE_MS + 250);
  assert.equal(holdState.lineOpacity, 0);
  assert.equal(holdState.portraitOpacity, 1);

  const sample = sampleInterpolatedStrokes(900);
  assert.ok(sample.strokes.length >= 3);
  for (const stroke of sample.strokes) {
    for (const pt of stroke.points) {
      assert.ok(Number.isFinite(pt.x) && Number.isFinite(pt.y));
      assert.ok(pt.x >= 0 && pt.x <= 1);
      assert.ok(pt.y >= 0 && pt.y <= 1);
    }
  }
});


