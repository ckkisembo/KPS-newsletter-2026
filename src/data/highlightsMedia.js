import { img } from '../utils/imagePath';

// ———————————————————————————————————————————————————————————————
//  HIGHLIGHTS PAGE: the slideshow and where each advert sits
//  (The articles, Ian Update and Shout Outs stay in highlights.js)
// ———————————————————————————————————————————————————————————————

// ——— Slideshow under Ian Update: photos and short videos of the class visit to his home ———
// Put the files in public/images/highlights/ and add one line per photo or video.
// Photos and videos can be any shape: nothing is cropped.
// Keep each video short, and as an .mp4 (about 10 MB or less) so the page stays quick.
export const visitSlides = [
  { src: img('/images/highlights/visiting_ian/visiting_ian_1.jpg'), caption: ' Scramble to fit in photo frame ' },
  { src: img('/images/highlights/visiting_ian/visiting_ian_2.jpg'), caption: ' Group Photo ' },
  { src: img('/images/highlights/visiting_ian/visiting_ian_3.jpg'), caption: ' Ian & Anthony ' },
  { src: img('/images/highlights/visiting_ian/visiting_ian_4.jpg'), caption: ' Snacking with Ian ' },
  { type: 'video', src: img('/images/highlights/visiting_ian/visiting_ian_5.mp4'), mediaType: 'video', caption: ' singing the Kitante Anthem with Ian ' },
  // Real examples (remove the // in front and delete the matching placeholder above):
  // { type: 'image', src: img('/images/highlights/visit1.jpg'), caption: 'Arriving at Ian’s home' },
  // { type: 'video', src: img('/images/highlights/visit_clip1.mp4'), caption: 'A short clip from the visit' },
];

// ——— Adverts. Each list is one spot on the page; add a line to a list to add another advert there. ———
// To use a new advert: put the file in public/images/news/ and add a line.

// Right column, under Nathan's article
export const adsAfterNathan = [
  { src: img('/images/highlights/marare_coffee_flyer.png'), label: "Nathan's Marare Coffee"},
];

// Right column, under "Keep Supporting Our School"
export const adsAfterReminder = [ ];

// Left column, under Shout Outs
export const adsAfterShoutOuts = [
  { src: img('/images/highlights/kembabazi.jpg'), label: " Moses' Kembabazi authentic UG food" },
  { src: img('/images/highlights/sonnyad.jpg'), label: "Sonny's Freight Solutions" },  
];
