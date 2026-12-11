import { img } from '../utils/imagePath';

// ———————————————————————————————————————————————————————————————
//  SPINOFFS PAGE CONTENT
//  Text inside *single asterisks* shows in italics, **double asterisks** in bold.
//  Photos and videos go in public/images/spinoffs/
// ———————————————————————————————————————————————————————————————

// ——— Left of the page ———
// The submitted PDF is one continuous block. It is broken into paragraphs at natural turns;
// the words are exactly as submitted. In the PDF the tagline ended with a stray asterisk,
// which is dropped, and the three emoji (shown as little pictures in the PDF) are put back.
export const nextChapter = {
  title: "The Next Chapter Book Club",
  subtitle: "Where Intellectualism meets Mischief!",
  byline: "Carol Kibukamusoke",
  paragraphs: [    
    "There are too many clever people on this group! Who say things that make our brains cry! 😁 Our vocabulary has been abnormally stretched with words like absquatulate, bitchuation, agnosthesia, sapidory, exhausterwhemulated, quiddling, opacarophile, Supercaligrafilisticexpalidocious... Whether these improve our English or simply confuse us further is debatable. But one thing is certain: we are still learning long after KPS!",
    "Then there are the Ken Follett enthusiasts - Martha N, Lilian and Liz - whose passionate book discussions might just cure our phobia for serious sounding authors. Our very British Liz keeps us entertained with Brian Bilston witty poems, which make us wonder whether we should revise J. Bright's Junior English Composition and Grammar, consult ko Google or simply pretend we know what we should be laughing about. 😅 Brian, our local author excerpt master, has us asking for more." ,
    "This year, we took a moment to remember Jeffrey Archer, whose books we loved borrowing. While his stories live on, I wonder if our children read them?🤔",
    "Games, puzzles and brain teasers that keep the gray cells alive. Chief culprits: Caroline Kisembo and Martha N. Lillian Ddungu bravely declares “mutulekeemu” when things get too difficult and Titus, Nathan and Ismail escort with their clever one-liners! And just when things get too serious, CK falls in with the naughty Calvin comic strip. k you, Charles Kazuka aka CK!",
    "The Next Chapter has become a delightful corner of our KPS ’86 community: a place to learn, laugh, and occasionally show off. And there’s always space for more members.",
  ],
};

// ——— Right of the page ———
// (Her name is spelled Lilian Dungu here but Lillian Ddungu in the book club piece. Please confirm.)
export const homeStory = {
  title: "Home, Where is home?",
  byline: "Lilian Dungu Hamstard",
  paragraphs: [
    "Four years ago, representatives from the Ugandan Embassy came to Houston and burst my bubble. Apparently, I had lost my Ugandan citizenship years ago and there I was trying to get the National ID without flying to Washington, DC or K’la. I felt like a refugee and yet I have a home. Actually, I’m an economic refugee who longs for home and is coming home. That is why I ask you, where is home? Is it where you were born and raised, where you live or where you would like to settle?",
    "I currently live in Texas, USA, but home is in Uganda. My children will tell you that they are Ugandan, even though they have only been there once. This past July we were supposed to officially be called ba summer, but the US war with Iran and Ebola led to cancellations and disappointment for a party of five (our guest loves binyeebwa and chaapus). We longed to step on the red soil, eat fresh food and enjoy both the city and villa.",
    "When asked if I’m from Nigeria, I harshly respond with NO. I’m from Uganda in East Africa and the Nigerian men excitedly say that I’m from the land of “nyash” as if it’s gold bouillon or diamonds. Now, before you bring your salivation and money, let our men continue to enjoy what they have always taken for granted.",
    "Nothing brings nostalgia like being part of a WhatsApp group called KPS 80-86 with the meet ups, a reunion and being there for each other. Where I can say, be ko in class and you know what I mean. The banter of childhood friends and crushes alike. My home is in my heart, my soul, my bones and my blood. My home is called Uganda aka land of “nyash” but most importantly, it’s the Pearl of Africa.",
  ],
};

