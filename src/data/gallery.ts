export type GalleryImage = {
  src: string
  alt: string
  category: 'interior' | 'awards' | 'exterior'
}

export const galleryImages: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Glam Studios main styling area with LED backlit mirrors',
    category: 'interior',
  },
  {
    src: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Premium styling chairs with panoramic mirrors',
    category: 'interior',
  },
  {
    src: 'https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Luxurious reception area',
    category: 'interior',
  },
  {
    src: 'https://images.pexels.com/photos/3766111/pexels-photo-3766111.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Women\'s styling section',
    category: 'interior',
  },
  {
    src: 'https://images.pexels.com/photos/3738348/pexels-photo-3738348.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Expert hair color service',
    category: 'interior',
  },
  {
    src: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Professional hair styling',
    category: 'interior',
  },
  {
    src: 'https://images.pexels.com/photos/3755761/pexels-photo-3755761.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Nail art services',
    category: 'interior',
  },
  {
    src: 'https://images.pexels.com/photos/3985349/pexels-photo-3985349.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Bridal makeup station',
    category: 'interior',
  },
]
