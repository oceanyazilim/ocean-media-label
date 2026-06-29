// =====================================================================
//  LEGAL DOCUMENTS — drives /legal and every /legal/:slug page.
//  Professional, editable PLACEHOLDER content. Wording is intentionally
//  careful: no admissions of liability, no false guarantees. Review with
//  qualified legal counsel before publication.
// =====================================================================

export const legalDocs = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    summary: 'How Ocean Media collects, uses, and protects personal information.',
    updated: '2026-01-01',
    sections: [
      { id: 'intro', heading: 'Introduction', body: ['This Privacy Policy explains how Ocean Media ("we", "us") handles information collected through this website and our services. By using the site, you acknowledge the practices described here. This document is provided as placeholder content and should be adapted to your jurisdiction.'] },
      { id: 'data', heading: 'Information we collect', body: ['We may collect information you provide directly — such as your name, email address, and the details submitted through our application and contact forms — as well as limited technical data (for example, general analytics) needed to operate the site.'] },
      { id: 'use', heading: 'How we use information', body: ['We use submitted information to review applications, respond to inquiries, provide our services, and communicate with you. We do not sell your personal information.'] },
      { id: 'sharing', heading: 'Sharing', body: ['We may share information with service providers and platform partners only as needed to deliver music and operate our services, subject to appropriate safeguards and applicable law.'] },
      { id: 'rights', heading: 'Your rights', body: ['Depending on your location, you may have rights to access, correct, or delete your personal information. To make a request, contact us using the details on our Contact page.'] },
      { id: 'retention', heading: 'Retention', body: ['We retain information for as long as necessary to provide our services and meet legal obligations, after which it is deleted or anonymized.'] },
      { id: 'contact', heading: 'Contact', body: ['For privacy questions, please reach out through the channels listed on our Contact page.'] },
    ],
  },
  {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    summary: 'The terms that govern your use of the Ocean Media website and services.',
    updated: '2026-01-01',
    sections: [
      { id: 'acceptance', heading: 'Acceptance of terms', body: ['By accessing this website or using Ocean Media services, you agree to these Terms. If you do not agree, please do not use the site. This document is placeholder content for review by legal counsel.'] },
      { id: 'eligibility', heading: 'Eligibility', body: ['You must have the legal right and authority to enter into agreements and to grant any rights related to music you submit to us.'] },
      { id: 'submissions', heading: 'Submissions', body: ['Submitting music or information does not create an obligation for Ocean Media to provide services. We review submissions and contact applicants whose projects fit our model.'] },
      { id: 'rights', heading: 'Rights and ownership', body: ['You retain ownership of your music. Any distribution or services are governed by separate agreements that define the specific terms between you and Ocean Media.'] },
      { id: 'acceptable', heading: 'Acceptable use', body: ['You agree not to misuse the site, submit content you do not have the rights to, or attempt to disrupt the service.'] },
      { id: 'disclaimer', heading: 'Disclaimers', body: ['The website and any placeholder content are provided "as is" without warranties of any kind. We do not guarantee specific results, placements, streams, or platform approvals.'] },
      { id: 'liability', heading: 'Limitation of liability', body: ['To the maximum extent permitted by law, Ocean Media is not liable for indirect or consequential damages arising from use of the site.'] },
      { id: 'changes', heading: 'Changes', body: ['We may update these Terms from time to time. Continued use of the site constitutes acceptance of the updated Terms.'] },
    ],
  },
  {
    slug: 'copyright-policy',
    title: 'Copyright Policy',
    summary: 'How Ocean Media approaches copyright and respects the rights of creators.',
    updated: '2026-01-01',
    sections: [
      { id: 'respect', heading: 'Respect for copyright', body: ['Ocean Media respects the intellectual property rights of others and expects users and applicants to do the same. You should only submit music for which you hold or control the necessary rights.'] },
      { id: 'warranty', heading: 'Rights warranty', body: ['When you submit music, you represent that you have the rights and permissions required for distribution and related services, depending on rights and documentation you provide.'] },
      { id: 'reporting', heading: 'Reporting concerns', body: ['If you believe content associated with Ocean Media infringes your rights, please use the process described on our Infringement Claims page so we can review the matter.'] },
      { id: 'action', heading: 'Our response', body: ['Where appropriate, and subject to verification and applicable law, we may coordinate takedown, re-delivery, or other steps. This policy does not constitute an admission of liability in any matter.'] },
    ],
  },
  {
    slug: 'content-id-policy',
    title: 'Content ID Policy',
    summary: 'How Ocean Media approaches Content ID and rights protection on video platforms.',
    updated: '2026-01-01',
    sections: [
      { id: 'overview', heading: 'Overview', body: ['Where eligible, Ocean Media supports asset registration and claim management on video platforms such as YouTube Content ID, subject to platform policies and the rights and documentation provided.'] },
      { id: 'eligibility', heading: 'Eligibility', body: ['Content ID participation depends on platform requirements, the nature of the content, and clear ownership. Not all content is eligible, and decisions ultimately rest with the relevant platform.'] },
      { id: 'conflicts', heading: 'Conflict review', body: ['Where claims overlap or conflict, we review the situation carefully. We do not guarantee that any particular claim will be accepted, retained, or monetized.'] },
      { id: 'responsibility', heading: 'Your responsibility', body: ['You are responsible for ensuring you hold the rights to any assets registered, and for providing accurate documentation.'] },
    ],
  },
  {
    slug: 'infringement-claims',
    title: 'Infringement Claims',
    summary: 'How rights holders can contact Ocean Media about copyright or ownership concerns.',
    updated: '2026-01-01',
    isClaimForm: true,
    sections: [
      { id: 'intro', heading: 'Submitting a claim', body: ['If you are a rights holder with a copyright or ownership concern related to content associated with Ocean Media, you can contact us using the information below. We review claims carefully. Submitting a claim does not guarantee a specific outcome, and this page does not constitute legal advice or an admission of liability.'] },
      { id: 'include', heading: 'What to include', body: ['To help us review your claim efficiently, please provide the following information. The form below is a UI template; submissions are handled through the contact details provided.'] },
    ],
    claimFields: [
      'Claimant name',
      'Work title',
      'Relevant links / URLs',
      'Proof of ownership',
      'Contact email',
      'Description of the claim',
    ],
  },
  {
    slug: 'submission-policy',
    title: 'Submission Policy',
    summary: 'Guidelines for submitting music and information to Ocean Media.',
    updated: '2026-01-01',
    sections: [
      { id: 'purpose', heading: 'Purpose', body: ['This policy explains what to expect when you submit music or information to Ocean Media through our application form.'] },
      { id: 'review', heading: 'Review process', body: ['We review submissions to determine whether a project fits our distribution and label services model. A submission does not guarantee acceptance or any specific outcome.'] },
      { id: 'rights', heading: 'Rights and accuracy', body: ['You confirm that the information you submit is accurate and that you hold the rights necessary for any music you share with us.'] },
      { id: 'response', heading: 'Our response', body: ['Our team will contact you if your project fits Ocean Media’s model. We are unable to respond individually to every submission.'] },
    ],
  },
]

export const legalBySlug = (slug) => legalDocs.find((d) => d.slug === slug)
