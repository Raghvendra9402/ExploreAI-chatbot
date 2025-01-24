import markdownit from "markdown-it";
import DOMPurify from "dompurify";

interface MarkdownProps {
  text: string;
}

const md = markdownit();
export function Markdown({ text }: MarkdownProps) {
  const htmlContent = md.render(text);
  const sanitized = DOMPurify.sanitize(htmlContent);
  return <div dangerouslySetInnerHTML={{ __html: sanitized }}></div>;
}
