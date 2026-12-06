import {bigCta, button, faqItems, key, page, pageHero, pt} from '../seed-helpers'
import type {AssetFn} from './types'

// This area uses no images of its own.
export const assetFiles: string[] = []

const settings = () => ({theme: 'dark', background: 'default', paddingTop: 'default'})

/** A page's search title; `page()` only sets the description. */
const withSeoTitle = (doc: ReturnType<typeof page>, title: string) => ({...doc, seo: {...doc.seo, title}})

// ---------------------------------------------------------------------------------------------
// Pricing
// ---------------------------------------------------------------------------------------------

const pricingSetup = () => ({
  _key: key(),
  _type: 'pricingSetupBlock',
  eyebrow: '01 / YOUR WORKSHOP, YOUR SETUP',
  heading: 'Start with what your team needs.',
  intro: {
    eyebrow: 'A setup that fits your working day',
    heading: 'One connected workshop.\nA quote made for you.',
    body: 'From the service desk to the tyre hotel, bring the work together with a setup shaped around your team.',
    title: 'Tailored pricing',
    description: 'Your scope and costs, confirmed in a personal quote.',
    list: [
      'Choose the workflows your workshop needs.',
      'Explore your setup in a focused demo.',
      'Review the proposed scope and pricing together.',
    ],
    button: {...button('Request a tailored quote', '/request-demo'), _key: undefined},
    note: 'Your selections will be added to the contact form. No payment details are needed to request a quote.',
  },
  configurator: {
    title: 'Tell us about your setup.',
    resetLabel: 'Reset choices',
    locations: {label: 'Workshop locations', options: ['One location', '2–5 locations', '6+ locations']},
    people: {label: 'People using Eontyre', options: ['Help me choose', '1–5 people', '6–15 people', '16+ people']},
    workflows: {
      label: 'Workflows to explore',
      items: [
        ['Bookings & work orders', 'Customers, vehicles, calendar and the garage queue.', true],
        ['Tyre hotel & wheel records', 'Seasonal sets, tread depth and storage positions.', true],
        ['Stock & suppliers', 'Products, purchasing and incoming deliveries.', false],
        ['Sales & invoicing', 'Completed jobs, invoice preparation and accounting handoffs.', false],
        ['Online booking & messages', 'Customer bookings and communication workflows.', false],
        ['Integrations & equipment', 'Accounting, suppliers, payments and workshop equipment.', false],
      ].map(([title, description, selected]) => ({
        _key: key(),
        _type: 'workflowTile',
        title,
        description,
        selected,
      })),
    },
    summary: {label: 'Your quote request', emptyText: 'No workflows selected yet'},
    contact: {
      email: {label: 'Work email', placeholder: 'you@company.com'},
      company: {label: 'Company', placeholder: 'Your company'},
    },
    submitLabel: 'Request this setup',
    successHeading: 'Thank you. Your request is on its way.',
    successBody: 'We will review your setup and get back to you with the next step toward your quote.',
    messages: {
      required: 'Please fill in this field.',
      invalidEmail: 'Please enter a valid email address.',
      error: 'Something went wrong. Please try again.',
    },
  },
  theme: 'dark',
  paddingTop: 'default',
})

const nextSteps = () => ({
  _key: key(),
  _type: 'nextStepsBlock',
  heading: 'A clear next step.',
  body: 'Start with your workshop. Confirm the details together.',
  label: 'THE NEXT STEP',
  onGlow: true,
  items: [
    ['Share your setup.', 'Tell us about your locations, team, seasonal workload and the tools you already use.'],
    ['Explore your workflows.', 'Walk through the Eontyre web app with the tasks that matter to your workshop.'],
    ['Review your quote.', 'Confirm the proposed scope, connections, setup requirements and pricing before deciding.'],
  ].map(([title, body]) => ({_key: key(), _type: 'nextStep', title, body})),
  theme: 'dark',
  paddingTop: 'default',
})

const pricingFaq = () => ({
  _key: key(),
  _type: 'faqBlock',
  heading: 'Before we talk pricing.',
  source: 'custom',
  openFirst: false,
  items: faqItems([
    [
      'How is my price determined?',
      'We start with your workshop, locations and the workflows you want to use. Your quote will confirm the proposed scope, setup requirements and pricing after we review those details together.',
    ],
    [
      'Is there a fixed package I need to choose?',
      'You can start by telling us what your team needs. The choices here are a conversation starter, not a list of fixed plans. We’ll help define the setup and confirm what is included in your quote.',
    ],
    [
      'How are integrations and setup handled?',
      'Tell us which systems, supplier accounts and equipment you use. We’ll confirm compatibility and discuss any configuration, setup work or separate charges as part of the quote. Third-party provider terms may also apply.',
    ],
    [
      'Can I see Eontyre before deciding?',
      'Yes. Request a demo shaped around your workshop so you can explore bookings, work orders, tyre hotel and other relevant workflows before discussing the next step.',
    ],
    [
      'What if we already have data in another system?',
      'Tell us which system you use and what you want to bring across. We’ll review the available data, formats and migration scope with you before confirming the proposed setup.',
    ],
  ]),
  theme: 'dark',
  background: 'default',
  paddingTop: 'default',
})

