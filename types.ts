
export interface Unit {
  name: string;
  address: string;
  type: 'Matriz' | 'Ponto de Coleta';
  phones: string[];
}

export interface Promotion {
  title: string;
  price?: string;
  oldPrice?: string;
  description: string;
  image: string;
  ctaText: string;
}

export interface Testimonial {
  name: string;
  text: string;
}
