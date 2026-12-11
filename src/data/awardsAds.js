import { img } from '../utils/imagePath';

// ———————————————————————————————————————————————————————————————
//  AWARDS PAGE: where each advert sits
//  (The introduction text is in awardsPage.js, the awards themselves in awards.js)
//  All the image files live in public/images/awards/
// ———————————————————————————————————————————————————————————————

// Beside the introduction, top right. A narrow slot, so choose an advert whose key
// details are in big type (the makeup advert's phone line is).
export const sideAds = [
  { src: img('/images/awards/wendyad.jpg') },    // Makeup
];

// Slipped in among the awards. 'after' is how many awards come before the advert:
// after: 9 means it appears straight after the 9th award.
// To move an advert, change its number. To add one, put the file in public/images/awards/
// and add a line. Several adverts can't share the same number.
export const wallAds = [
  { after: 9,  src: img('/images/awards/bbbakery.mp4'), mediaType: 'video' }, 
  { after: 16,  src: img('/images/awards/komaad.jpg') },    // Kellyz Touch
  { after: 22, src: img('/images/awards/norahad.jpeg') },   // Al-Wein Travels
];
