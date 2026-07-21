import Link from 'next/link'
import { ArrowRight, Building2, ChevronRight, MapPin, Megaphone, Search, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = { primaryTask: TaskKey; primaryRoute: string; posts: SitePost[]; timeSections: HomeTimeSection[] }
const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

function dedupe(posts: SitePost[]) {
  return Array.from(new Map(posts.filter(Boolean).map((post) => [post.slug || post.id || post.title, post])).values())
}

function postPool(posts: SitePost[], timeSections: HomeTimeSection[]) {
  return dedupe([...posts, ...timeSections.flatMap((section) => section.posts)])
}

function ListingCard({ post, href, compact = false }: { post: SitePost; href: string; compact?: boolean }) {
  const excerpt = getEditableExcerpt(post, compact ? 80 : 130)
  return (
    <Link href={href} className={`group grid overflow-hidden border border-[var(--editable-border)] bg-white transition duration-300 hover:-translate-y-1 hover:border-[var(--slot4-accent)] hover:shadow-[0_18px_45px_rgba(44,54,57,.12)] ${compact ? 'grid-cols-[92px_1fr]' : ''}`}>
      <div className={`relative overflow-hidden bg-[var(--slot4-media-bg)] ${compact ? 'min-h-[118px]' : 'aspect-[4/3]'}`}>
        <img src={getEditablePostImage(post)} alt={post.title || 'Listing image'} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        {!compact ? <span className="absolute left-3 top-3 bg-[var(--slot4-dark-bg)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-white">{getEditableCategory(post)}</span> : null}
      </div>
      <div className={compact ? 'min-w-0 p-4' : 'p-5'}>
        {compact ? <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--slot4-accent)]">{getEditableCategory(post)}</p> : null}
        <h3 className={`${compact ? 'line-clamp-2 text-base' : 'line-clamp-2 text-xl'} editable-display font-bold leading-tight text-[var(--slot4-page-text)]`}>{post.title || 'Untitled listing'}</h3>
        {excerpt ? <p className={`mt-2 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)] ${compact ? 'hidden sm:block' : ''}`}>{excerpt}</p> : null}
        {!compact ? <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[.12em] text-[var(--slot4-accent)]">View details <ArrowRight className="h-3.5 w-3.5" /></span> : null}
      </div>
    </Link>
  )
}

export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = postPool(posts, timeSections)
  const lead = pool[0]
  return (
    <section className="directory-grid relative overflow-hidden bg-[var(--slot4-dark-bg)] text-white">
      <div className="directory-dots absolute -left-6 top-14 h-28 w-28 text-[var(--slot4-accent)] opacity-70" />
      <div className={`${container} grid min-h-[580px] items-center gap-10 py-16 lg:grid-cols-[.88fr_1.12fr] lg:py-20`}>
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.22em] text-[var(--slot4-accent)]"><Sparkles className="h-4 w-4" /> Local finds, made simple</p>
          <h1 className="editable-display mt-5 max-w-2xl text-4xl font-bold leading-[1.03] tracking-[-.045em] sm:text-5xl lg:text-[4.2rem]">Find trusted sellers & standout local offers.</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/68">Browse fresh classifieds and independent profiles, compare the essentials, and connect directly with people near you.</p>
          <form action="/search" className="mt-8 grid max-w-2xl border-[6px] border-white/10 bg-white sm:grid-cols-[1fr_auto]">
            <label className="flex items-center gap-3 px-5 text-[var(--slot4-page-text)]">
              <Search className="h-5 w-5 text-[var(--slot4-accent)]" />
              <input name="q" type="search" placeholder="What are you looking for?" className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-[var(--slot4-muted-text)]" />
            </label>
            <button className="bg-[var(--slot4-accent)] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#8f694d]">Search directory</button>
          </form>
          <div className="mt-6 flex flex-wrap gap-2">
            {SITE_CONFIG.tasks.filter((item) => item.enabled && item.key !== 'profile').slice(0, 5).map((item) => <Link key={item.key} href={item.route} className="border border-white/18 px-3 py-2 text-xs font-semibold text-white/70 transition hover:border-[var(--slot4-accent)] hover:text-white">{item.label}</Link>)}
          </div>
        </div>

        <div className="relative hidden min-h-[500px] lg:block">
          <div className="absolute inset-x-0 bottom-0 top-8 overflow-hidden border-[12px] border-white/8 bg-[var(--slot4-media-bg)]">
            {lead ? <img src={getEditablePostImage(lead)} alt={lead.title || 'Featured local listing'} className="h-full w-full object-cover" /> : <div className="h-full bg-[var(--slot4-panel-bg)]" />}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(44,54,57,.9))]" />
            {lead ? <div className="absolute inset-x-0 bottom-0 p-8"><p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--slot4-accent)]">Featured today</p><h2 className="editable-display mt-3 max-w-xl text-3xl font-bold">{lead.title || 'Featured listing'}</h2><Link href={postHref(primaryTask, lead, primaryRoute)} className="mt-5 inline-flex items-center gap-2 text-sm font-bold">Explore offer <ArrowRight className="h-4 w-4" /></Link></div> : null}
          </div>
          <div className="absolute -bottom-4 -left-8 grid grid-cols-3 bg-white text-[var(--slot4-page-text)] shadow-2xl">
            {[['24/7','Discovery'],['Direct','Contact'],['Fresh','Offers']].map(([value,label]) => <div key={label} className="border-r border-[var(--editable-border)] px-6 py-4 last:border-0"><strong className="editable-display block text-lg">{value}</strong><span className="text-[10px] uppercase tracking-[.12em] text-[var(--slot4-muted-text)]">{label}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute }: HomeSectionProps) {
  const tasks = SITE_CONFIG.tasks.filter((item) => item.enabled && item.key !== 'profile')
  const icons = [Megaphone, UserRound, Building2, ShieldCheck]
  return (
    <section className="border-b border-[var(--editable-border)] bg-white">
      <div className={`${container} py-14`}>
        <div className="flex items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[var(--slot4-accent)]">Browse the network</p><h2 className="editable-display mt-2 text-3xl font-bold">What can we help you find?</h2></div><Link href={primaryRoute} className="hidden items-center gap-2 text-sm font-bold sm:flex">View everything <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="mt-8 grid border-l border-t border-[var(--editable-border)] sm:grid-cols-2 lg:grid-cols-4">
          {tasks.slice(0, 4).map((task, index) => { const Icon = icons[index] || Building2; return <Link key={task.key} href={task.route} className="group flex items-center gap-4 border-b border-r border-[var(--editable-border)] p-6 transition hover:bg-[var(--slot4-dark-bg)] hover:text-white"><span className="flex h-12 w-12 items-center justify-center bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)]"><Icon className="h-5 w-5" /></span><span className="font-bold">{task.label}</span><ChevronRight className="ml-auto h-4 w-4 opacity-40 group-hover:opacity-100" /></Link> })}
        </div>
      </div>
    </section>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = postPool(posts, timeSections).slice(1, 8)
  if (!pool.length) return null
  const feature = pool[0]
  return (
    <section className="bg-[var(--slot4-page-bg)]">
      <div className={`${container} py-16 lg:py-20`}>
        <div className="grid gap-10 lg:grid-cols-[1.18fr_.82fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[var(--slot4-accent)]">Editor’s selection</p>
            <h2 className="editable-display mt-2 text-3xl font-bold">Offers worth a closer look</h2>
            <Link href={postHref(primaryTask, feature, primaryRoute)} className="group relative mt-8 block min-h-[440px] overflow-hidden bg-[var(--slot4-dark-bg)] text-white">
              <img src={getEditablePostImage(feature)} alt={feature.title || 'Featured offer'} className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(44,54,57,.94))]" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9"><p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--slot4-accent)]">{getEditableCategory(feature)}</p><h3 className="editable-display mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">{feature.title || 'Featured offer'}</h3><p className="mt-4 max-w-xl text-sm leading-7 text-white/70">{getEditableExcerpt(feature, 150)}</p></div>
            </Link>
          </div>
          <div className="lg:pt-[74px]">
            <div className="border-t-[4px] border-[var(--slot4-accent)] bg-white p-6"><div className="flex items-center justify-between"><h3 className="editable-display text-xl font-bold">Newest nearby</h3><MapPin className="h-5 w-5 text-[var(--slot4-accent)]" /></div><div className="mt-5 grid gap-4">{pool.slice(1,5).map((post) => <ListingCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} compact />)}</div></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = postPool(posts, timeSections).slice(8, 16)
  if (!pool.length) return null
  return (
    <section className="border-y border-[var(--editable-border)] bg-white">
      <div className={`${container} py-16`}>
        <div className="flex items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[var(--slot4-accent)]">Freshly posted</p><h2 className="editable-display mt-2 text-3xl font-bold">Explore the latest listings</h2></div><Link href={primaryRoute} className="text-sm font-bold text-[var(--slot4-accent)]">See all</Link></div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{pool.slice(0,8).map((post) => <ListingCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />)}</div>
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  return (
    <section className="directory-grid bg-[var(--slot4-accent)] text-white">
      <div className={`${container} grid items-center gap-8 py-14 md:grid-cols-[1fr_auto]`}><div><p className="text-xs font-bold uppercase tracking-[.22em] text-white/65">Join the local marketplace</p><h2 className="editable-display mt-3 text-3xl font-bold sm:text-4xl">Have something people should know about?</h2><p className="mt-3 max-w-2xl text-white/75">Publish a clear listing or build a profile that helps nearby customers find you.</p></div><div className="flex flex-wrap gap-3"><Link href="/create" className="bg-white px-6 py-3 text-sm font-bold text-[var(--slot4-dark-bg)]">Create a post</Link><Link href="/contact" className="border border-white/45 px-6 py-3 text-sm font-bold">Get in touch</Link></div></div>
    </section>
  )
}
