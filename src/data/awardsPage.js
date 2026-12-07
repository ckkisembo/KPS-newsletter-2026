import { img } from '../utils/imagePath';

// ———————————————————————————————————————————————————————————————
//  AWARDS PAGE: the introduction and the advert(s)
//  (The awards themselves stay in awards.js)
// ———————————————————————————————————————————————————————————————

export const awardsIntro = {
  title: "KPS '80-86 Annual Awards by Elizabeth",
  tagline: 'Not your typical awards, and much like Oprah, Liz makes sure that you get an award, you get an award, we all get an award!',
  paragraphs: [
    ' As another year draws to a close, we reflect on all things that glue us together, good, bad, ugly and everything inbetween; Shout out to the magazine team for your dedication, gentle nudging and general navigation of the last minute shenanigans.',
    ' With pleasure, I submit these awards in recognition of all those that keep us going. Some names appear more than once as they deserve it (I may also be biased). Remember, these are not to be taken too seriously. 💏💏',
  ],
};

// Advert(s) beside the introduction. To add another, put the file in public/images/awards/
// and add a line: it will stack under the first.
export const awardAds = [
  { src: img('/images/awards/komaad.jpg') },
];
