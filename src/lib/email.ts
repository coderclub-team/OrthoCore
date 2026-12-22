import emailjs from '@emailjs/browser'

export type EnquiryPayload = {
  name: string
  organization: string
  phone: string
  email: string
  enquiryType: string
  subject: string
  message: string
}

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined

export function isEmailConfigured(): boolean {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)
}

export async function sendEnquiry(payload: EnquiryPayload): Promise<void> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error('Email service is not configured. Please contact us directly by phone or WhatsApp.')
  }

  const templateParams = {
    from_name: payload.name,
    organization: payload.organization,
    phone: payload.phone,
    email: payload.email,
    reply_to: payload.email,
    enquiry_type: payload.enquiryType,
    subject: payload.subject,
    message: payload.message,
  }

  await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, { publicKey: PUBLIC_KEY })
}
