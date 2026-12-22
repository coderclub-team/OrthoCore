export type Testimonial = {
  id: string
  name: string
  qualification: string
  institution: string
  location: string
  quote: string
  status: 'draft' | 'approved'
}

export const testimonials: Testimonial[] = [
  {
    id: 'dr-karthikeyan',
    name: 'Dr. Karthikeyan',
    qualification: 'MS Orthopaedics',
    institution: 'Swamy Vivekanandha Medical College Hospital',
    location: 'Tiruchengode',
    quote:
      'Reliable medical supplies and consistent product quality are essential in healthcare. AMMAYAPPAR SURGICARE demonstrates a commitment to dependable service and professional standards. Their focus on quality and customer support makes them a valuable healthcare supply partner.',
    status: 'draft',
  },
  {
    id: 'dr-cheraventhan',
    name: 'Dr. Cheraventhan',
    qualification: 'MS Orthopaedics',
    institution: 'Soorya Hospital',
    location: 'Tiruchengode',
    quote:
      'In healthcare, having access to dependable medical products and responsive support makes a meaningful difference. AMMAYAPPAR SURGICARE reflects a professional approach to healthcare supply, with an emphasis on quality, reliability and customer satisfaction.',
    status: 'draft',
  },
  {
    id: 'dr-vimalakannan',
    name: 'Dr. Vimalakannan',
    qualification: 'MS Orthopaedics',
    institution: 'RMK Hospital',
    location: 'Tiruvannamalai',
    quote:
      'Quality and reliability are important considerations when choosing medical supply partners. AMMAYAPPAR SURGICARE maintains a customer-focused approach and demonstrates a commitment to supporting the healthcare community through dependable service.',
    status: 'draft',
  },
  {
    id: 'dr-silambarasan',
    name: 'Dr. Silambarasan',
    qualification: 'MS Orthopaedics',
    institution: 'SSS Hospital',
    location: 'Erode',
    quote:
      'A dependable healthcare supply partner contributes to a smoother professional experience. AMMAYAPPAR SURGICARE stands out for its professional approach, attention to product quality and commitment to customer service.',
    status: 'draft',
  },
]
