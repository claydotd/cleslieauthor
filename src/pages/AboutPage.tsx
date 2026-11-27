import { MarkdownContent } from '../components/MarkdownContent'
import { SEO } from '../components/SEO'
import aboutContent from '../content/about.md?raw'
import { assetUrl } from '../lib/assetUrl'
import { markdownBody, pageImage } from '../lib/markdown'
import { canonicalUrl, siteConfig } from '../lib/siteConfig'

const photo = pageImage(aboutContent)

export function AboutPage() {
  return (
    <section className="page">
      <SEO
        title="About"
        description={`Learn more about ${siteConfig.authorName} — author, researcher, and writer.`}
        canonical={canonicalUrl('/about')}
      />
      <div className="about-layout">
        <div className="about-content">
          <MarkdownContent>{markdownBody(aboutContent)}</MarkdownContent>
        </div>
        {photo.show && photo.src ? (
          <img
            className="about-photo"
            src={assetUrl(photo.src)}
            alt={`${siteConfig.authorName}`}
            width={900}
            height={900}
          />
        ) : null}
      </div>
    </section>
  )
}
