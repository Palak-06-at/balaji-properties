import { Link } from 'react-router-dom'
<<<<<<< HEAD
import { site } from '@/lib/site'
=======
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d

type LegalProps = {
  title: string
  updated: string
  sections: Array<{ heading: string; body: string[] }>
}

export function LegalPage({ title, updated, sections }: LegalProps) {
  return (
    <div className="bg-ivory">
      <div className="shell max-w-3xl py-14 lg:py-20">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-sage-dark">
            Home
          </Link>
          <span className="mx-2 text-sand">/</span>
          <span className="text-graphite">{title}</span>
        </nav>
        <h1 className="mt-5 text-[2.2rem] leading-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">Last updated {updated}</p>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl text-ink">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <p className="mt-12 border-l-2 border-sand pl-4 text-xs leading-relaxed text-muted">
          This page is a starting draft written for a small property consultancy. The business should have it
          checked before the site goes live, and the placeholders in brackets filled in.
        </p>
      </div>
    </div>
  )
}

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="30 December 2026"
      sections={[
        {
          heading: 'What we collect',
          body: [
            'When you send an enquiry, we collect your name, mobile number, WhatsApp number if you give it, what you are looking for, the locality and budget you choose, and any note you add.',
            'We do not ask for documents, identity numbers or payment details through this website.',
          ],
        },
        {
          heading: 'Why we collect it',
          body: [
            'Only to answer your property enquiry and to contact you about properties that match it, by phone, WhatsApp or email.',
            'We do not sell your details, and we do not add you to a marketing list you did not ask for.',
          ],
        },
        {
          heading: 'Who can see it',
          body: [
            'The enquiry reaches the Balaji Properties team and the person handling your requirement. If the enquiry is stored in a third-party form or spreadsheet service, that service processes it on our behalf.',
          ],
        },
        {
          heading: 'How long we keep it',
          body: [
            'Enquiries are kept while the requirement is active and for a reasonable period afterwards so a follow-up is possible. Ask us to delete your enquiry and we will remove it.',
          ],
        },
        {
          heading: 'Your choices',
          body: [
<<<<<<< HEAD
            `You can ask what we hold about you, ask for it to be corrected, or ask for it to be deleted. Contact ${site.phone.display} or [email address].`,
=======
            'You can ask what we hold about you, ask for it to be corrected, or ask for it to be deleted. Contact [phone number] or [email address].',
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
          ],
        },
        {
          heading: 'Cookies',
          body: [
            'This site does not set advertising cookies. If analytics are added later, this page will say which ones and why.',
          ],
        },
      ]}
    />
  )
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="30 December 2026"
      sections={[
        {
          heading: 'What this site is',
          body: [
            'This website describes the property consultancy services of Balaji Properties, Ghaziabad, and lets you send an enquiry.',
            'Property cards marked “Sample” are layout examples. They are not offers, not live inventory, and not a statement that a property is available.',
          ],
        },
        {
          heading: 'Prices and availability',
          body: [
            'Rent, sale price, deposit, maintenance and availability are set by the owner and can change without notice. Nothing on this site is a quotation. Confirm every figure with us before you commit to anything.',
          ],
        },
        {
          heading: 'Enquiries',
          body: [
            'Sending an enquiry does not create a contract, a booking or a hold on a property. It starts a conversation.',
          ],
        },
        {
          heading: 'Site content',
          body: [
            'Photographs on sample listings are illustrative. Real listing photographs, once added, belong to the owner or to Balaji Properties and may not be reused without permission.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'We take care to keep the site accurate, but it is provided as it is. Balaji Properties is not liable for decisions taken on the basis of sample content on this site.',
          ],
        },
        {
          heading: 'Governing law',
          body: ['These terms are governed by the laws of India, with jurisdiction in Ghaziabad, Uttar Pradesh.'],
        },
      ]}
    />
  )
}
