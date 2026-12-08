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
    "There are too many clever people on this group! Many a time they are saying things some of us do not understand. But we pretend to and end up making our brains cry😁 As clever as this group is, they are certainly not short of mischief! The torturous expansion of our vocabulary has us twisting our tongues (and heads) in abnormal ways: absquatulate, bitchuation, agnosthesia, sapidory, exhausterwhemulated, quiddling, opacarophile, Supercaligrafilisticexpalidocious🥸 Whether these words have improved our command of English or simply given us new ways to confuse one another is still a matter for debate. But one thing is certain: nobody can accuse us of not continuing our education long after KPS!",
    "Then there is this elite group that has a (not so) small obsession with Ken Follett… discussing his books in very enthusiastic ways that make you want to quickly get over your mini-phobia for serious sounding authors. Martha N, Lillian, Liz, stand up for recognition. The very British Liz has been championing the wonderfully witty poems of Brian Bilston. Those ones have us scrambling to catch a phrase we understand and make us wonder whether we should have paid more attention to Junior English Composition and Grammar by J. Bright. Or cheat ko with Google. Or simply pretend we know what we should be laughing about! Because even in our un-understanding, they are funny😄",
    "We also took a moment to mourn the passing of Jeffrey Archer, whose stories and literary presence have entertained readers for decades. His departure reminded us that even our favourite storytellers are not around forever. But their books are. Oba do our children read them?",
    "We also have games, puzzles and brain teasers that keep the grey cells (under the grey hair) alive, testing our memory, logic and occasionally our patience. Biggest culprits : Caroline Kisembo and Martha N. Lillian Ddungu is the brave one who says “mutulekeemu” when things get hard. And Titus with his hilarious one-liners! And just when things threaten to become too serious, the naughty Calvin comic strip arrives to restore a healthy dose of childish humour and remind us that growing older does not necessarily mean growing up! Thank you, Charles Kazuka aka CK!",
    "The Next Chapter has become quite the delightful little corner of our KPS ’86 community. We learn, laugh, debate, tease and occasionally show off. And there’s always space for more members.",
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
      { type: 'image', src: img('/images/spinoffs/reunion/bse_why_not.png'), caption: '' },
      { type: 'image', src: img('/images/spinoffs/reunion/coffeefriends.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/galivanting.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/hanging_out.png'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/ishaazi_meetups.png'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/laughterdoethgood.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/outnabout.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/posemerchants.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/smileforcam.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/togetheragain.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/whenweall.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/golfers/golfers_meet.png'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/togetheragain_2.jpg'), caption: ' caption ' },
      { type: 'image', src: img('/images/spinoffs/reunion/chance_meetups.png'), caption: '[ caption ]' },
      { type: 'image', src: img('/images/spinoffs/reunion/annet_barbs.jpg'), caption: '[ caption ]' },
      { type: 'image', src: img('/images/spinoffs/reunion/outnabout_2.jpg'), caption: '[ caption ]' }
    ],
  },
  {
    title: 'Ladies’ Get-Togethers',
    slides: [
      { src: img('/images/spinoffs/ladies/catchingup.png'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/birthday/ann.jpg'), caption: '[ caption ]' },      
      { src: img('/images/spinoffs/ladies/zumba_queens.png'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/birthday/birthdaythings.jpg'), caption: '[ caption ]' },
    ],
  },
  {
    title: 'Life in the Diaspora',
    slides: [
      { src: img('/images/spinoffs/diaspora/lilian_2.jpg'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/diaspora_1.jpg'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/lilian_at_work.jpg'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/diaspora.jpg'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/diaspora_3.jpg'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/milestones_2.jpg'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/milestones.jpg'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/lilian_out_about.jpg'), caption: '[ caption ]' },
      { type: 'video', src: img('/images/spinoffs/diaspora/jessica_son_dance.mp4'), mediaType: 'video', caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/petero.jpg'), caption: '[ caption ]' },
      { src: img('/images/spinoffs/diaspora/whobedis.jpg'), caption: '[ caption ]' },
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
export const adsAfterNextChapter = [];