const pricingPage = () =>
  withSeoTitle(
    page(
      'pricing',
      'Pricing',
      'Explore Eontyre pricing shaped around your workshop, team and locations. Choose the workflows you need and request a tailored quote.',
      [
        pageHero({
          eyebrow: 'EONTYRE / PRICING',
          heading: 'Pricing built around your workshop.',
          body: pt(
            'Tell us how your workshop works. We’ll help define the right Eontyre setup and prepare a tailored quote for your team.',
          ),
        }),
        pricingSetup(),
        nextSteps(),
        pricingFaq(),
        bigCta({eyebrow: 'LET’S FIND YOUR FIT', heading: 'See your setup. Discuss your quote.', button: ['Request a demo', '/request-demo']}),
      ],
    ),
    'Eontyre Pricing — A quote for your workshop',
  )

// ---------------------------------------------------------------------------------------------
// Request a demo
// ---------------------------------------------------------------------------------------------

const demoForm = () => ({
  _key: key(),
  _type: 'demoFormBlock',
  eyebrow: 'YOUR WORKSHOP. YOUR NEXT SEASON.',
  heading: 'See Eontyre in your working day.',
  body: 'Explore bookings, work orders, tyre hotel and invoicing with a demo shaped around your workshop.',
  steps: ['Tell us about your workshop', 'Explore your workflows', 'Plan your next step'],
  form: {
    title: 'Request a demo',
    description: 'A few details to make our conversation useful.',
    fullName: {label: 'Full name', placeholder: 'Your name'},
    email: {label: 'Work email', placeholder: 'you@company.com'},
    company: {label: 'Company', placeholder: 'Your company'},
    website: {label: 'Workshop website', placeholder: 'https://yourstore.com'},
    details: {label: 'What would you like to explore?', placeholder: 'Tell us about your workshop, seasonal workload and the tools you use…'},
    integrationTemplate: 'Integration: {integration}',
    consent: pt([
      'I agree to the processing of my personal data to respond to my request, as described in the ',
      {text: 'Privacy Policy', href: '/legal/privacy-policy'},
      ' and ',
      {text: 'Data Processing Notice', href: '/legal/data-processing'},
      '.',
    ]),
    submitLabel: 'Send request',
    successHeading: 'Thank you. Your request is on its way.',
    successBody: 'We will get back to you shortly to plan a demo around your workshop.',
    messages: {
      required: 'Please fill in this field.',
      invalidEmail: 'Please enter a valid email address.',
      consentRequired: 'Please agree to the processing of your personal data to send your request.',
      error: 'Something went wrong. Please try again.',
    },
  },
  theme: 'dark',
  paddingTop: 'default',
})

const demoPage = () =>
  withSeoTitle(
    page(
      'request-demo',
      'Request a demo',
      'Explore Eontyre bookings, work orders, tyre hotel and invoicing in a demo shaped around your workshop.',
      [demoForm()],
    ),
    'Request an Eontyre demo — See your workshop connected',
  )

// ---------------------------------------------------------------------------------------------
// Legal pages. The text is the captured site's, paragraph for paragraph.
// ---------------------------------------------------------------------------------------------

type Row = [style: 'h2' | 'h3' | 'p', text: string]

const PRIVACY_POLICY: Row[] = [
  [
    "h2",
    "Privacy and data handling"
  ],
  [
    "p",
    "Template — replace all bracketed fields and confirm the practices described below before publishing. Last updated: [Date]."
  ],
  [
    "h3",
    "1. Who is responsible for your information"
  ],
  [
    "p",
    "This Privacy Policy explains how [Company legal name], trading as Orynthiq, handles personal data collected through this website. Registered address: [Business address]. Country: [Country]. Privacy contact: [Privacy email]."
  ],
  [
    "h3",
    "2. Information you provide"
  ],
  [
    "p",
    "When you request a demo, we collect the information you enter, including your name, work email, company, optional store URL and message. If you subscribe to the newsletter, we collect your email address and subscription preferences. Please do not include sensitive personal data in free-text fields."
  ],
  [
    "h3",
    "3. Why we use your information"
  ],
  [
    "p",
    "We use demo-request details to understand your enquiry, arrange a conversation and respond to you. Newsletter details are used for the updates you choose to receive. [Specify the lawful basis for each purpose under the laws applicable to your organisation, including any necessary legal obligations or legitimate interests.] Demo requests do not automatically subscribe you to marketing."
  ],
  [
    "h3",
    "4. Service providers and international transfers"
  ],
  [
    "p",
    "This website is built with Framer. [Identify the hosting, form-delivery, email, analytics and other service providers actually used, the data shared with each and their roles.] Access is limited to people and providers who need the information for the stated purposes. [Explain any international transfers, destination countries and applicable safeguards.]"
  ],
  [
    "h3",
    "5. Cookies, analytics and retention"
  ],
  [
    "p",
    "[Describe the cookies, local storage, analytics and embedded services actually enabled on the published website, including their purposes, duration and available choices. Remove any services that are not used.]"
  ],
  [
    "p",
    "We retain demo enquiries for [Retention period or criteria] and newsletter information for [Retention period or criteria]. [Explain deletion, backup retention and any legally required exceptions.]"
  ],
  [
    "h3",
    "6. Your choices and rights"
  ],
  [
    "p",
    "Depending on the law that applies, you may have rights to access, correct or erase information, restrict or object to processing, or receive a portable copy. Where processing relies on consent, you may withdraw it by contacting [Privacy email], without affecting the lawfulness of earlier processing. You may unsubscribe from newsletters through [Unsubscribe method]."
  ],
  [
    "p",
    "To make a privacy request, contact [Privacy email]. [Identify the relevant supervisory authority and complaint procedure, and any applicable response deadlines.]"
  ],
  [
    "h3",
    "7. Updates and contact"
  ],
  [
    "p",
    "We may update this policy when our practices change. The date above identifies the current version. For questions, contact [Company legal name] at [Privacy email] or [Business address]."
  ]
]

