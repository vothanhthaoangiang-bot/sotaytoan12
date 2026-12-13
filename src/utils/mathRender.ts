import katex from 'katex';

const ALLOWED_TAGS = new Set([
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'sub',
  'sup',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
  'li',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'blockquote',
  'pre',
  'code',
  'hr',
  'img',
  'a',
  'span',
  'div',
]);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeBasicEntities(text: string): string {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

/**
 * Strips dangerous tags/attributes from HTML produced by mammoth or user input
 * using DOMParser in the browser.
 */
export function sanitizeHtml(rawHtml: string): string {
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return rawHtml;
  }

  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');

  const cleanNode = (node: Node): void => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        const tag = el.tagName.toLowerCase();

        if (!ALLOWED_TAGS.has(tag)) {
          if (tag === 'script' || tag === 'style' || tag === 'iframe' || tag === 'object') {
            el.remove();
            continue;
          }
          // Unwrap disallowed formatting tags but keep their text/children
          cleanNode(el);
          const parent = el.parentNode;
          if (parent) {
            while (el.firstChild) {
              parent.insertBefore(el.firstChild, el);
            }
            parent.removeChild(el);
          }
          continue;
        }

        // Remove unsafe attributes
        const attrs = Array.from(el.attributes);
        for (const attr of attrs) {
          const name = attr.name.toLowerCase();
          if (name.startsWith('on') || name === 'style') {
            el.removeAttribute(attr.name);
            continue;
          }
          if (tag === 'img') {
            if (name === 'src') {
              const val = attr.value.trim();
              if (
                !val.startsWith('data:image/') &&
                !val.startsWith('https://') &&
                !val.startsWith('http://') &&
                !val.startsWith('/')
              ) {
                el.removeAttribute('src');
              }
            } else if (name !== 'alt' && name !== 'width' && name !== 'height') {
              el.removeAttribute(attr.name);
            }
          } else if (tag === 'a') {
            if (name === 'href') {
              const val = attr.value.trim().toLowerCase();
              if (val.startsWith('javascript:') || val.startsWith('data:')) {
                el.removeAttribute('href');
              }
            } else if (name !== 'target' && name !== 'rel') {
              el.removeAttribute(attr.name);
            }
          } else if (name !== 'colspan' && name !== 'rowspan') {
            el.removeAttribute(attr.name);
          }
        }

        if (tag === 'a') {
          el.setAttribute('rel', 'noopener noreferrer');
          el.setAttribute('target', '_blank');
        }

        cleanNode(el);
      }
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}

function renderKatexExpression(tex: string, displayMode: boolean): string {
  const cleanTex = decodeBasicEntities(tex).trim();
  if (!cleanTex) return '';
  try {
    return katex.renderToString(cleanTex, {
      displayMode,
      throwOnError: false,
      strict: false,
      output: 'htmlAndMathml',
    });
  } catch {
    return escapeHtml(tex);
  }
}

/**
 * Replaces $$...$$, \[...\], $...$, \(...\) in an already-sanitized HTML string.
 * Skips replacing inside existing HTML tag attributes.
 */
export function renderMathInHtml(rawHtml: string): string {
  const safeHtml = sanitizeHtml(rawHtml);

  // Split by HTML tags so we never touch attributes like src="data:image/..."
  const parts = safeHtml.split(/(<[^>]+>)/g);

  const renderedParts = parts.map((part) => {
    if (part.startsWith('<') && part.endsWith('>')) {
      return part;
    }

    let text = part;
    // Display math: $$...$$
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) =>
      renderKatexExpression(tex, true),
    );
    // Display math: \[...\]
    text = text.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex: string) =>
      renderKatexExpression(tex, true),
    );
    // Inline math: \(...\)
    text = text.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex: string) =>
      renderKatexExpression(tex, false),
    );
    // Inline math: $...$ (avoid matching currency like $50 or empty $$)
    text = text.replace(/(?<!\\)\$(?!\s)([^$\n]+?)(?<!\s)\$/g, (_, tex: string) =>
      renderKatexExpression(tex, false),
    );
    return text;
  });

  return renderedParts.join('');
}

/**
 * Escapes plain text (for quiz questions/options/notes) and renders LaTeX delimiters.
 */
export function renderMathInPlainText(text: string): string {
  const escaped = escapeHtml(text).replace(/\n/g, '<br />');
  return renderMathInHtml(escaped);
}
