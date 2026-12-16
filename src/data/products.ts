export type Product = {
  id: string
  name: string
  slug: string
  categoryId: string
  category: string
  description: string
  image: string
  imageAlt: string
  featured?: boolean
  sample?: boolean
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Locking Compression Plate System',
    slug: 'locking-compression-plate-system',
    categoryId: 'bone-plates-screws',
    category: 'Bone Plates and Screws',
    description:
      'A locking plate system designed for stable fracture fixation with dependable handling in the operating room. Sample catalog listing—confirm specifications with our team.',
    image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Surgical instruments and fixation components on a sterile surface',
    featured: true,
    sample: true,
  },
  {
    id: 'p2',
    name: 'Cortical & Cancellous Screw Set',
    slug: 'cortical-cancellous-screw-set',
    categoryId: 'bone-plates-screws',
    category: 'Bone Plates and Screws',
    description:
      'A versatile screw selection supporting common orthopedic fixation requirements. Sample catalog listing—confirm availability and specifications with our team.',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Precision metal components used in medical applications',
    featured: true,
    sample: true,
  },
  {
    id: 'p3',
    name: 'Intramedullary Nail System',
    slug: 'intramedullary-nail-system',
    categoryId: 'nailing-systems',
    category: 'Intramedullary Nailing Systems',
    description:
      'An intramedullary nailing solution for trauma fixation workflows. Sample catalog listing—confirm specifications with our team.',
    image: 'https://images.unsplash.com/photo-1583911860205-72f8ac8ddcbe?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Stainless steel surgical instruments arranged professionally',
    featured: true,
    sample: true,
  },
  {
    id: 'p4',
    name: 'Trauma Fixation Plate Range',
    slug: 'trauma-fixation-plate-range',
    categoryId: 'trauma-implants',
    category: 'Trauma Implants',
    description:
      'Trauma plates designed to support reliable fixation across fracture management needs. Sample catalog listing—confirm specifications with our team.',
    image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Orthopedic surgical instruments displayed on a clean table',
    featured: true,
    sample: true,
  },
  {
    id: 'p5',
    name: 'Hip Replacement Implant System',
    slug: 'hip-replacement-implant-system',
    categoryId: 'joint-replacement',
    category: 'Joint Replacement Implants',
    description:
      'Joint replacement implant options for orthopedic reconstruction procedures. Sample catalog listing—confirm specifications with our team.',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Modern healthcare environment representing clinical professionalism',
    sample: true,
  },
  {
    id: 'p6',
    name: 'Spinal Fixation System',
    slug: 'spinal-fixation-system',
    categoryId: 'spinal-implants',
    category: 'Spinal Implants',
    description:
      'Spinal fixation components supporting stability-focused surgical procedures. Sample catalog listing—confirm specifications with our team.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Advanced medical equipment in a clinical facility',
    sample: true,
  },
  {
    id: 'p7',
    name: 'General Orthopedic Instrument Set',
    slug: 'general-orthopedic-instrument-set',
    categoryId: 'surgical-instruments',
    category: 'Orthopedic Surgical Instruments',
    description:
      'A curated set of orthopedic surgical instruments for common procedural requirements. Sample catalog listing—confirm contents with our team.',
    image: 'https://images.unsplash.com/photo-1583911860205-72f8ac8ddcbe?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Surgical instrument set prepared for medical use',
    featured: false,
    sample: true,
  },
  {
    id: 'p8',
    name: 'External Fixation Support',
    slug: 'external-fixation-support',
    categoryId: 'specialized-equipment',
    category: 'Specialized Surgical Equipment',
    description:
      'Specialized equipment supporting external fixation and orthopedic workflows. Sample catalog listing—confirm specifications with our team.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Clean hospital environment with professional medical infrastructure',
    sample: true,
  },
  {
    id: 'p9',
    name: 'Cannulated Screw System',
    slug: 'cannulated-screw-system',
    categoryId: 'trauma-implants',
    category: 'Trauma Implants',
    description:
      'Cannulated screws for guided fixation in trauma procedures. Sample catalog listing—confirm specifications with our team.',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Precision-engineered metal medical parts',
    sample: true,
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured).slice(0, 4)
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, limit)
}
