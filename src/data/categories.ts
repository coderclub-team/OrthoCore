export type Category = {
  id: string
  name: string
  slug: string
  description: string
  image: string
  imageAlt: string
}

export const categories: Category[] = [
  {
    id: 'orthopedic-implants',
    name: 'Orthopedic Implants',
    slug: 'orthopedic-implants',
    description: 'Precision implants designed to support dependable orthopedic fixation and reconstruction.',
    image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Orthopedic surgical instruments arranged on a sterile surface',
  },
  {
    id: 'trauma-implants',
    name: 'Trauma Implants',
    slug: 'trauma-implants',
    description: 'Trauma fixation solutions for fracture management across a range of clinical needs.',
    image: 'https://images.unsplash.com/photo-1583911860205-72f8ac8ddcbe?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Surgical tools and medical instruments prepared for a procedure',
  },
  {
    id: 'bone-plates-screws',
    name: 'Bone Plates and Screws',
    slug: 'bone-plates-screws',
    description: 'Plates and screws for stable fixation, built for consistent surgical performance.',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Precision metal medical components on a clean surface',
  },
  {
    id: 'nailing-systems',
    name: 'Intramedullary Nailing Systems',
    slug: 'nailing-systems',
    description: 'Nailing systems supporting reliable intramedullary fixation in trauma care.',
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Clean clinical environment with medical equipment',
  },
  {
    id: 'joint-replacement',
    name: 'Joint Replacement Implants',
    slug: 'joint-replacement',
    description: 'Implant options supporting joint reconstruction and replacement procedures.',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Medical professionals in a modern clinical setting',
  },
  {
    id: 'spinal-implants',
    name: 'Spinal Implants',
    slug: 'spinal-implants',
    description: 'Spinal implant solutions developed for stability and surgical confidence.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Modern medical equipment in a clinical facility',
  },
  {
    id: 'surgical-instruments',
    name: 'Orthopedic Surgical Instruments',
    slug: 'surgical-instruments',
    description: 'Surgical instruments crafted for precision handling in orthopedic procedures.',
    image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Stainless steel surgical instruments laid out neatly',
  },
  {
    id: 'specialized-equipment',
    name: 'Specialized Surgical Equipment',
    slug: 'specialized-equipment',
    description: 'Specialized equipment supporting orthopedic operating room workflows.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Hospital corridor representing professional healthcare environment',
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}
