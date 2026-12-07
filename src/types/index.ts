export type ImageKey = 'i1' | 'i2' | 'i3' | 'i4' | 'i5' | 'i6' | 'i7';

export type CategoryVisualType =
  | 'image'
  | 'brow'
  | 'gallery'
  | 'carousel'
  | 'palette'
  | 'swatches'
  | 'accessory'
  | 'routine'
  | 'skin'
  | 'fragrance';

export interface GuideCategory {
  id: string;
  name: string;
  visualType: CategoryVisualType;
  image?: string;
  imageAlt?: string;
  objectPosition?: string;
  /** CSS aspect-ratio override for single-image visuals, e.g. "2 / 1". */
  aspect?: string;
  gallery?: Array<{
    src: string;
    alt: string;
    caption?: string;
    /** 'contain' for product shots on white. */
    fit?: 'cover' | 'contain';
  }>;
  /** Cards for the swipeable carousel visual. */
  slides?: Array<{
    src: string;
    alt: string;
    caption?: string;
    objectPosition?: string;
    fit?: 'cover' | 'contain';
  }>;
  carouselRatio?: string;
  carouselWidth?: string;
  /** Colour combinations built only from `swatches`, shown one at a time. */
  palettes?: Array<{
    caption: string;
    bands: Array<{ color: string; weight?: number }>;
  }>;
  /** Fragrance guide states (Everyday / Evening / Signature). */
  fragranceStates?: Array<{
    id: string;
    label: string;
    category: string;
    heading: [string, string];
    whyItFits: string;
    whenToWear: string;
    impression: string;
  }>;
  fragranceNote?: string;
  swatches?: string[];
  routineRows?: Array<{
    label: string;
    value: string;
  }>;
  scentPills?: string[];
  scentHeadline?: string;
  scentNotes?: string;
  scentSubtext?: string;
  description: string;
  quote: string;
  howToUse: string;
}

export interface EditorialItem {
  id: string;
  src: string;
  alt: string;
  /** Short card title. */
  title: string;
  /** Supporting line, taken from the matching guide chapter. */
  text: string;
  objectPosition?: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  quote: string;
  imageSrc: string;
  imageAlt: string;
  rating: number;
}

export interface SamplePage {
  pageNumber: number;
  src: string;
  title: string;
  alt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}

/* Questionnaire types live in ./quiz */
export type * from './quiz';
import type { QuizAnswerValue } from './quiz';

export type PolicyKey =
  | 'About'
  | 'Contact'
  | 'Privacy'
  | 'Refunds'
  | 'Terms'
  | 'Delivery'
  | 'Cookies';

export interface PolicyDocument {
  key: PolicyKey;
  title: string;
  content: string;
}

export type FaqTopic = 'General' | 'The analysis' | 'Your guide' | 'Privacy' | 'Support';

export interface FaqItem {
  question: string;
  answer: string;
  topic: FaqTopic;
}

/* ------------------------------------------------------------------
 * Backend integration contracts (future phase)
 * ------------------------------------------------------------------ */

export type PhotoSlot = 'front' | 'side' | 'full_length' | 'detail';

export interface QuestionnaireSubmissionPayload {
  /** Answers keyed by questionnaire id (S01, AGE01, C04, …). */
  answers: Array<{
    questionId: string;
    value: QuizAnswerValue;
  }>;
  customerEmail?: string;
  draftId?: string;
}

export interface QuestionnaireSubmissionResponse {
  submissionId: string;
  status: 'draft' | 'ready_for_photos';
  createdAt: string;
}

export interface PhotoUploadSlotRequest {
  submissionId: string;
  slot: PhotoSlot;
  contentType: string;
  fileSizeBytes: number;
}

export interface PhotoUploadUrlResponse {
  uploadUrl: string;
  fileKey: string;
  expiresInSeconds: number;
}

export interface RazorpayOrderRequest {
  submissionId: string;
  currency: 'INR';
  amountPaise: 149900;
}

export interface RazorpayOrderResponse {
  orderId: string;
  razorpayOrderId: string;
  amountPaise: number;
  currency: 'INR';
  keyId: string;
}

export type OrderLifecycleStatus =
  | 'pending_payment'
  | 'awaiting_photos'
  | 'in_review'
  | 'delivered'
  | 'revision_requested';

export interface OrderStatusResponse {
  orderId: string;
  status: OrderLifecycleStatus;
  deliveryDueAt?: string;
  updatedAt: string;
}

export interface PdfDeliveryResponse {
  orderId: string;
  downloadUrl: string;
  expiresAt: string;
}
