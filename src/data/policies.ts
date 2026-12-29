import type { PolicyDocument, PolicyKey } from '../types';

export const POLICY_DOCUMENTS: Record<PolicyKey, PolicyDocument> = {
  About: {
    key: 'About',
    title: 'About',
    content: `Aatheia / Personal Style Lab is a personalised style-guide service operated by Siddhant Aurora from Mumbai, Maharashtra, India. The service creates a one-time digital PDF using your questionnaire answers and submitted photos. The guide is designed to help you make practical decisions about hair, grooming, clothing, colours, accessories, skin and fragrance.`,
  },
  Contact: {
    key: 'Contact',
    title: 'Contact',
    content: `Contact and support

Email: support@aatheia.com

Use this address for service questions, delivery help, revisions, refunds or privacy requests. Include your order reference or the email used for your order, if relevant. A support specialist will reply within 24 hours. Complex issues may take longer to resolve.

Do not include passwords, card details or unnecessary personal photos in your message.`,
  },
  Privacy: {
    key: 'Privacy',
    title: 'Privacy',
    content: `Updated 26 October 2026

Who is responsible
Siddhant Aurora operates Aatheia / Personal Style Lab from Mumbai, Maharashtra, India. Contact support@aatheia.com about your information, corrections or deletion requests.

Information the website uses
The questionnaire can save your answers and progress in your browser’s local storage. Answers may also be synchronized to a server-side draft. Information you enter can include your styling preferences, age, lifestyle, measurements and email address. Website infrastructure may process technical request information to serve and protect the site.

Why information is used
Photos and questionnaire answers are intended to prepare, deliver and support a personalized styling report. Contact details are used for order-related communication and support. We do not sell your personal data or use your photos and answers for unrelated advertising. Information you choose to send in a support email is used to respond to that request.

AI and service providers
The report uses AI-assisted processing. Current infrastructure includes AWS hosting and storage; support messages sent to the published Gmail address are processed through that email service. AI-provider processing, retention and model-training practices depend on the applicable provider terms. Contact us for information about the providers handling your report; this notice does not promise that every provider prohibits training or immediately deletes inputs.

Storage and retention
Browser-saved progress remains until it is cleared or replaced; you can remove it through your browser’s site-data settings. Clearing browser storage does not delete a server-side draft or an email already sent to support. Contact us to request deletion of those records. We will explain which records can be deleted and any records that need to be retained for legal obligations or an unresolved dispute.

Your requests
Email support@aatheia.com to request access, correction or deletion, or to raise a concern about use of your data. Use the address associated with your submission and describe your request without attaching unnecessary sensitive information. We may ask for reasonable verification to avoid disclosing or deleting someone else’s information. We will explain any records that must be retained for legal obligations or an unresolved dispute. A support specialist will reply within 24 hours; this is a response commitment, not a promise that every deletion or investigation will finish within that time.

Security and additional uses
No website or storage system is perfectly secure. Do not share login credentials or include financial or medical details that the questionnaire does not require. Completing the questionnaire does not subscribe you to marketing. New uses outside preparing and supporting the report require appropriate notice and consent; this notice does not authorize unrelated reuse.

Adults and updates
The service is intended for adults aged 18 or over. If a child’s information has been submitted, contact us so we can address it. We will update this notice when the service or its data practices change. The updated date appears at the top of the page.`,
  },
  Refunds: {
    key: 'Refunds',
    title: 'Refunds, cancellation & revisions',
    content: `Updated 22 December 2026

Cancellation and refunds
For a paid order, you may request cancellation before submitting your required questionnaire and photos and before work begins. This cancellation timing does not limit your ability to request a refund. Duplicate charges, failed orders for which payment was taken, and orders we cannot fulfill are eligible for a full refund. If we miss the promised delivery period, you may choose to keep waiting or request cancellation and a full refund. Contact support@aatheia.com to request a refund. Include your order reference if available; no reason is required.

When work has begun
A report is personalized to your original inputs. Refunds are granted on request without questions or conditions. This does not limit remedies for a report that is materially deficient, not as described or otherwise subject to applicable consumer rights. If you would prefer a correction, tell us so we can review and discuss it. A correction or revision is not required to obtain a refund. Your statutory rights are not replaced by the free revision.

One free revision
Each report includes one free revision based on your original questionnaire and photos. Tell us which recommendations you would like reconsidered and why they do not fit your preferences. It is not an unlimited revision service or a separate report for another person. We will confirm the scope and timing of your request.

How to request help
Email support@aatheia.com. If available, include your order reference or the email used for the order to help us identify the payment. For other support requests, a short description helps; no reason is required for a refund. A support specialist will reply within 24 hours. Refund processing times depend on the payment provider; we will communicate the next steps. Do not send card numbers or bank passwords. There are no cancellation fees. Nothing on this page restricts non-excludable consumer rights.`,
  },
  Terms: {
    key: 'Terms',
    title: 'Terms',
    content: `Updated 26 October 2026

About these terms
Aatheia, presented on this website as Personal Style Lab, is operated by Siddhant Aurora as an individual based in Mumbai, Maharashtra, India. These terms cover your use of aatheia.com. Questions can be sent to support@aatheia.com.

The report
The service is a one-time personalized digital PDF prepared with AI assistance from your answers and photos. It covers relevant styling and grooming choices, including hair, brows, clothes, colours, footwear, frames and accessories. It is not a subscription and includes no physical goods. Review the final amount and any applicable taxes before authorizing payment.

Styling guidance
Recommendations are informational and subjective. They are not medical advice, diagnosis or treatment. For a health concern, consult a qualified professional. Generated illustrations are examples of styling ideas, not customer results or guaranteed changes in appearance, confidence, relationships or career outcomes.

Your use of the site
The service is intended for adults aged 18 or over. Provide accurate information and only photos of yourself. Do not upload unlawful material, another person’s photos or information that is unnecessary for styling guidance. Do not attempt to access another person’s data or interfere with website security.

Delivery and revision
Delivery is within 48 hours after successful payment and submission of all required, usable answers and photos. One free revision is included. Read the Digital Delivery and Refunds & Revisions sections for the scope of these commitments. No recurring charge is authorized by browsing or completing the questionnaire.

Your content and report
Your photos and answers remain yours. They are used to provide and support the service, as explained in the Privacy section. A purchased report is for your personal use and may be shown to your barber, stylist or other relevant professional. Do not resell the report or present our website or report templates as your own product. Any third-party products mentioned remain subject to their seller’s terms.

Rights and changes
Nothing here excludes consumer rights or other rights that cannot lawfully be excluded. These terms do not guarantee any particular styling outcome. We may update the website and these terms, with the updated date shown on this page. Changes to future purchase terms will be presented before purchase. Contact support@aatheia.com with a concern.`,
  },
  Delivery: {
    key: 'Delivery',
    title: 'Digital delivery',
    content: `Updated 26 October 2026

A digital product
Aatheia / Personal Style Lab provides a personalized PDF styling guide. There are no physical goods, couriers or shipping charges.

When delivery is due
Your guide will arrive within 48 hours after both successful payment and submission of all required, usable questionnaire answers and photos. Payment alone does not start the delivery period. If information is missing or a photo does not show the requested view clearly, we will explain what is needed.

Receiving your guide
Delivery is to the email address supplied for your order. Check that address carefully and check your spam folder if a report is missing. A second delivery address must be confirmed and its ownership verified before sharing a personal report.

Delays and corrections
If a paid report misses the delivery commitment, contact support@aatheia.com. You may choose to keep waiting or cancel for a full refund. One free report revision is included; its scope is described in the Refunds & Revisions section. We will confirm the timing of your revision.`,
  },
  Cookies: {
    key: 'Cookies',
    title: 'Cookies & browser storage',
    content: `Updated 26 October 2026

Current website storage
The questionnaire uses browser local storage in normal mode to remember answers and progress between visits. This is similar to a cookie for remembering information, but it is stored through your browser’s local-storage facility. Explicit demo mode keeps questionnaire state in memory instead. The API client supports session credentials when communicating with the backend.

Your controls
You can clear local progress by clearing site data for aatheia.com in your browser. This may remove answers needed to resume the questionnaire. It does not delete information already synchronized to the server or sent by email; use the privacy contact for those requests.

Payments and optional tracking
The current website does not include advertising pixels, optional analytics or session-recording tools. If these tools are introduced, this notice will be updated and any required consent requested. Payment services may use their own cookies and related technologies; their notices apply when you use those services.

Questions
Read the Privacy section for more about questionnaire data, or email support@aatheia.com.`,
  },
};

export const FOOTER_POLICY_LINKS: Array<{ key: PolicyKey; label: string }> = [
  { key: 'About', label: 'About' },
  { key: 'Contact', label: 'Contact' },
  { key: 'Privacy', label: 'Privacy' },
  { key: 'Refunds', label: 'Refunds & revisions' },
  { key: 'Terms', label: 'Terms' },
  { key: 'Delivery', label: 'Digital delivery' },
  { key: 'Cookies', label: 'Cookies & storage' },
];
