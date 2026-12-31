import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Bath,
  Check,
  Copy,
  MapPin,
  Ruler,
  Search,
} from 'lucide-react'
import Header from './header'
import Footer from './footer'
import FindPropertySection from './find-property-section'
import FAQSection from './faq-section'
import TestimonialsSection from './testimonials-section'
import ExploreByLifestyle from './explore-by-lifestyle'
import ContactSection from './contact-section'
import PageShimmer from './page-shimmer'
import { api, photos, type Listing } from '../workspace/api'
import { categories } from '../search'
import type { SearchCriteria } from '../search'

const fallbackListings: Listing[] = [
  {
    id: 'casa-verde', name: 'Casa Verde', category: 'Apartment', branch: 'Dhanmondi',
    beds: 2, baths: 2, area: 1180, mode: 'Buy', price: 28500000, image: 0,
    launch: false, featured: true,
  },
  {
    id: 'glass-house', name: 'The Glass House', category: 'Villa', branch: 'Gulshan',
    beds: 4, baths: 3, area: 2200, mode: 'Buy', price: 42000000, image: 1,
    launch: true, featured: false,
  },
  {
    id: 'cedar-residence', name: 'The Cedar Residence', category: 'House', branch: 'Uttara',
    beds: 4, baths: 3, area: 2200, mode: 'Buy', price: 28000000, image: 2,
    launch: false, featured: false,
  },
  {
    id: 'park-office', name: 'Park Avenue Studio', category: 'Office', branch: 'Banani',
    beds: 0, baths: 1, area: 950, mode: 'Rent', price: 45000, image: 3,
    launch: false, featured: false,
  },
]

const slugify = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <section className="px-5 pb-8 pt-24 sm:px-8 sm:pb-12 lg:px-[8%]">
      <div className="mx-auto max-w-[1200px]">
        <p className="inline-flex rounded-full border border-[#a9b89f] px-3 py-1.5 text-xs font-medium text-[#314432]">{eyebrow}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <h1 className="max-w-[760px] text-[36px] font-semibold leading-[1.02] tracking-[-1.8px] sm:text-[50px] lg:text-[58px]">{title}</h1>
          <p className="max-w-[420px] text-sm leading-relaxed text-[#505750] md:justify-self-end">{copy}</p>
        </div>
      </div>
    </section>
  )
}

function PageMetadata({ path, listings }: { path: string; listings: Listing[] }) {
  useEffect(() => {
    const cleanPath = path.replace(/\/$/, '') || '/'
    const pages: Record<string, { title: string; description: string }> = {
      '/about': { title: 'About EstateFlow | Property Guidance in Dhaka', description: 'Learn how EstateFlow helps people find homes and property in Dhaka with local knowledge, curated listings and personal guidance.' },
      '/contact': { title: 'Contact EstateFlow | Plan a Property Viewing', description: 'Talk with EstateFlow about homes, apartments and office spaces in Dhaka. Ask a question or plan a property viewing.' },
      '/faq': { title: 'Property Questions and Answers | EstateFlow', description: 'Find answers about buying property, viewings, financing and the next steps with EstateFlow.' },
      '/lifestyle': { title: 'Explore Homes by Lifestyle | EstateFlow Dhaka', description: 'Explore family houses, apartments and office spaces selected for the way you want to live and work.' },
      '/properties': { title: 'Property Listings in Dhaka | EstateFlow', description: 'Browse homes, apartments, villas and office spaces for sale or rent in Dhanmondi, Uttara and Dhaka.' },
      '/testimonials': { title: 'EstateFlow Client Stories and Reviews', description: 'Read stories from property owners and investors who worked with EstateFlow to find the right property.' },
      '/demo': { title: 'EstateFlow Workspace Demo Login', description: 'View the fictional customer login for the EstateFlow workspace demo.' },
    }
    const detailSlug = cleanPath.match(/^\/properties\/([^/]+)$/)?.[1]
    const detail = detailSlug
      ? listings.find((item) => item.id === detailSlug || slugify(item.name) === detailSlug)
      : undefined
    const metadata = detail
      ? {
          title: `${detail.name} | Property in ${detail.branch}, Dhaka | EstateFlow`,
          description: `Explore ${detail.name}, a ${detail.category.toLowerCase()} in ${detail.branch}, Dhaka. View property details and contact EstateFlow to arrange a viewing.`,
        }
      : pages[cleanPath] || {
          title: 'Page not found | EstateFlow',
          description: 'The requested EstateFlow page could not be found.',
        }
    const canonical = `https://estateflow-coral.vercel.app${cleanPath}`
    document.title = metadata.title
    const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }
      element.content = content
    }
    setMeta('meta[name="description"]', 'name', 'description', metadata.description)
    setMeta('meta[name="robots"]', 'name', 'robots', cleanPath === '/demo' ? 'noindex,nofollow' : 'index,follow,max-image-preview:large')
    setMeta('meta[property="og:title"]', 'property', 'og:title', metadata.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', metadata.description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical)
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    setMeta('meta[property="og:image"]', 'property', 'og:image', 'https://estateflow-coral.vercel.app/og-cover.webp')
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', metadata.title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metadata.description)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', 'https://estateflow-coral.vercel.app/og-cover.webp')
    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.rel = 'canonical'
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.href = canonical
  }, [listings, path])
  return null
}

