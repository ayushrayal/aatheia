import type {
  OrderStatusResponse,
  PdfDeliveryResponse,
  PhotoUploadSlotRequest,
  PhotoUploadUrlResponse,
  QuestionnaireSubmissionPayload,
  QuestionnaireSubmissionResponse,
  RazorpayOrderRequest,
  RazorpayOrderResponse,
} from '../types';

/**
 * Clean backend integration layer for future server phases.
 * All secrets, payment verification, and signed photo/PDF URLs
 * must live on the backend. Currently configured as unimplemented
 * integration points for the local preview milestone.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export class BackendNotConnectedError extends Error {
  constructor(feature: string) {
    super(`${feature} is not connected in this local preview.`);
    this.name = 'BackendNotConnectedError';
  }
}

export const isBackendConfigured = Boolean(API_BASE_URL);

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) {
    throw new BackendNotConnectedError(`Backend endpoint ${path}`);
  }
  const res = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });
  if (!res.ok) {
    throw new Error(`API request failed (${res.status}): ${res.statusText}`);
  }
  return (await res.json()) as T;
}

/** 1. Customer questionnaire submission */
export async function submitQuestionnaire(
  payload: QuestionnaireSubmissionPayload
): Promise<QuestionnaireSubmissionResponse> {
  return requestJson<QuestionnaireSubmissionResponse>('/api/v1/questionnaires', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/** 2. Request a pre-signed URL for secure photo upload */
export async function requestPhotoUploadUrl(
  payload: PhotoUploadSlotRequest
): Promise<PhotoUploadUrlResponse> {
  return requestJson<PhotoUploadUrlResponse>('/api/v1/photos/upload-url', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/** 3. Create Razorpay checkout order (payment verification happens server-side) */
export async function createRazorpayOrder(
  payload: RazorpayOrderRequest
): Promise<RazorpayOrderResponse> {
  return requestJson<RazorpayOrderResponse>('/api/v1/checkout/razorpay/order', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/** 4. Poll or inspect order status */
export async function getOrderStatus(orderId: string): Promise<OrderStatusResponse> {
  return requestJson<OrderStatusResponse>(`/api/v1/orders/${encodeURIComponent(orderId)}`);
}

/** 5. Retrieve time-limited personalised PDF delivery URL */
export async function getPersonalisedPdfUrl(orderId: string): Promise<PdfDeliveryResponse> {
  return requestJson<PdfDeliveryResponse>(
    `/api/v1/orders/${encodeURIComponent(orderId)}/pdf`
  );
}
