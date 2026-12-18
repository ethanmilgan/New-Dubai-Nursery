import {getPageContent, getSettings} from '@/app/lib/cms';
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/app/components/PageHero";
import SectionHeading from "@/app/components/SectionHeading";
import { ArrowIcon } from "@/app/components/SiteHeader";

export const metadata = {
  title: "Admissions",
  description: "New Dubai Nursery admissions, age range, application steps, required documents and downloadable forms."
};

export default async function AdmissionsPage() {
 const {t, photo} = await getPageContent('admissions');
 const {contact, forms} = await getSettings();
const childDocuments = [t('text-1', "Passport and Valid Visa Copies"), t('text-2', "Emirates ID Copy"), t('text-3', "Birth Certificate Copy"), t('text-4', "Recent Passport-size Photographs"), t('text-5', "Immunisation Record Copy")];
const parentDocuments = [t('text-6', "Parent Passport and Visa Copies"), t('text-7', "Parent Emirates ID Copies"), t('text-8', "Recent Passport-size Photographs"), t('text-9', "Authorised Pick-up Person ID and Photograph")];

  return (
    <main id="main-content">
      <PageHero eyebrow={t('text-10', "Admissions")} title={<>{t('text-11', "Their Next Chapter")}<br />{t('text-12', "Starts with ")}<em className="font-normal text-[var(--sun)]">{t('text-13', "Hello")}</em></>} copy={t('text-14', "We welcome enrolment enquiries throughout the year for children ages 2 to 6. Our team will help you understand placement, availability and the settling-in journey.")} image={photo('photo-1').src} alt={photo('photo-1').alt} imagePosition={photo('photo-1').style.objectPosition} />

      <section className="border-b border-[var(--line)] bg-white px-5 py-8 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1200px] gap-5 sm:grid-cols-3">
          <Fact icon="✦" title={t('text-15', "Ages 2–6")} copy={t('text-16', "Early Years Placements")} />
          <Fact icon="↻" title={t('text-17', "Year-Round")} copy={t('text-18', "Enrolment Enquiries")} />
          <Fact icon="◒" title={t('text-19', "Extended Care")} copy={t('text-20', "Available until 6:00 p.m.")} />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading align="center" eyebrow={t('text-22', "How to join")} title={<>{t('text-23', "A Simple, Supportive")}<br /><em className="font-normal text-[var(--coral)]">{t('text-24', "Admissions Journey")}</em></>} copy={t('text-25', "We want families to feel informed and comfortable from the first conversation.")} />
          <div className="relative mt-16 grid gap-8 md:grid-cols-3">
            <div className="absolute left-[15%] right-[15%] top-8 hidden border-t border-dashed border-[var(--coral)]/40 md:block" aria-hidden="true" />
            <Step number="1" title={t('text-26', "Tell Us About Your Child")} copy={t('text-27', "Message, call or complete our visit form with your child’s age and preferred start.")} />
            <Step number="2" title={t('text-28', "Meet Our Team")} copy={`Visit us at ${contact.addressShort} for a relaxed conversation and early childhood centre tour.`} />
            <Step number="3" title={t('text-29', "Complete Enrolment")} copy={t('text-30', "Submit the relevant forms and documents, then prepare a personal settling-in plan.")} />
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3"><Link href="/contact#visit" className="button button-coral">{t('text-31', "Request a Visit ")}<ArrowIcon /></Link><a href={contact.whatsappHref} className="button button-outline" target="_blank" rel="noreferrer">{t('text-32', "Ask on WhatsApp")}</a></div>
        </div>
      </section>

      <section className="bg-[var(--cream)] px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-24">
          <div>
            <SectionHeading eyebrow={t('text-33', "Before you apply")} title={<>{t('text-34', "Documents to")}<br /><em className="font-normal text-[var(--coral)]">{t('text-35', "Prepare")}</em></>} copy={t('text-36', "The early childhood centre team will confirm the current number of copies and any additional requirements before submission.")} />
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[34px_100px_34px_34px]">
              <Image src={photo('photo-2').src} alt={photo('photo-2').alt} style={photo('photo-2').style} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <DocumentCard title={t('text-37', "For Your Child")} items={childDocuments} color="bg-[var(--mint)]" />
            <DocumentCard title={t('text-38', "For Parents")} items={parentDocuments} color="bg-[#f7df92]" />
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1050px]">
          <SectionHeading align="center" eyebrow={t('text-39', "Download centre")} title={<>{t('text-40', "Admission Forms")}<br /><em className="font-normal text-[var(--coral)]">{t('text-41', "Ready When You Are")}</em></>} copy={t('text-42', "Download the early childhood centre’s official forms. Please check with admissions that you are using the latest version before submitting.")} />
          <div className="mt-12 overflow-hidden rounded-[28px] border border-[var(--line)] bg-white">
            {forms.map((form, index) => (
              <a key={form.url} href={form.url} target="_blank" rel="noreferrer" className="group flex min-h-20 items-center justify-between gap-5 border-b border-[var(--line)] px-5 py-4 last:border-0 hover:bg-[var(--cream)] sm:px-7">
                <span className="flex items-center gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--mint)] text-xs font-black text-[var(--palm)]">0{index + 1}</span><span className="font-bold text-[var(--palm)]">{form.name}</span></span>
                <span className="text-xs font-black uppercase tracking-[.12em] text-[var(--coral)]">{t('text-43', "PDF ↗")}</span>
              </a>
            ))}
          </div>
          <div className="mt-10 rounded-[28px] bg-[var(--cream)] p-7 sm:p-9">
            <h3 className="font-display text-3xl text-[var(--palm)]">Policies &amp; Procedures</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">Read our parent handbook for information about fees, attendance, health, safeguarding and daily routines.</p>
            <Link href="/policies" className="button button-outline mt-6">View Policies &amp; Procedures <ArrowIcon /></Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--palm)] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div><p className="eyebrow text-[var(--sun)]">{t('text-44', "Need help?")}</p><h2 className="font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-none tracking-[-.04em]">{t('text-45', "Every Family’s Timeline Is Different")}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">{t('text-46', "Talk with admissions about availability, current timings, transport and how we can support your child’s transition.")}</p></div>
          <a href={contact.phoneHref} className="button button-sun lg:min-w-48">{t('text-47', "Call admissions ")}<ArrowIcon /></a>
        </div>
      </section>
    </main>
  );
}

function Fact({ icon, title, copy }) {
  return <div className="flex items-center justify-center gap-4 border-[var(--line)] py-2 sm:border-r sm:last:border-0"><span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--cream)] text-[var(--coral)]">{icon}</span><p><strong className="block font-display text-xl text-[var(--palm)]">{title}</strong><span className="text-xs text-[var(--ink-muted)]">{copy}</span></p></div>;
}

function Step({ number, title, copy }) {
  return <article className="relative text-center"><span className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--coral)] text-sm font-black text-white ring-8 ring-[var(--paper)]">{number}</span><h3 className="mt-7 font-display text-2xl text-[var(--palm)]">{title}</h3><p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[var(--ink-muted)]">{copy}</p></article>;
}

function DocumentCard({ title, items, color }) {
  return <article className={`${color} rounded-[32px] p-7 sm:p-9`}><span className="text-3xl text-[var(--coral)]" aria-hidden="true">✦</span><h3 className="mt-8 font-display text-3xl text-[var(--palm)]">{title}</h3><ul className="mt-6 space-y-4 text-sm text-[var(--ink-muted)]">{items.map((item) => <li key={item} className="flex gap-3"><span className="text-[var(--coral)]">✓</span><span>{item}</span></li>)}</ul></article>;
}