// ——— The three framed slideshows down the middle ———
// To use a real photo or video, put the file in public/images/spinoffs/ and replace a placeholder line
// with one like these (they can be any shape, nothing is cropped):
//   { type: 'image', src: img('/images/spinoffs/meetup1.jpg'), caption: 'A few of us at lunch' },
//   { type: 'video', src: img('/images/spinoffs/meetup_clip.mp4'), caption: 'A short clip' },
// Keep videos short and as .mp4 (about 10 MB or less). Add as many slides as you like.
export const galleries = [
  {
    title: 'Mini Reunions & Random Meetups',
    slides: [
      { type: 'image', src: img('/images/spinoffs/reunion/bse_why_not.png'), caption: 'Barbzy, Patrick, Patricia, Mark R and Paul Muto totally color coordinated' },
      { type: 'image', src: img('/images/spinoffs/reunion/coffeefriends.jpg'), caption: ' Head Gal, Head Boy n the coffee guy  ' },
      { type: 'image', src: img('/images/spinoffs/reunion/galivanting.jpg'), caption: ' So proper: Annette, Barbzy, Birungi ' },
      { type: 'image', src: img('/images/spinoffs/reunion/hanging_out.png'), caption: ' Mu Kikadde @Old Timerz ' },
      { type: 'image', src: img('/images/spinoffs/reunion/ishaazi_meetups.png'), caption: ' Ishaaz -ing with Jess, Titus, Nathan, Mark R, Humphrey, Martha N... and a blackboard... ' },
      { type: 'image', src: img('/images/spinoffs/reunion/laughterdoethgood.jpg'), caption: ' laughter doeth good... ' },      
      { type: 'image', src: img('/images/spinoffs/reunion/posemerchants.jpg'), caption: ' Peter aka Highlife. So random! ' },
      { type: 'image', src: img('/images/spinoffs/reunion/smileforcam.jpg'), caption: ' On the house ? ' },
      { type: 'image', src: img('/images/spinoffs/reunion/togetheragain.jpg'), caption: ' Dr. Albert, Martha N, Norah, Paula, Anita, Martha MK, Jess, Titus ' },
      { type: 'image', src: img('/images/spinoffs/reunion/whenweall.jpg'), caption: ' Dr. Albert alinakyatugamba ' },
      { type: 'image', src: img('/images/spinoffs/golfers/golfers_meet.png'), caption: ' The golfers on and off the green ' },
      { type: 'image', src: img('/images/spinoffs/reunion/togetheragain_2.jpg'), caption: ' Ishaazi steps ' },
      { type: 'image', src: img('/images/spinoffs/reunion/chance_meetups.png'), caption: ' At the airport, in the supermarket, on the street, you will find the KPS Alum ' },
      { type: 'image', src: img('/images/spinoffs/reunion/annet_barbs.jpg'), caption: ' Friends are friends forever... ' },
      { type: 'image', src: img('/images/spinoffs/reunion/outnabout_2.jpg'), caption: ' The three musketeers ? ' }
    ],
  },
  {
    title: 'Ladies’ Get-Togethers',
    slides: [
      { src: img('/images/spinoffs/ladies/catchingup.png'), caption: ' Saturday Brunch ' },
      { src: img('/images/spinoffs/birthday/ann.jpg'), caption: ' Ann decked in Blue ' },      
      { src: img('/images/spinoffs/ladies/zumba_queens.png'), caption: ' Zumba queens ' },
      { src: img('/images/spinoffs/birthday/birthdaythings.jpg'), caption: ' Mummy Norah ' },
    ],
  },
  {
    title: 'Life in the Diaspora',
    slides: [
      { src: img('/images/spinoffs/diaspora/lilian_2.jpg'), caption: ' Road testing the .... ' },
      { src: img('/images/spinoffs/diaspora/diaspora_1.jpg'), caption: ' Bubbles, beer and mocktails in Sunny Dijon ' },      
      { src: img('/images/spinoffs/diaspora/diaspora_3.jpg'), caption: ' Annual Million women rise March Highlighting violence against women by men ' },
      { src: img('/images/spinoffs/diaspora/milestones_2.jpg'), caption: " Charles' daughter hit a major milestone " },
      { src: img('/images/spinoffs/diaspora/milestones.jpg'), caption: ' Youngest Nsereko Hunt -  first day at Secondary School ' },
      { src: img('/images/spinoffs/diaspora/lilian_out_about.jpg'), caption: ' On the road with Lilian ' },
      { type: 'video', src: img('/images/spinoffs/diaspora/jessica_son_dance.mp4'), mediaType: 'video', caption: " Mother & Son Dance " },
      { src: img('/images/spinoffs/diaspora/petero.jpg'), caption: '  ' },
      { src: img('/images/spinoffs/diaspora/whobedis.jpg'), caption: ' ??? ' },
    ],
  },
];

// ——— Adverts. Each list is one spot on the page; add a line to a list to put another advert there. ———
// To use a new advert: put the file in public/images/spinoffs/ and add a line.

// Right column, under the Home article (this is the spot that balances the three columns best)
export const adsAfterHome = [
  { src: img('/images/spinoffs/ishaazi_ad.jpg') },    // Ishaazi Café and Restaurant
];

// Middle column, under the three slideshows
export const adsAfterSlideshows = [];

// Left column, under the book club article
export const adsAfterNextChapter = [
  { src: img('/images/spinoffs/kreatly.jpg') },
];
