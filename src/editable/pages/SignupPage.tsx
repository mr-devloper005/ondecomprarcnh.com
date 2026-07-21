import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, UserPlus } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/signup', title: 'Sign up', description: pagesContent.auth.signup.metadataDescription })
}

export default function SignupPage() {
  return (
    <EditableSiteShell>
      <main className="directory-grid bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto grid min-h-[calc(100vh-12rem)] max-w-[var(--editable-container)] px-4 py-12 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-16">
          <div className="order-2 flex items-center border border-[var(--editable-border)] bg-white p-8 sm:p-12 lg:order-1">
            <div className="mx-auto w-full max-w-md"><span className="flex h-12 w-12 items-center justify-center bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)]"><UserPlus className="h-5 w-5" /></span><p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-[var(--slot4-accent)]">Create an account</p><h1 className="editable-display mt-2 text-3xl font-bold">{pagesContent.auth.signup.formTitle}</h1><EditableLocalSignupForm /><p className="mt-6 border-t border-[var(--editable-border)] pt-5 text-sm text-[var(--slot4-muted-text)]">Already have an account? <Link href="/login" className="inline-flex items-center gap-1 font-bold text-[var(--slot4-accent)]">{pagesContent.auth.signup.loginCta} <ArrowRight className="h-4 w-4" /></Link></p></div>
          </div>
          <div className="directory-grid order-1 flex flex-col justify-between border-b-[8px] border-[var(--slot4-accent)] bg-[var(--slot4-dark-bg)] p-8 text-white sm:p-12 lg:order-2">
            <div><p className="text-xs font-bold uppercase tracking-[.24em] text-[var(--slot4-accent)]">{pagesContent.auth.signup.badge}</p><h2 className="editable-display mt-5 max-w-xl text-4xl font-bold leading-[1.02] sm:text-5xl">{pagesContent.auth.signup.title}</h2><p className="mt-5 max-w-lg leading-8 text-white/65">{pagesContent.auth.signup.description}</p></div>
            <div className="mt-12 grid gap-3 border-t border-white/15 pt-7 text-sm text-white/70"><p className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-[var(--slot4-accent)]" /> A clear place for your local offers</p><p className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-[var(--slot4-accent)]" /> Simple publishing and discovery</p></div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