function ListingCard({ listing, connected }: { listing: Listing; connected: boolean }) {
  const slug = slugify(listing.name) || listing.id
  return (
    <article className="group overflow-hidden rounded-[22px] border border-[#d9e2d4] bg-white shadow-[0_8px_24px_rgba(36,52,34,0.07)]">
      <a className="relative block aspect-[1.28/1] overflow-hidden" href={`/properties/${slug}`}>
        <img alt={listing.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" src={photos[listing.image] || photos[0]} />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium">{listing.mode === 'Rent' ? 'For Rent' : listing.launch ? 'New Launch' : 'For Sale'}</span>
        <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90"><ArrowUpRight size={16} /></span>
      </a>
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold tracking-tight">{listing.name}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-[#596258]"><MapPin size={14} />{listing.branch}, Dhaka</p>
          </div>
          <p className="shrink-0 text-sm font-semibold">{connected ? '৳' : '$'}{listing.price.toLocaleString('en-IN')}{listing.mode === 'Rent' ? '/mo' : ''}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-[#e5e9e1] pt-3 text-xs text-[#404840]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#eff6e9] px-2.5 py-1.5"><BedDouble size={13} />{listing.beds || 'Open'} beds</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#eff6e9] px-2.5 py-1.5"><Bath size={13} />{listing.baths} baths</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#eff6e9] px-2.5 py-1.5"><Ruler size={13} />{listing.area.toLocaleString()} sq. ft.</span>
        </div>
      </div>
    </article>
  )
}

function PropertiesPage({ listings, connected }: { listings: Listing[]; connected: boolean }) {
  const requestedCategory = new URLSearchParams(window.location.search).get('category')
  const [category, setCategory] = useState(categories.includes(requestedCategory as (typeof categories)[number]) ? requestedCategory as string : 'All')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => listings.filter((listing) =>
    (category === 'All' || listing.category === category) &&
    `${listing.name} ${listing.branch} ${listing.category}`.toLowerCase().includes(query.toLowerCase()),
  ), [category, listings, query])

  return <>
    <PageIntro eyebrow="Thoughtfully selected homes" title="Find a place that feels like yours." copy="Explore homes, apartments and spaces selected around the way you want to live. Use the filters to narrow your search, then open a listing for the details." />
    <section className="px-5 pb-20 sm:px-8 lg:px-[8%]">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-4 rounded-2xl border border-[#e0e8db] bg-white/75 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex flex-wrap gap-2" aria-label="Filter property category">
            {categories.map((item) => <button aria-pressed={category === item} className={`rounded-full border px-3.5 py-2 text-sm ${category === item ? 'border-black bg-black text-white' : 'border-[#c6d0c1] hover:bg-[#eff6e9]'}`} key={item} onClick={() => setCategory(item)} type="button">{item}</button>)}
          </div>
          <label className="flex h-11 min-w-0 items-center gap-2 rounded-full border border-[#d9e2d4] bg-[#f8fbf5] px-4 sm:w-[290px]">
            <Search aria-hidden="true" size={16} />
            <span className="sr-only">Search properties</span>
            <input className="min-w-0 flex-1 bg-transparent text-sm outline-none" onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Search by name or area" value={query} />
          </label>
        </div>
        <p className="mt-5 text-sm text-[#596258]" role="status">{filtered.length} properties to explore</p>
        {filtered.length ? <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((listing) => <ListingCard connected={connected} key={listing.id} listing={listing} />)}</div> : <p className="mt-6 rounded-2xl border border-dashed border-[#bcc9b7] p-10 text-center text-sm text-[#596258]">No properties match that search. Try another name or category.</p>}
      </div>
    </section>
  </>
}

function PropertyDetail({ listings, connected }: { listings: Listing[]; connected: boolean }) {
  const pathSlug = decodeURIComponent(window.location.pathname.split('/').filter(Boolean).at(-1) || '')
  const listing = listings.find((item) => item.id === pathSlug || slugify(item.name) === pathSlug) || listings[0]
  if (!listing) return <PageIntro eyebrow="Listing unavailable" title="We couldn't find that property." copy="Browse the latest homes and spaces in our property listings." />
  const image = photos[listing.image] || photos[0]
  return <>
    <div className="px-5 pb-8 pt-24 sm:px-8 lg:px-[8%]"><div className="mx-auto max-w-[1200px]"><a className="inline-flex items-center gap-2 text-sm text-[#465146] hover:underline" href="/properties"><ArrowLeft size={15} />All properties</a>
      <div className="mt-5 grid gap-3 overflow-hidden rounded-[24px] sm:grid-cols-[1.55fr_0.8fr] sm:gap-3">
        <img alt={listing.name} className="h-full min-h-[280px] max-h-[580px] w-full object-cover sm:aspect-[1.35/1]" src={image} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1"><img alt={`${listing.name}, exterior view`} className="h-full min-h-[150px] max-h-[284px] w-full rounded-xl object-cover" src={photos[(listing.image + 1) % photos.length]} /><img alt={`${listing.name}, neighborhood view`} className="h-full min-h-[150px] max-h-[284px] w-full rounded-xl object-cover" src={photos[(listing.image + 2) % photos.length]} /></div>
      </div>
    </div></div>
    <section className="px-5 pb-20 sm:px-8 lg:px-[8%]"><div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[1fr_340px]">
      <div><p className="inline-flex rounded-full bg-[#e6f3dc] px-3 py-1.5 text-xs font-medium">{listing.mode === 'Rent' ? 'For rent' : listing.launch ? 'New launch' : 'For sale'} · {listing.category}</p><h1 className="mt-4 text-4xl font-semibold tracking-[-1.5px] sm:text-5xl">{listing.name}</h1><p className="mt-3 flex items-center gap-2 text-[#596258]"><MapPin size={17} />{listing.branch}, Dhaka, Bangladesh</p>
        <div className="mt-6 flex flex-wrap gap-2">{[[BedDouble, `${listing.beds || 'Open plan'} bedrooms`], [Bath, `${listing.baths} bathrooms`], [Ruler, `${listing.area.toLocaleString()} sq. ft.`]].map(([Icon, label], index) => { const FeatureIcon = Icon as typeof BedDouble; return <span className="inline-flex items-center gap-2 rounded-full border border-[#d9e2d4] bg-white/70 px-4 py-2.5 text-sm" key={index}><FeatureIcon size={16} />{label as string}</span> })}</div>
        <div className="mt-9 border-t border-[#dfe7da] pt-7"><h2 className="text-2xl font-semibold">A home with room to feel at home</h2><p className="mt-3 max-w-[680px] text-sm leading-7 text-[#505750]">Explore a thoughtfully selected {listing.category.toLowerCase()} in {listing.branch}. The EstateFlow team can help you arrange a viewing, learn more about the neighborhood, and understand the next steps at your pace.</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{['Curated property details', 'Local neighborhood guidance', 'Flexible viewing support', 'Clear next steps'].map((item) => <p className="flex items-center gap-2 text-sm" key={item}><span className="grid h-6 w-6 place-items-center rounded-full bg-[#dff5d1]"><Check size={14} /></span>{item}</p>)}</div></div>
      </div>
      <aside className="h-fit rounded-[22px] border border-[#dce5d7] bg-white/85 p-5 shadow-[0_10px_30px_rgba(36,52,34,0.07)] sm:p-6"><p className="text-sm text-[#596258]">Price</p><p className="mt-1 text-3xl font-semibold tracking-tight">{connected ? '৳' : '$'}{listing.price.toLocaleString('en-IN')}<span className="text-sm font-normal text-[#596258]">{listing.mode === 'Rent' ? ' / month' : ''}</span></p><p className="mt-4 text-sm leading-relaxed text-[#596258]">Interested in this property? Our team can help with details and a private viewing.</p><a className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#d3f2c5] text-sm font-semibold hover:bg-[#c4ecb2]" href={`/contact?property=${encodeURIComponent(listing.id)}`}>Ask about this home<ArrowRight size={16} /></a><a className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-[#d1d9cd] text-sm font-medium hover:bg-[#f4f9ef]" href="/properties">See other properties</a></aside>
    </div></section>
  </>
}

function DemoPage() {
  const [copiedRole, setCopiedRole] = useState('')
  const accounts = [
    ['Admin', 'admin@estateflow.example', 'OaITOOoumTKNLoQeQ7dJpA'],
    ['Manager', 'manager@estateflow.example', 'LouvpU155s0K5A3BtoDEnQ'],
    ['HR', 'hr@estateflow.example', 'GQ5nwGjgJXMMI0_3JI2jJg'],
    ['Sales', 'sales@estateflow.example', 'N-NIArXglnR-TXibOng5Pw'],
    ['Employee', 'employee@estateflow.example', 'MySLPMXp3pWiFwIAs-niuA'],
    ['Accountant', 'accountant@estateflow.example', 'xJRZ2D9v4H1oFBSSJlgw8g'],
    ['Customer', 'customer@estateflow.example', '1bO8L2eEloHSEyI0RneGhQ'],
    ['Tenant', 'tenant@estateflow.example', 'I8plta3c8BMwEFvKX1y2GQ'],
    ['Owner', 'owner@estateflow.example', 'gnCQBbafXaFIhbEpPz5jWQ'],
    ['Auditor', 'auditor@estateflow.example', 'VNSZxSztAbynfrlxbYC3ww'],
    ['Marketing', 'marketing@estateflow.example', 'ZeVbSDqIbG2TeoaLoWyNVg'],
    ['Property', 'property@estateflow.example', 'cw-HjLPg4BQpCKRYDJuerA'],
  ]
  async function copyCredentials(role: string, email: string, password: string) {
    try {
      await navigator.clipboard.writeText(`Email: ${email}\nPassword: ${password}`)
      setCopiedRole(role)
      window.setTimeout(() => setCopiedRole(''), 2200)
    } catch {
      setCopiedRole('')
    }
  }

  return <>
    <PageIntro eyebrow="EstateFlow workspace demo" title="Choose a role and explore the workspace." copy="Use any of these fictional demo accounts to sign in. Each role opens a different set of workspace tools and sample workflows." />
    <section className="px-5 pb-20 sm:px-8 lg:px-[8%]"><div className="mx-auto max-w-[1200px]">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-[#596258]">12 role-based demo accounts</p><a className="inline-flex h-11 w-fit items-center justify-center gap-2 rounded-full bg-[#163d32] px-5 text-sm font-semibold text-white hover:bg-emerald-800" href="/workspace">Open workspace sign in<ArrowUpRight size={16} /></a></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {accounts.map(([role, email, password]) => <article className="rounded-[20px] border border-[#dce5d7] bg-white/85 p-4 shadow-[0_7px_22px_rgba(36,52,34,0.05)] sm:p-5" key={role}>
          <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-semibold">{role}</h2><span className="rounded-full bg-[#e8f3e2] px-2.5 py-1 text-xs font-medium text-[#314432]">Demo role</span></div>
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="text-xs font-medium uppercase tracking-wide text-[#6a7468]">Email / ID</dt><dd className="mt-1 break-all font-mono text-[13px]">{email}</dd></div>
            <div><dt className="text-xs font-medium uppercase tracking-wide text-[#6a7468]">Password</dt><dd className="mt-1 break-all font-mono text-[13px]">{password}</dd></div>
          </dl>
          <button className="mt-4 inline-flex h-9 items-center gap-2 rounded-full border border-[#cbd7c5] px-3 text-xs font-semibold hover:bg-[#f1f7ed]" onClick={() => void copyCredentials(role, email, password)} type="button">{copiedRole === role ? <Check size={14} /> : <Copy size={14} />}{copiedRole === role ? 'Copied' : 'Copy login'}</button>
        </article>)}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-[#596258]">These accounts and records are fictional and intended for this public demo workspace.</p>
    </div></section>
  </>
}

function PublicPages({ path }: { path: string }) {
  const [liveListings, setLiveListings] = useState<Listing[]>()
  const [selectedUnit, setSelectedUnit] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => { api<Listing[]>('public/properties').then(setLiveListings).catch(() => setLiveListings(undefined)).finally(() => setLoading(false)) }, [])
  useEffect(() => { const selected = new URLSearchParams(window.location.search).get('property'); if (selected) setSelectedUnit(selected) }, [])
  const listings = liveListings || fallbackListings
  const connected = !!liveListings
  if (loading) return <div className="min-h-screen bg-[#f4f9ef] text-[#171918]"><Header /><PageShimmer /><div className="px-3 py-3 sm:px-6 sm:py-4"><Footer /></div></div>
  const detailMatch = path.match(/^\/properties\/[^/]+\/?$/)
  let page: ReactNode
  if (path === '/properties' || path === '/properties/') page = <PropertiesPage connected={connected} listings={listings} />
  else if (detailMatch) page = <PropertyDetail connected={connected} listings={listings} />
  else if (path === '/demo' || path === '/demo/') page = <DemoPage />
  else if (path === '/contact' || path === '/contact/') page = <><PageIntro eyebrow="Let's talk about your next move" title="A thoughtful conversation starts here." copy="Tell us what you are looking for. We will help you explore the right home, location, and next step." /><ContactSection listings={liveListings} selectUnit={setSelectedUnit} unit={selectedUnit} /></>
  else if (path === '/about' || path === '/about/') page = <><PageIntro eyebrow="About EstateFlow" title="Good property decisions start with listening." copy="We bring local insight and a carefully considered selection together, so finding a place feels personal from the first conversation." /><FindPropertySection /><section className="px-5 pb-20 sm:px-8 lg:px-[8%]"><div className="mx-auto grid max-w-[1200px] gap-5 rounded-[24px] bg-[#e8f3e2] p-6 sm:p-10 md:grid-cols-3">{[['01', 'Listen first', 'We start with your plans, priorities, and daily life.'], ['02', 'Curate carefully', 'We bring forward homes that fit what matters to you.'], ['03', 'Guide with care', 'Our team stays close through each next step.']].map(([number, title, body]) => <article key={number}><p className="text-sm font-semibold text-[#6b8e5c]">{number}</p><h2 className="mt-3 text-xl font-semibold">{title}</h2><p className="mt-2 text-sm leading-relaxed text-[#505750]">{body}</p></article>)}</div></section></>
  else if (path === '/faq' || path === '/faq/') page = <><PageIntro eyebrow="Here to make things clear" title="Questions, answered." copy="Learn what to expect when you explore, view, and move forward with a property through EstateFlow." /><FAQSection /></>
  else if (path === '/testimonials' || path === '/testimonials/') page = <><PageIntro eyebrow="Client stories" title="Good moves begin with the right support." copy="A few words from people who found a place that fits their plans and their lives." /><TestimonialsSection /></>
  else if (path === '/lifestyle' || path === '/lifestyle/') page = <><PageIntro eyebrow="Explore by lifestyle" title="Find a space for the life you want." copy="From family homes to city apartments and workspaces, start with the way you want your days to feel." /><ExploreByLifestyle onSearch={(criteria: SearchCriteria) => { const category = criteria.propertyType; window.location.href = category ? `/properties?category=${encodeURIComponent(category)}` : '/properties' }} /></>
  else page = <><PageIntro eyebrow="Page not found" title="This page isn't here." copy="Explore our latest property listings or head back to the EstateFlow home page." /><div className="px-5 pb-20 sm:px-8 lg:px-[8%]"><a className="inline-flex items-center gap-2 rounded-full bg-[#d3f2c5] px-5 py-3 text-sm font-semibold" href="/properties">Explore properties<ArrowUpRight size={16} /></a></div></>

  return <div className="min-h-screen bg-[#f4f9ef] text-[#171918]"><PageMetadata listings={listings} path={path} /><Header /><main>{page}</main><div className="px-3 py-3 sm:px-6 sm:py-4"><Footer connected={connected} /></div></div>
}

export default PublicPages
