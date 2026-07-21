import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, LockKeyhole } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Login', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main className="directory-grid bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto grid min-h-[calc(100vh-12rem)] max-w-[var(--editable-container)] px-4 py-12 sm:px-6 lg:grid-cols-[.92fr_1.08fr] lg:px-8 lg:py-16">
          <div className="directory-grid relative flex flex-col justify-between overflow-hidden border-b-[8px] border-[var(--slot4-accent)] bg-[var(--slot4-dark-bg)] p-8 text-white sm:p-12">
            <div><p className="text-xs font-bold uppercase tracking-[.24em] text-[var(--slot4-accent)]">{pagesContent.auth.login.badge}</p><h1 className="editable-display mt-5 max-w-xl text-4xl font-bold leading-[1.02] sm:text-5xl">{pagesContent.auth.login.title}</h1><p className="mt-5 max-w-lg leading-8 text-white/65">{pagesContent.auth.login.description}</p></div>
            <div className="mt-12 grid gap-3 border-t border-white/15 pt-7 text-sm text-white/70">
              <p className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-[var(--slot4-accent)]" /> Save and manage your submissions</p>
              <p className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-[var(--slot4-accent)]" /> Connect with the local directory</p>
            </div>
          </div>
          <div className="flex items-center border border-[var(--editable-border)] bg-white p-8 sm:p-12">
            <div className="w-full max-w-md mx-auto"><span className="flex h-12 w-12 items-center justify-center bg-[var(--slot4-accent-soft)] text-[var(--slot4-accent)]"><LockKeyhole className="h-5 w-5" /></span><p className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-[var(--slot4-accent)]">Member access</p><h2 className="editable-display mt-2 text-3xl font-bold">{pagesContent.auth.login.formTitle}</h2><EditableLocalLoginForm /><p className="mt-6 border-t border-[var(--editable-border)] pt-5 text-sm text-[var(--slot4-muted-text)]">New here? <Link href="/signup" className="inline-flex items-center gap-1 font-bold text-[var(--slot4-accent)]">{pagesContent.auth.login.createCta} <ArrowRight className="h-4 w-4" /></Link></p></div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
