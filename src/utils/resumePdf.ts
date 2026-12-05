import {
  CERTIFICATIONS,
  CERTIFICATIONS_SUMMARY,
  EDUCATION,
  EXPERIENCE,
  INTERESTS,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TECHNICAL_EVENTS,
} from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (char) => {
      if (char === '\u2013' || char === '\u2014') return '-';
      if (char === '\u00B7') return '|';
      if (char === '\u2019' || char === '\u2018') return "'";
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  spacingAfter?: number;
}

export function buildResumeLines(): PdfLine[] {
  const lines: PdfLine[] = [];

  lines.push({ text: PROFILE.name.toUpperCase(), size: 18, bold: true, spacingAfter: 4 });
  lines.push({
    text: `${PROFILE.eyebrow} | ${PROFILE.roles.join(' | ')}`,
    size: 10,
    spacingAfter: 3,
  });
  lines.push({
    text: `${PROFILE.email} | ${PROFILE.location}`,
    size: 9,
    spacingAfter: 2,
  });
  lines.push({
    text: `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
    size: 9,
    spacingAfter: 10,
  });

  lines.push({ text: 'PROFILE', size: 11, bold: true, spacingAfter: 4 });
  for (const para of PROFILE.aboutParagraphs) {
    for (const wrapped of wrapText(para, 94)) {
      lines.push({ text: wrapped, size: 9.5, spacingAfter: 2 });
    }
  }
  lines.push({ text: '', size: 6, spacingAfter: 4 });

  lines.push({ text: 'EDUCATION', size: 11, bold: true, spacingAfter: 4 });
  for (const edu of EDUCATION) {
    lines.push({
      text: `${edu.degree} - ${edu.scoreLabel}`,
      size: 9.5,
      bold: true,
      spacingAfter: 2,
    });
    lines.push({
      text: `${edu.institution} (${edu.periodOrStage}) | ${edu.highlights.join(' | ')}`,
      size: 9,
      spacingAfter: 4,
    });
  }

  lines.push({ text: 'EXPERIENCE', size: 11, bold: true, spacingAfter: 4 });
  for (const exp of EXPERIENCE) {
    lines.push({
      text: `${exp.role} - ${exp.organization} (${exp.period})`,
      size: 9.5,
      bold: true,
      spacingAfter: 2,
    });
    if (exp.summary && exp.overallScore) {
      lines.push({
        text: `${exp.summary} Score: ${exp.overallScore} | Grade: ${exp.grade} | Distinction: ${exp.distinction}`,
        size: 9,
        spacingAfter: 6,
      });
    } else {
      if (exp.highlights) {
        for (const item of exp.highlights) {
          for (const wrapped of wrapText(`- ${item}`, 94)) {
            lines.push({ text: wrapped, size: 9, spacingAfter: 1.5 });
          }
        }
      }
      if (exp.technologies && exp.technologies.length > 0) {
        lines.push({
          text: `Technologies: ${exp.technologies.join(', ')}`,
          size: 8.8,
          spacingAfter: 6,
        });
      }
    }
  }

  lines.push({ text: 'TECHNICAL SKILLS', size: 11, bold: true, spacingAfter: 4 });
  for (const group of SKILL_GROUPS) {
    const line = `${group.category}: ${group.skills.join(', ')}`;
    for (const wrapped of wrapText(line, 94)) {
      lines.push({ text: wrapped, size: 9, spacingAfter: 2 });
    }
  }
  lines.push({ text: '', size: 6, spacingAfter: 4 });

  lines.push({ text: 'FEATURED PROJECTS', size: 11, bold: true, spacingAfter: 4 });
  for (const proj of PROJECTS) {
    lines.push({
      text: `${proj.number}. ${proj.title} - ${proj.subtitle} [${proj.status}]`,
      size: 9.5,
      bold: true,
      spacingAfter: 2,
    });
    for (const wrapped of wrapText(proj.description, 94)) {
      lines.push({ text: wrapped, size: 8.8, spacingAfter: 1.5 });
    }
    const linkParts: string[] = [];
    if (proj.githubUrl) linkParts.push(`GitHub: ${proj.githubUrl}`);
    if (proj.liveDemoUrl) linkParts.push(`Live: ${proj.liveDemoUrl}`);
    if (linkParts.length > 0) {
      lines.push({ text: linkParts.join(' | '), size: 8.5, spacingAfter: 4 });
    }
  }

  lines.push({ text: 'CERTIFICATIONS & LEARNING', size: 11, bold: true, spacingAfter: 4 });
  lines.push({ text: CERTIFICATIONS_SUMMARY, size: 9.5, bold: true, spacingAfter: 3 });
  for (const cert of CERTIFICATIONS) {
    lines.push({
      text: `- ${cert.title} - ${cert.issuer}`,
      size: 8.8,
      spacingAfter: 1.5,
    });
  }
  lines.push({ text: '', size: 6, spacingAfter: 4 });

  lines.push({ text: 'TECHNICAL EVENTS & PARTICIPATION', size: 11, bold: true, spacingAfter: 4 });
  for (const ev of TECHNICAL_EVENTS) {
    lines.push({
      text: `- ${ev.title} - ${ev.venue}`,
      size: 8.8,
      spacingAfter: 1.5,
    });
  }
  lines.push({ text: '', size: 6, spacingAfter: 4 });

  lines.push({ text: 'LANGUAGES & INTERESTS', size: 11, bold: true, spacingAfter: 4 });
  lines.push({
    text: `Languages: ${LANGUAGES.map((l) => `${l.language} (${l.proficiency})`).join(' | ')}`,
    size: 9,
    spacingAfter: 2,
  });
  for (const wrapped of wrapText(`Interests: ${INTERESTS.join(', ')}`, 94)) {
    lines.push({ text: wrapped, size: 9, spacingAfter: 2 });
  }

  return lines;
}

export function generateResumePdfBytes(): Uint8Array {
  const resumeLines = buildResumeLines();

  // Paginate onto Letter/A4 pages (612 x 792 pt)
  const pageHeight = 792;
  const topMargin = 748;
  const bottomMargin = 46;
  const leftMargin = 46;

  const pages: string[][] = [];
  let currentOps: string[] = [];
  let y = topMargin;

  for (const line of resumeLines) {
    const lineHeight = line.size + (line.spacingAfter ?? 3);
    if (y - lineHeight < bottomMargin) {
      pages.push(currentOps);
      currentOps = [];
      y = topMargin;
    }

    if (line.text) {
      const fontRef = line.bold ? '/F2' : '/F1';
      currentOps.push(
        `BT ${fontRef} ${line.size} Tf 1 0 0 1 ${leftMargin} ${y.toFixed(1)} Tm (${escapePdfText(line.text)}) Tj ET`
      );
    }
    y -= lineHeight;
  }
  if (currentOps.length > 0) {
    pages.push(currentOps);
  }

  // Construct valid PDF 1.4 objects
  const objects: string[] = [];
  const pageObjectIds: number[] = [];

  // Object 1: Catalog, Object 2: Pages, Object 3: Helvetica, Object 4: Helvetica-Bold
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(''); // placeholder for Pages object 2
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  let nextId = 5;
  for (const ops of pages) {
    const streamContent = ops.join('\n');
    const contentId = nextId++;
    const pageId = nextId++;
    pageObjectIds.push(pageId);

    objects.push(
      `${contentId} 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
    );
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
  }

  objects[1] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageObjectIds.length} >>\nendobj\n`;

  let pdfString = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdfString.length);
    pdfString += obj;
  }

  const xrefOffset = pdfString.length;
  pdfString += `xref\n0 ${objects.length + 1}\n`;
  pdfString += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdfString += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdfString += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return new TextEncoder().encode(pdfString);
}

export function downloadResumePdf(): void {
  const anchor = document.createElement('a');
  anchor.href = PROFILE.resumeUrl;
  anchor.download = 'C_Rajalakshmi_Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
