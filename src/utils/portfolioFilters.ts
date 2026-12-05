import type {
  CertificationGroup,
  CertificationItem,
  ProjectItem,
  ProjectStatus,
  SkillCategoryId,
  SkillGroup,
} from '../data/portfolioData';

export type ProjectFilter = 'All' | ProjectStatus;
export type SkillFilter = 'All' | SkillCategoryId;
export type CertFilter = 'All' | CertificationGroup;

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterProjects(
  projects: ProjectItem[],
  statusFilter: ProjectFilter
): ProjectItem[] {
  if (statusFilter === 'All') {
    return projects;
  }
  return projects.filter((project) => project.status === statusFilter);
}

export function filterSkillGroups(
  groups: SkillGroup[],
  categoryFilter: SkillFilter
): SkillGroup[] {
  if (categoryFilter === 'All') {
    return groups;
  }
  return groups.filter((group) => group.category === categoryFilter);
}

export function filterCertifications(
  certifications: CertificationItem[],
  groupFilter: CertFilter,
  query: string
): CertificationItem[] {
  const normalized = query.trim().toLowerCase();
  return certifications.filter((cert) => {
    const matchesGroup = groupFilter === 'All' || cert.group === groupFilter;
    if (!matchesGroup) return false;
    if (!normalized) return true;
    return (
      cert.title.toLowerCase().includes(normalized) ||
      cert.issuer.toLowerCase().includes(normalized) ||
      cert.focus.toLowerCase().includes(normalized) ||
      Boolean(cert.note && cert.note.toLowerCase().includes(normalized))
    );
  });
}

export function validateContactForm(
  input: ContactFormInput
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeCardTilt(
  pointerX: number,
  pointerY: number,
  width: number,
  height: number,
  maxTiltDeg = 5
): { rotateX: number; rotateY: number } {
  if (width <= 0 || height <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const normalizedX = Math.max(-0.5, Math.min(0.5, pointerX / width - 0.5));
  const normalizedY = Math.max(-0.5, Math.min(0.5, pointerY / height - 0.5));
  return {
    rotateX: Number((-normalizedY * maxTiltDeg * 2).toFixed(2)),
    rotateY: Number((normalizedX * maxTiltDeg * 2).toFixed(2)),
  };
}

export const INTRO_PLAY_DURATION_MS = 3000;
export const INTRO_FADE_DURATION_MS = 450;

export function shouldSkipIntro(
  search: string,
  prefersReducedMotion: boolean
): boolean {
  if (prefersReducedMotion) {
    return true;
  }
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

