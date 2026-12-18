import {getSettings} from '@/app/lib/cms';
import {ArrowIcon} from '@/app/components/SiteHeader';

export const metadata = {
  title: 'Policies & Procedures',
  description: 'Read the New Dubai Nursery parent handbook, including policies on fees, attendance, health, safeguarding and daily routines.',
};

export default async function PoliciesPage() {
  const {policies, contact} = await getSettings();
  return (
    <main id="main-content">
      <section className="bg-[var(--palm)] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-14">
        <div className="mx-auto max-w-[1100px]">
          <p className="eyebrow text-[var(--sun)]">Information for families</p>
          <h1 className="font-display text-[clamp(3rem,7vw,6rem)] leading-none tracking-[-.045em]">Policies &amp; Procedures</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">Our parent handbook brings together the information you need to understand daily life at New Dubai Nursery.</p>
        </div>
      </section>
      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1100px]">
          <article className="rounded-[32px] border border-[var(--line)] bg-white p-7 sm:p-12">
            <p className="eyebrow text-[var(--coral)]">Academic year {policies.academicYear}</p>
            <h2 className="font-display text-4xl text-[var(--palm)] sm:text-5xl">Parent Handbook</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--ink-muted)]">Find guidance on communication, fees and payments, attendance, drop-off and pick-up, medical procedures, nutrition, behaviour and safeguarding.</p>
            <a href={policies.url} target="_blank" rel="noreferrer" className="button button-coral mt-8" aria-label={`View Policies & Procedures ${policies.academicYear} (PDF, opens in a new tab)`}>View Policies &amp; Procedures {policies.academicYear} (PDF) <ArrowIcon /></a>
            <p className="mt-4 text-sm text-[var(--ink-muted)]">Opens the PDF in a new tab. You can download a copy from your PDF viewer.</p>
          </article>
          <p className="mt-8 text-sm leading-7 text-[var(--ink-muted)]">Questions about the handbook? <a href={contact.emailHref} className="font-bold text-[var(--palm)] underline underline-offset-4">Contact our team</a> for help.</p>
        </div>
      </section>
    </main>
  );
}
