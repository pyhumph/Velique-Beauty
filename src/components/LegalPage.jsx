import { useGoHome } from '../lib/sectionNav';

export default function LegalPage({ doc }) {
  const goHome = useGoHome();

  return (
    <div className="section">
      <div className="legal-wrap">
        <div className="crumb">Home / {doc.crumbLabel}</div>
        <div className="legal-heading-block">
          <div className="legal-h1">{doc.heading}</div>
          <div className="legal-updated">{doc.updated}</div>
        </div>
        {doc.intro && <div className="legal-intro">{doc.intro}</div>}
        <div className="legal-sections">
          {doc.sections.map((section) => (
            <div key={section.title} className="legal-section">
              <div className="legal-section-title">{section.title}</div>
              {section.blocks.map((block, i) =>
                block.type === 'list' ? (
                  <ul key={i} className="legal-list">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <div key={i} className="legal-section-body">
                    {block.text}
                  </div>
                ),
              )}
            </div>
          ))}
        </div>
        <a
          href="/"
          className="btn btn-ghost"
          style={{ width: 180 }}
          onClick={(e) => {
            e.preventDefault();
            goHome();
          }}
        >
          ← BACK TO HOME
        </a>
      </div>
    </div>
  );
}
