import { FC } from 'react'
import { SeoPage } from '../seo/pages'
import { JsonLd } from './JsonLd'

export const SeoContent: FC<{ page: SeoPage }> = ({ page }) => (
  <article className="content-article">
    <JsonLd page={page} />
    {page.paragraphs.map((p, i) => (
      <p key={i}>{p}</p>
    ))}
    {page.featureBlocks?.length ? (
      <>
        <h2>What you can generate</h2>
        <ul>
          {page.featureBlocks.map((f) => (
            <li key={f.title}>
              <strong>{f.title}</strong> — {f.text}
            </li>
          ))}
        </ul>
      </>
    ) : null}
    {page.howTo.length ? (
      <>
        <h2>{page.tool === 'hub' ? 'How to use Free SEO Generator' : 'How to use'}</h2>
        <ol>
          {page.howTo.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </>
    ) : null}
    {page.tagGuide?.length ? (
      <>
        <h2>What each tag and file is for</h2>
        {page.tagGuide.map((block) => (
          <TagGuideBlock key={block.title} heading={block.title} text={block.text} />
        ))}
      </>
    ) : null}
    {page.tips?.length ? (
      <>
        <h2>SEO tips and best practices</h2>
        <ul>
          {page.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </>
    ) : null}
    {page.privacyNote ? (
      <>
        <h2>Privacy and how your data is handled</h2>
        <p>{page.privacyNote}</p>
      </>
    ) : null}
    {page.guideLinks?.length ? (
      <>
        <h2>Guides and more free tools</h2>
        <ul>
          {page.guideLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
              {link.note ? ` — ${link.note}` : null}
            </li>
          ))}
        </ul>
      </>
    ) : null}
    {page.guideSections?.map((section) => (
      <div key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs?.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {section.list?.length ? (
          <ul>
            {section.list.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong> — {item.text}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    ))}
    {page.faq.length ? (
      <>
        <h2>{page.tool === 'hub' ? 'Frequently asked questions' : 'FAQ'}</h2>
        <dl className="faq">
          {page.faq.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </>
    ) : null}
  </article>
)

const TagGuideBlock: FC<{ heading: string; text: string }> = ({ heading, text }) => (
  <>
    <h3>{heading}</h3>
    <p>{text}</p>
  </>
)