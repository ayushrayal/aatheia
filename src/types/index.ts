export type ImageKey = 'i1' | 'i2' | 'i3' | 'i4' | 'i5' | 'i6' | 'i7';

export type CategoryVisualType =
  | 'image'
  | 'brow'
  | 'gallery'
  | 'swatches'
  | 'accessory'
  | 'routine'
  | 'fragrance';

export interface GuideCategory {
  id: string;
  name: string;
  visualType: CategoryVisualType;
  image?: string;
  imageAlt?: string;
  objectPosition?: string;
  gallery?: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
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
  caption: string;
  variant?: 'tall' | 'wide' | 'standard';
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

export interface QuizImageOption {
  label: string;
  imageSrc: string;
}

export interface QuizSwatchOption {
  label: string;
  colors: string[];
}

export interface QuizQuestion {
  id: number;
  shortLabel: string;
  title: string;
  hint: string;
  type: 'text' | 'img' | 'sw';
  options: string[] | QuizImageOption[] | QuizSwatchOption[];
}

export type QuizScreen = 'q' | 'done' | 'photo' | 'pay';

export interface QuizState {
  answers: Array<number | null>;
  step: number;
  screen: QuizScreen;
}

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

export interface FaqItem {
  question: string;
  answer: string;
}

/* ------------------------------------------------------------------
 * Backend integration contracts (future phase)
 * ------------------------------------------------------------------ */

export type PhotoSlot = 'front' | 'side' | 'full_length' | 'detail';

export interface QuestionnaireSubmissionPayload {
  answers: Array<{
    questionId: number;
    label: string;
    selectedIndex: number;
    selectedValue: string;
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
