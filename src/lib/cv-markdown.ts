import { profile, skills, experience, education, formatRange } from '../data/cv';

// Plain Markdown version of the CV, served at /cv.md for agents and text readers.
export function cvMarkdown(site: URL): string {
  const lines: string[] = [];
  const push = (...l: string[]) => lines.push(...l);

  push(`# ${profile.name}`, '', `${profile.role} · ${profile.location}`, '');
  push(
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- Website: ${site.origin}/`,
    '',
  );

  push('## Summary', '', ...profile.summary.flatMap((p) => [p, '']));

  push('## Skills', '');
  for (const s of skills) push(`- **${s.group}:** ${s.items.join(', ')}`);
  push('');

  push('## Experience', '');
  for (const job of experience) {
    const note = job.companyNote ? ` (${job.companyNote})` : '';
    push(`### ${job.role}, ${job.company}${note}`, '', `*${formatRange(job.start, job.end)}*`, '');
    if (job.summary) push(job.summary, '');
    for (const p of job.projects) {
      const name = p.url ? `[${p.name}](${p.url})` : p.name;
      const formerly = p.formerly ? ` (formerly ${p.formerly})` : '';
      push(`- **${name}**${formerly}, ${formatRange(p.start, p.end)}: ${p.description} *Stack: ${p.stack.join(', ')}.*`);
    }
    if (job.projects.length) push('');
  }

  push('## Education', '');
  for (const e of education) push(`- ${e.degree}, ${e.school} (${e.start} – ${e.end})`);
  push('');

  return lines.join('\n');
}
