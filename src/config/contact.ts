import { siteConfig } from './site'

export const whatsappGeneralMessage =
  'Hello AmmayapparSurgicare, I would like to know more about your orthopedic products.'

export function getWhatsAppLink(message: string = whatsappGeneralMessage): string {
  const text = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`
}

export function getProductEnquiryMessage(productName: string): string {
  return `Hello AmmayapparSurgicare Team, I am interested in ${productName}. Please share more information.`
}

export function getProductWhatsAppLink(productName: string): string {
  return getWhatsAppLink(getProductEnquiryMessage(productName))
}

export function getPhoneLink(): string {
  return `tel:${siteConfig.phone}`
}

export function getDirectionsLink(): string {
  const destination = encodeURIComponent(siteConfig.googleMapsDestination)
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`
}

export function getEmailLink(): string {
  return `mailto:${siteConfig.email}`
}

export const enquiryTypes = [
  'Product Enquiry',
  'Bulk Purchase',
  'Hospital Procurement',
  'General Enquiry',
  'Other',
] as const

export type EnquiryType = (typeof enquiryTypes)[number]
