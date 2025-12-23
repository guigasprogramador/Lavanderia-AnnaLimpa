
import { Unit, Promotion, Testimonial } from './types';

export const BUSINESS_INFO = {
  name: "Annalimpa Lavanderia",
  mainPhone: "(61) 3345-2228",
  whatsapp: "(61) 99669-4052",
  email: "annalimpalavanderia@gmail.com",
  instagram: "@Annalimpa",
  facebook: "Annalimpa",
  regions: ["Asa Norte", "Asa Sul", "Sudoeste", "Lago Sul", "Lago Norte"],
  history: "30 anos de tradição, excelência e inovação na lavagem de roupas"
};

export const UNITS: Unit[] = [
  {
    name: "Unidade CLS 106 Asa Sul",
    address: "CLS 106 Sul",
    type: "Matriz",
    phones: ["(61) 3244-7676"]
  },
  {
    name: "Unidade CLS 311 Asa Sul",
    address: "CLS 311 Sul",
    type: "Ponto de Coleta",
    phones: ["(61) 3345-2228", "(61) 3345-2229"]
  },
  {
    name: "Unidade CLN 204 Asa Norte",
    address: "CLN 204 Norte",
    type: "Ponto de Coleta",
    phones: ["(61) 3297-2230"]
  }
];

import suitPromo from './assets/suit_promo.png';
import clothesPromo from './assets/clothes_promo.png';

export const PROMOTIONS: Promotion[] = [
  {
    title: "Combo 10 Peças",
    description: "A cada 10 peças ganhe desconto de 10% (Roupas pessoais, cama e banho no balcão).",
    image: clothesPromo,
    ctaText: "Quero meu desconto"
  },
  {
    title: "Promoção de Terno",
    oldPrice: "R$ 60",
    price: "R$ 49",
    description: "Limpeza profissional completa para o seu terno com preço especial.",
    image: suitPromo,
    ctaText: "Aproveitar promoção"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marcos",
    text: "Oferecer o delivery grátis é muito bom. Lavaram e devolveram direitinho."
  },
  {
    name: "Carla",
    text: "Minhas roupas vem sempre muito bem passadas e no cabide. Qualidade mesmo."
  }
];
