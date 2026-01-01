
import type { Partner } from '../types';

// Using Brandfetch CDN which is reliable for logos
// Using domains ensures we get the official logo
const getLogo = (domain: string) => `https://cdn.brandfetch.io/${domain}/w/400/h/400?c=1idKM2-8-0`;

export const partners: Partner[] = [
    // Sportswear & Global
    { id: 1, name: "Nike", logo: getLogo("nike.com") },
    { id: 2, name: "Adidas", logo: getLogo("adidas.com") },
    { id: 3, name: "Puma", logo: getLogo("puma.com") },
    { id: 4, name: "Under Armour", logo: getLogo("underarmour.com") },
    { id: 5, name: "New Balance", logo: getLogo("newbalance.com") },
    { id: 6, name: "Reebok", logo: getLogo("reebok.com") },
    { id: 7, name: "The North Face", logo: getLogo("thenorthface.com") },
    
    // Fashion & Retail
    { id: 8, name: "Zara", logo: getLogo("zara.com") },
    { id: 9, name: "H&M", logo: getLogo("hm.com") },
    { id: 10, name: "Pull & Bear", logo: getLogo("pullandbear.com") },
    { id: 11, name: "Bershka", logo: getLogo("bershka.com") },
    { id: 12, name: "LC Waikiki", logo: getLogo("lcwaikiki.com") },
    { id: 13, name: "Defacto", logo: getLogo("defacto.com") },
    { id: 14, name: "American Eagle", logo: getLogo("ae.com") },
    
    // Premium & Local (Mixed to show versatility)
    { id: 15, name: "Tommy Hilfiger", logo: getLogo("tommy.com") },
    { id: 16, name: "Calvin Klein", logo: getLogo("calvinklein.com") },
    { id: 17, name: "Lacoste", logo: getLogo("lacoste.com") },
    { id: 18, name: "Levi's", logo: getLogo("levi.com") },
    { id: 19, name: "Gap", logo: getLogo("gap.com") },
    { id: 20, name: "Diesel", logo: getLogo("diesel.com") },
    
    // Famous Egyptian/Regional Brands (Best Effort domains)
    { id: 21, name: "Concrete", logo: getLogo("concrete.com.eg") },
    { id: 22, name: "Town Team", logo: getLogo("townteam.com") },
    { id: 23, name: "Mobaco", logo: getLogo("mobaco.com") },
    { id: 24, name: "Activ", logo: getLogo("activaboualaa.com") },
];
