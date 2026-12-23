import React from 'react'
import Link from 'next/link'
import SiteHeader, { DEFAULT_CTA } from '../../components/SiteHeader'
import { client } from '@/app/contentful/contentful'
import { archiveLabel, currentFirst } from '@/lib/blog-archive.mjs'
import { SITE, ID, SchemaScript, breadcrumbSchema } from '@/app/config/siteSchema'

const MINT = '#CBF0B8'

function formatDate(iso) {
  if (!iso) return null
  try {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  } catch {
    return null
  }
}

function countWords(node) {
  if (!node) return 0
  if (typeof node === 'string') return node.split(/\s+/).filter(Boolean).length
  if (Array.isArray(node)) return node.reduce((s, n) => s + countWords(n), 0)
  if (typeof node === 'object') {
    if (node.value) return countWords(node.value)
    if (node.content) return countWords(node.content)
  }
  return 0
}

// The archive had no metadata, so every article listing inherited the homepage
// title and description. A Blog + ItemList schema makes the archive itself an
// entity an engine can enumerate rather than a page of unexplained links.
export const metadata = {
  title: { absolute: 'The Playbook: Writing on Ownership and the Creator Economy | Chainfren' },
  description:
    'Chainfren’s writing on audience ownership, creator economics, and how creators and brands build businesses they keep.',
  alternates: { canonical: `${SITE.url}/blog` },
  openGraph: {
    title: 'The Playbook: Writing on Ownership and the Creator Economy',
    description:
      'Chainfren’s writing on audience ownership, creator economics, and how creators and brands build businesses they keep.',
    url: `${SITE.url}/blog`,
    type: 'website',
    siteName: 'Chainfren',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Playbook: Chainfren',
    description: 'Writing on audience ownership, creator economics, and direct payments.',
  },
}

const Page = async () => {
  const blogEntries = await client.getEntries({ content_type: 'blog' }).catch(() => ({ items: [] }))

  // No posts means the CMS is empty or down. Say so, and never invent articles.
  const isReal = blogEntries.items.length > 0
  const articles = currentFirst(blogEntries.items).map((item) => ({
    title: item.fields.title || 'Untitled',
    slug: item.fields.slug,
    excerpt: item.fields.excerpt || item.fields.subtitle || '',
    date: formatDate(item.sys?.createdAt),
    archive: archiveLabel(item.sys?.createdAt),
    readMin: Math.max(1, Math.round(countWords(item.fields.content) / 220)),
  }))

  const [featured, ...rest] = articles

  // Structured data only for real posts, same reason.
  const blogSchema = isReal
    ? {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        '@id': `${SITE.url}/blog#blog`,
        name: 'The Playbook',
        description:
          'Chainfren’s writing on audience ownership, creator economics, and how creators and brands build businesses they keep.',
        url: `${SITE.url}/blog`,
        publisher: { '@id': ID.org },
        isPartOf: { '@id': ID.website },
        inLanguage: 'en',
        blogPost: articles.map((a) => ({
          '@type': 'BlogPosting',
          '@id': `${SITE.url}/blog/${a.slug}#article`,
          headline: a.title,
          url: `${SITE.url}/blog/${a.slug}`,
          ...(a.excerpt ? { description: a.excerpt } : {}),
          author: { '@id': ID.org },
          publisher: { '@id': ID.org },
        })),
      }
    : null

  return (
    <div className="cf-blog-root min-h-screen bg-white">
      {blogSchema && (
        <SchemaScript schema={[blogSchema, breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'The Playbook', path: '/blog' },
        ])]} />
      )}
      <SiteHeader badgeLabel="Sabi" accent={MINT} cta={DEFAULT_CTA} />

      <div className="cf-blog">
        {/* Hero */}
        <header className="cf-blog__hero">
          <div className="cf-blog__eyebrow">
            <span className="cf-blog__eyebrow-dot" aria-hidden="true" />
            <span>Sabi</span>
            <span className="cf-blog__eyebrow-sep" aria-hidden="true">/</span>
            <span>The Playbook</span>
          </div>
          <h1 className="cf-blog__title">
            Notes on owning your <em>audience.</em>
          </h1>
          <p className="cf-blog__lede">
            Essays on audience ownership and the creator economy, from the Chainfren team in Lagos.
          </p>
        </header>

        {!isReal && (
          <p className="cf-blog__lede" role="status">
            Articles aren&apos;t loading right now. Please try again in a few minutes.
          </p>
        )}

        {/* Featured */}
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="cf-blog__featured">
            <div className="cf-blog__featured-meta">
              <span className="cf-blog__index">01</span>
              <span className="cf-blog__featured-label">Featured</span>
            </div>
            <h2 className="cf-blog__featured-title">{featured.title}</h2>
            {featured.excerpt && (
              <p className="cf-blog__featured-excerpt">{featured.excerpt}</p>
            )}
            <div className="cf-blog__row">
              {featured.archive && <span>{featured.archive}</span>}
              {featured.archive && <span className="cf-blog__dot" aria-hidden="true">·</span>}
              {featured.date && <span>{featured.date}</span>}
              {featured.date && <span className="cf-blog__dot" aria-hidden="true">·</span>}
              <span>{featured.readMin} min read</span>
              <span className="cf-blog__cta">
                Read article
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </Link>
        )}

        {/* Rest of the list */}
        {rest.length > 0 && (
          <section className="cf-blog__list" aria-label="All articles">
            <header className="cf-blog__list-head">
              <h3>All articles</h3>
              <span>{String(rest.length + 1).padStart(2, '0')} pieces</span>
            </header>
            <ul>
              {rest.map((article, i) => (
                <li key={article.slug} className="cf-blog__item">
                  <Link href={`/blog/${article.slug}`} className="cf-blog__item-link">
                    <span className="cf-blog__index">{String(i + 2).padStart(2, '0')}</span>
                    <div className="cf-blog__item-body">
                      <h4 className="cf-blog__item-title">{article.title}</h4>
                      {article.excerpt && (
                        <p className="cf-blog__item-excerpt">{article.excerpt}</p>
                      )}
                      <div className="cf-blog__row cf-blog__row--mini">
                        {article.archive && <span>{article.archive}</span>}
                        {article.archive && <span className="cf-blog__dot" aria-hidden="true">·</span>}
                        {article.date && <span>{article.date}</span>}
                        {article.date && <span className="cf-blog__dot" aria-hidden="true">·</span>}
                        <span>{article.readMin} min read</span>
                      </div>
                    </div>
                    <span className="cf-blog__item-arrow" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}

export default Page
