import {
  AREAS_OF_INTEREST,
  PROFILE,
  SOFT_SKILLS,
  SOS_RISK_PROJECT,
  STUDY_LEDGER_PROJECT,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

function sanitizePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '’' || ch === '‘') return "'";
      if (ch === '“' || ch === '”') return '"';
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
  font: 'F1' | 'F2';
  size: number;
  spaceBefore?: number;
  indent?: number;
}

function buildResumePdfBlob(): Blob {
  const lines: PdfLine[] = [
    { text: PROFILE.fullName.toUpperCase(), font: 'F2', size: 17, spaceBefore: 0 },
    { text: PROFILE.title, font: 'F1', size: 11, spaceBefore: 4 },
    {
      text: `${PROFILE.location} | ${PROFILE.email} | +91 ${PROFILE.phone}`,
      font: 'F1',
      size: 9.5,
      spaceBefore: 4,
    },
    {
      text: `GitHub: ${PROFILE.githubUrl} | LinkedIn: linkedin.com/in/laxmi-gnana-samhitha-sabasu-2a76103a4`,
      font: 'F1',
      size: 9,
      spaceBefore: 3,
    },
    { text: 'PROFILE SUMMARY', font: 'F2', size: 11.5, spaceBefore: 14 },
    ...wrapText(PROFILE.heroIntro, 92).map((l, idx) => ({
      text: l,
      font: 'F1' as const,
      size: 9.8,
      spaceBefore: idx === 0 ? 4 : 2,
    })),
    { text: 'EDUCATION', font: 'F2', size: 11.5, spaceBefore: 14 },
    {
      text: `${PROFILE.college}`,
      font: 'F2',
      size: 10,
      spaceBefore: 5,
    },
    {
      text: `${PROFILE.degree} in ${PROFILE.branch} (${PROFILE.currentYear}, Expected Graduation: ${PROFILE.expectedGraduation})`,
      font: 'F1',
      size: 9.8,
      spaceBefore: 2,
    },
    {
      text: `First-Year CGPA: ${PROFILE.firstYearCgpa}`,
      font: 'F1',
      size: 9.8,
      spaceBefore: 2,
    },
    { text: 'TECHNICAL SKILLS', font: 'F2', size: 11.5, spaceBefore: 14 },
    {
      text: `Programming: ${TECHNICAL_SKILLS.filter((s) => s.category === 'Programming')
        .map((s) => `${s.name} (${s.note})`)
        .join(', ')}`,
      font: 'F1',
      size: 9.8,
      spaceBefore: 4,
    },
    {
      text: `Web Technologies: ${TECHNICAL_SKILLS.filter((s) => s.category === 'Web Technologies')
        .map((s) => s.name)
        .join(', ')}`,
      font: 'F1',
      size: 9.8,
      spaceBefore: 2,
    },
    {
      text: `Project Technologies (StudyLedger): ${TECHNICAL_SKILLS.filter(
        (s) => s.category === 'Project Technologies'
      )
        .map((s) => s.name)
        .join(', ')}`,
      font: 'F1',
      size: 9.8,
      spaceBefore: 2,
    },
    { text: 'PROJECTS', font: 'F2', size: 11.5, spaceBefore: 14 },
    {
      text: `${STUDY_LEDGER_PROJECT.name} (${STUDY_LEDGER_PROJECT.category})`,
      font: 'F2',
      size: 10,
      spaceBefore: 5,
    },
    ...wrapText(STUDY_LEDGER_PROJECT.description, 90).map((l, idx) => ({
      text: l,
      font: 'F1' as const,
      size: 9.6,
      spaceBefore: idx === 0 ? 3 : 2,
      indent: 8,
    })),
    {
      text: `Technologies: ${STUDY_LEDGER_PROJECT.technologies.join(', ')} | Repo: ${STUDY_LEDGER_PROJECT.githubUrl}`,
      font: 'F1',
      size: 9.2,
      spaceBefore: 3,
      indent: 8,
    },
    {
      text: `${SOS_RISK_PROJECT.name} (${SOS_RISK_PROJECT.category})`,
      font: 'F2',
      size: 10,
      spaceBefore: 10,
    },
    ...wrapText(
      `${SOS_RISK_PROJECT.description} Evaluated six major risks based on probability, impact, and mitigation strategies. Deliverable: ${SOS_RISK_PROJECT.deliverable}.`,
      90
    ).map((l, idx) => ({
      text: l,
      font: 'F1' as const,
      size: 9.6,
      spaceBefore: idx === 0 ? 3 : 2,
      indent: 8,
    })),
    { text: 'SOFT SKILLS & AREAS OF INTEREST', font: 'F2', size: 11.5, spaceBefore: 14 },
    {
      text: `Soft Skills: ${SOFT_SKILLS.map((s) => s.name).join(', ')}`,
      font: 'F1',
      size: 9.8,
      spaceBefore: 4,
    },
    {
      text: `Areas of Interest: ${AREAS_OF_INTEREST.map((a) => a.label).join(', ')}`,
      font: 'F1',
      size: 9.8,
      spaceBefore: 3,
    },
  ];

  let y = 748;
  const contentOps: string[] = [];

  for (const line of lines) {
    y -= (line.spaceBefore ?? 0) + line.size * 1.15;
    if (y < 48) break;
    const x = 50 + (line.indent ?? 0);
    contentOps.push(
      `BT /${line.font} ${line.size} Tf 1 0 0 1 ${x} ${y.toFixed(1)} Tm (${sanitizePdfText(
        line.text
      )}) Tj ET`
    );
  }

  const streamContent = contentOps.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export async function downloadPortfolioResume(): Promise<'static' | 'generated'> {
  const filename = 'Sabasu_Laxmi_Gnana_Samhitha_Resume.pdf';

  try {
    const res = await fetch('/resume.pdf', { method: 'HEAD' });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/pdf')) {
      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return 'static';
    }
  } catch {
    // Fallback to generated verified PDF when static file is absent
  }

  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return 'generated';
}
