import mammoth from 'mammoth';
import {sanitizeHtml} from './mathRender';

export interface ParsedDocxLesson {
  suggestedTitle: string;
  contentHtml: string;
  sourceFileName: string;
  warnings: string[];
}

function stripExtension(filename: string): string {
  return filename.replace(/\.docx$/i, '').trim();
}

function extractTitleFromHtml(html: string, fallbackName: string): string {
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return fallbackName;
  }
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const firstHeading = doc.body.querySelector('h1, h2, h3');
  if (firstHeading && firstHeading.textContent) {
    const candidate = firstHeading.textContent.trim();
    if (candidate.length >= 3 && candidate.length <= 140) {
      return candidate;
    }
  }
  const firstPara = doc.body.querySelector('p');
  if (firstPara && firstPara.textContent) {
    const candidate = firstPara.textContent.trim();
    if (candidate.length >= 3 && candidate.length <= 90) {
      return candidate;
    }
  }
  return fallbackName;
}

export async function parseDocxToLesson(file: File): Promise<ParsedDocxLesson> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.convertToHtml(
    {arrayBuffer},
    {
      styleMap: [
        "p[style-name='Title'] => h1:fresh",
        "p[style-name='Subtitle'] => p.subtitle:fresh",
        "p[style-name='Heading 1'] => h1:fresh",
        "p[style-name='Heading 2'] => h2:fresh",
        "p[style-name='Heading 3'] => h3:fresh",
      ],
    },
  );

  const cleanedHtml = sanitizeHtml(result.value);
  const fallbackTitle = stripExtension(file.name) || 'Bài học mới';
  const suggestedTitle = extractTitleFromHtml(cleanedHtml, fallbackTitle);
  const warnings = result.messages
    .filter((m) => m.type === 'warning')
    .map((m) => m.message);

  return {
    suggestedTitle,
    contentHtml: cleanedHtml || '<p>Tài liệu trống hoặc không có nội dung văn bản.</p>',
    sourceFileName: file.name,
    warnings,
  };
}
