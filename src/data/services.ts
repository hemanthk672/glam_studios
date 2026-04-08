export type Service = {
  name: string
  price: string
  duration: string
  popular?: boolean
}

export type ServiceCategory = {
  id: string
  label: string
  services: Service[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'women',
    label: 'Women',
    services: [
      { name: 'Haircut & Styling', price: '₹399', duration: '45 min', popular: true },
      { name: 'Hair Color (Global)', price: '₹1,499', duration: '120 min' },
      { name: 'Highlights / Balayage', price: '₹2,499', duration: '150 min', popular: true },
      { name: 'Keratin Treatment', price: '₹3,999', duration: '180 min' },
      { name: 'Smoothening', price: '₹4,499', duration: '180 min' },
      { name: 'Facial (Basic)', price: '₹699', duration: '60 min' },
      { name: 'Facial (Advance)', price: '₹1,299', duration: '75 min', popular: true },
      { name: 'De-tan Treatment', price: '₹799', duration: '60 min' },
      { name: 'Waxing (Full Body)', price: '₹999', duration: '90 min' },
      { name: 'Bridal Package', price: '₹12,999', duration: '360 min', popular: true },
      { name: 'Manicure', price: '₹499', duration: '45 min' },
      { name: 'Pedicure', price: '₹599', duration: '45 min' },
    ],
  },
  {
    id: 'men',
    label: 'Men',
    services: [
      { name: 'Haircut', price: '₹199', duration: '30 min', popular: true },
      { name: 'Beard Trim & Styling', price: '₹149', duration: '20 min' },
      { name: 'Hair Color', price: '₹999', duration: '90 min' },
      { name: 'Hair Treatment', price: '₹799', duration: '60 min' },
      { name: 'Clean Shave', price: '₹149', duration: '20 min', popular: true },
      { name: 'Facial (Men)', price: '₹799', duration: '60 min' },
      { name: 'De-tan (Men)', price: '₹699', duration: '45 min' },
      { name: 'Head Massage', price: '₹299', duration: '30 min', popular: true },
      { name: 'D-Tan Full Body', price: '₹1,499', duration: '90 min' },
      { name: 'Grooming Package', price: '₹1,999', duration: '120 min', popular: true },
      { name: 'Manicure (Men)', price: '₹399', duration: '30 min' },
      { name: 'Pedicure (Men)', price: '₹499', duration: '30 min' },
    ],
  },
  {
    id: 'specialty',
    label: 'Specialty',
    services: [
      { name: 'Bridal Makeup', price: '₹8,999', duration: '240 min', popular: true },
      { name: 'Party Makeup', price: '₹2,499', duration: '90 min' },
      { name: 'Nail Art (Basic)', price: '₹799', duration: '60 min' },
      { name: 'Nail Art (Advance)', price: '₹1,499', duration: '90 min', popular: true },
      { name: 'Gel Nails', price: '₹1,299', duration: '75 min' },
      { name: 'Lash Extension', price: '₹2,499', duration: '120 min', popular: true },
      { name: 'Eyebrow Threading', price: '₹99', duration: '15 min' },
      { name: 'Eyebrow Tinting', price: '₹299', duration: '20 min' },
      { name: 'Skin Brightening', price: '₹1,799', duration: '90 min' },
      { name: 'Anti-Ageing Facial', price: '₹2,499', duration: '90 min', popular: true },
      { name: 'Scalp Treatment', price: '₹1,499', duration: '60 min' },
      { name: 'Hair Spa', price: '₹999', duration: '60 min' },
    ],
  },
]

export const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM',
]