const DATA_PROCESSING: Row[] = [
  [
    "h2",
    "Privacy and data handling"
  ],
  [
    "p",
    "Template — replace all bracketed fields and confirm the practices described below before publishing. Last updated: [Date]."
  ],
  [
    "h3",
    "1. Scope of this notice"
  ],
  [
    "p",
    "This notice describes the processing of personal data submitted through the Orynthiq demo-request form. The controller is [Company legal name], [Business address], [Country]. Contact: [Privacy email]. It supplements the Privacy Policy and is not a business-to-business data processing agreement."
  ],
  [
    "h3",
    "2. Data and purpose"
  ],
  [
    "p",
    "The form collects your name, work email, company, optional store URL and any information you include in your message. We use these details to review your enquiry, contact you about it, arrange a demo and keep a record of the conversation. Please do not send sensitive personal data or information about other people unless necessary and authorised."
  ],
  [
    "h3",
    "3. Your consent"
  ],
  [
    "p",
    "By selecting the consent checkbox and submitting the form, you agree to the processing of the information you provide for responding to your request. The checkbox is not selected by default. This consent does not cover newsletters, advertising or unrelated marketing. [Confirm that consent is the appropriate lawful basis for this purpose in your jurisdiction; describe any separate legal basis where applicable.]"
  ],
  [
    "h3",
    "4. How information is handled"
  ],
  [
    "p",
    "Processing may include collecting, storing, reviewing, using and deleting your information. Access is restricted to [Authorised teams or roles]. [List the form-delivery, hosting, email and other processors that receive the data, and explain any international transfer safeguards.] We retain the information for [Retention period or criteria], then [Deletion or anonymisation process]."
  ],
  [
    "h3",
    "5. Withdrawing consent and exercising rights"
  ],
  [
    "p",
    "You may withdraw consent by contacting [Privacy email] with sufficient information to identify your request. Withdrawal does not affect processing that was lawful before it. If we no longer have a basis to process your contact details, we may be unable to continue the requested conversation. [Explain any required retention and applicable privacy rights, complaint routes and response deadlines.]"
  ],
  [
    "h3",
    "6. Questions"
  ],
  [
    "p",
    "For questions about this notice or the use of your data, contact [Company legal name] at [Privacy email]. The Privacy Policy contains further information about website data, service providers and your choices."
  ]
]

/** Portable Text with real headings: "h2" and "h3" rows become heading blocks, "p" rows paragraphs. */
const legalBody = (rows: Row[]) =>
  rows.map(([style, text]) => ({
    _type: 'block',
    _key: key(),
    style: style === 'p' ? 'normal' : style,
    markDefs: [],
    children: [{_type: 'span', _key: key(), text, marks: []}],
  }))

const legalDocument = (heading: string, rows: Row[]) => ({
  _key: key(),
  _type: 'legalDocumentBlock',
  eyebrow: 'LEGAL / INFORMATION',
  heading,
  body: legalBody(rows),
  ...settings(),
})

const legalPage = (slug: string, title: string, description: string, seoTitle: string, rows: Row[]) =>
  withSeoTitle(page(slug, title, description, [legalDocument(title, rows)]), seoTitle)

export function build(asset: AssetFn): object[] {
  void asset
  return [
    pricingPage(),
    demoPage(),
    legalPage(
      'legal/privacy-policy',
      'Privacy Policy',
      'Read the Orynthiq privacy policy template covering website data, demo enquiries, newsletters, service providers and privacy choices.',
      'Privacy Policy — Eontyre',
      PRIVACY_POLICY,
    ),
    legalPage(
      'legal/data-processing',
      'Data Processing Notice',
      'Read the Orynthiq data processing notice template for demo requests, including consent, retention, service providers and withdrawal.',
      'Data Processing Notice — Eontyre',
      DATA_PROCESSING,
    ),
  ]
}
