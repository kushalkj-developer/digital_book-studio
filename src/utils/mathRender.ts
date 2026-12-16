import katex from 'katex';

function renderTexSegment(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: true,
    });
  } catch {
    return displayMode ? `\\[${tex}\\]` : `\\(${tex}\\)`;
  }
}

/**
 * Synchronously converts LaTeX delimiters ($$...$$, \[...\], \(...\), and $...$)
 * inside book HTML/text strings into crisp KaTeX HTML with graceful fallback.
 */
export function renderMathInHtml(input: string): string {
  if (!input) return '';

  // 1. Display math: $$...$$ and \[...\]
  let out = input.replace(/\$\$([\s\S]+?)\$\$/g, (_m, tex: string) =>
    renderTexSegment(tex, true)
  );
  out = out.replace(/\\\[([\s\S]+?)\\\]/g, (_m, tex: string) =>
    renderTexSegment(tex, true)
  );

  // 2. Inline math: \(...\)
  out = out.replace(/\\\(([\s\S]+?)\\\)/g, (_m, tex: string) =>
    renderTexSegment(tex, false)
  );

  // 3. Inline math: $...$ (single dollar, excluding currency amounts like $50)
  out = out.replace(/(^|[^\\])\$(?!\d[\d.,]*(?:\s|$))([^$\n]+?)\$/g, (_m, prefix: string, tex: string) =>
    `${prefix}${renderTexSegment(tex, false)}`
  );

  // 4. Safety net: rescue any raw (\vec{...}) / (\frac{...}) style paren-wrapped LaTeX commands
  out = out.replace(/\(([^()]*\\(?:vec|hat|frac|sqrt|times|cdot|alpha|beta|gamma|delta|theta|phi|psi|omega|sigma|rho|lambda|mu|varepsilon|epsilon|Delta|Sigma|Phi|Omega|oint|int|sum|partial|nabla|infty|propto|approx|neq|le|ge|pm|mp|to|rightarrow|implies|iff|text|mathbf|mathrm)\b[^()]*)\)/g, (match, inner: string) => {
    if (match.includes('katex')) return match;
    return `(${renderTexSegment(inner, false)})`;
  });

  return out;
}
