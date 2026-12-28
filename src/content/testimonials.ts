// Edit this file to add, remove, or update testimonials.
// The homepage reads from this module.

export interface Testimonial {
  text: string;
  avatar: string;
  name: string;
  company: string;
  metric: string;
}

export const testimonials: Testimonial[] = [
  {
    text: '\u201cDespite our tight deadlines, we could still count on their creativity and delivery; which met our demands and the evolving market of our organization.\u201d',
    avatar: 'https://ui-avatars.com/api/?name=Suleiman+Habuba&background=4ce0a7&color=070303&size=80',
    name: 'Suleiman Habuba',
    company: 'Media Director, Confederation of African Football (CAF)',
    metric: 'On time',
  },
  {
    text: '\u201cThanks for excellent work done and for the swift delivery.\u201d',
    avatar: 'https://ui-avatars.com/api/?name=Oppong+Ampnsah&background=4ce0a7&color=070303&size=80',
    name: 'Mr. Oppong Ampnsah',
    company: 'MD, Adwinsa Publications Limited',
    metric: 'Swift',
  },
  {
    text: '\u201cIf anyone knows BRANDING then MESHAN-AD CONSULT is the place to go for a good image and awesome communicative artworks. Thanks so much for my design.\u201d',
    avatar: 'https://ui-avatars.com/api/?name=Katherine&background=4ce0a7&color=070303&size=80',
    name: 'Katherine',
    company: 'Montessori Training Center',
    metric: 'Trusted',
  },
  {
    text: '\u201cWhen I finally found Meshan-Ad Consult it was simply awesome. It is as if the company knew my needs even before I could tell them! They have the ability to work within your budget to produce any quantity of items you need with topmost quality. I am forever grateful.\u201d',
    avatar: 'https://ui-avatars.com/api/?name=Clara+Pinkrah+Sam&background=4ce0a7&color=070303&size=80',
    name: 'Clara Pinkrah-Sam',
    company: 'CEO, Claturally Natural Hair',
    metric: 'Grateful',
  },
];
