import {useMemo} from 'react';
import {renderMathInHtml, renderMathInPlainText} from '../utils/mathRender';

interface MathHtmlProps {
  content: string;
  mode?: 'html' | 'text';
  className?: string;
}

export function MathHtml({content, mode = 'text', className = ''}: MathHtmlProps) {
  const rendered = useMemo(() => {
    if (mode === 'html') {
      return renderMathInHtml(content);
    }
    return renderMathInPlainText(content);
  }, [content, mode]);

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{__html: rendered}}
    />
  );
}
