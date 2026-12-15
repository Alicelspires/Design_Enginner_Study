import type { ReactNode } from "react";
import type { ContentProps } from "../data/content";

type ModulesLayoutProps = {
  content: ContentProps;
  sectionLabel?: string;
  children: ReactNode;
};

export default function ModulesLayout({
  content,
  sectionLabel = "Interactive experiment",
  children,
}: ModulesLayoutProps) {
    const hasCitations = Boolean(content.citations && content.citations.length > 0);

    return (
        <article className="lab_article">
        <header className="lab_header">
            <p className="lab_eyebrow">{content.eyebrow}</p>
            <h1 className="lab_title">{content.title}</h1>
            <p className="lab_subtitle">{content.subtitle}</p>
        </header>

        <section className="lab_section" aria-label={sectionLabel}>
            <p className="lab_description">{content.description}</p>

            {children}

        </section>

        {hasCitations && (
            <footer id="footer_citations" className="lab_footer" aria-label="Citations">
            <p className="lab_footer_label">References</p>
            <ul className="lab_footer_list">
                {content.citations!.map((item) => (
                <li key={item.href} className="lab_footer_item">
                    {item.source && (
                        <span className="lab_footer_source">{item.source}</span>
                    )}
                    {' '}
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="lab_footer_link">
                        {item.label}
                    </a>
                </li>
                ))}
            </ul>
            </footer>
        )}
        </article>
    );
}