import { img } from '../utils/imagePath';

// ———————————————————————————————————————————————————————————————
//  TRIBUTES PAGE CONTENT
//  Text inside *single asterisks* shows in italics, **double asterisks** in bold.
//  For photos: width and height are the picture's size in pixels (right-click the
//  file > Properties > Details). They let the page lay photos out without cropping.
// ———————————————————————————————————————————————————————————————

// ——— Centre stage: the tribute to Dr. Amaal ———
export const amaalTribute = {
  kicker: 'In Loving Memory',
  title: "Remembering Dr. Amaal Namakula Kinene Nsereko – P7Y",
  byline: "Martha Ngabirano",

  photos: [
    {
      src: img('/images/tributes/dr_amaal_2.jpg'),
      alt: 'Condolence notice from the Uganda Management Institute with a portrait of Dr. Amaal Kinene Namakula',
      caption: 'A brilliant mind remembered by her colleagues',
      width: 950,
      height: 1280,
    },
    {
      src: img('/images/tributes/visiting_dr_amaal_3.jpg'),
      alt: 'Collage titled Visiting Dr. Amaal, showing friends gathered outside her home',
      caption: 'The Ladies checking on Dr. Amaal',
      width: 1600,
      height: 1280,
    },
    // Add more photos here, same shape as above.
  ],

  paragraphs: [
    "Some reunions are truly gifts from God, and our reunion with Dr. Amaal in 2023, after 38 years apart, was undoubtedly one of them. Little did we know then how precious that renewed friendship would become or how deeply we would treasure the memories we were yet to create. Our reconnection rekindled fond memories of our childhood years at Kitante Primary School and gave us the opportunity to rediscover and celebrate the remarkable woman she had become. While we were in awe of her impressive accomplishments, what endeared her to us most were her humility, warmth and wonderful sense of humour. She was full of life, genuine and refreshingly unpretentious. Amaal was also a gifted storyteller. During our visit to her home in August 2026, she openly shared her journey through cancer diagnosis and treatment with remarkable courage and grace. Her positive outlook, unwavering hope and deep conviction in her recovery were truly inspiring. She faced her journey with a strength and determination that left a lasting impression on us. Her passing has left a deep void in our KPS ’86 family. Although we wish we had been blessed with more time together, we are profoundly grateful for the time we shared: the laughter, sometimes very loud, the stories and the beautiful memories we created. As we remember Amaal, we celebrate not just her remarkable achievements, but, above all, the beautiful person she was. Her warmth, authenticity, courage and zest for life will forever remain etched in our hearts. Rest peacefully, dear Amaal. Though our time together after 38 years apart was far too brief, we are blessed to have found each other again and to have shared those precious moments. You will always be part of our story, our childhood memories and our KPS ’86 family.",
  ],

  // The closing lines, set apart across the full width of the page.
  // (In the submitted PDF these began with a stray ** mark, so they were treated as emphasised.)
  pullQuote: {
    text: "You may have left this earthly home, dear Amaal, but you have not left our hearts. The laughter we shared, the memories we created and the lives you touched will keep your beautiful light shining among us. You will be remembered with love, gratitude and a smile, always.",
    marks: false,   // false = no quotation marks around it
  },
  pullQuoteAfter: 0,   // shows after the first (and only) paragraph
};

// ——— Remembering our fathers ———
export const obTribute = {
  title: 'Remembering OB: A Father’s Legacy',
  byline: 'Martha Ngabirano',   // the submitted document has no byline: add the author's name here
  photo: {
    src: img('/images/tributes/martha_dad.jpg'),
    alt: 'An elderly man and woman seated together on a garden bench',
    caption: 'Daddy and his forever plus one',
    width: 720,
    height: 1080,
  },
  paragraphs: [
    "You never really know when life will change forever. One day, you are going about your usual routines, making plans, and taking for granted the comfort of knowing someone you love is just a phone call away. Then, in a moment, everything shifts, reminding us how fragile life is and how little control we have over tomorrow.",
    "A year since your passing, I am reminded that grief does not necessarily get easier with time; we simply learn to live with the space left behind. Some days, memories bring an easy smile, while on others, the reality of your absence feels as fresh as the day we said goodbye.",
    "In 2017, at 83 years old, you—whom we fondly called OB—were diagnosed with stage 3 multiple myeloma. For someone I had never known to have a single day of sickness, strong as an ox, head of our family, heir to your father, and a strict disciplinarian, that diagnosis hit like a punch to the stomach. Suddenly, we were thrust into making decisions on your behalf as you began an aggressive treatment regimen that even your oncologist doubted you would survive. Yet you came home to recuperate and, within a few months, were back on your feet. When your oncologist visited and found you sitting up, full of energy and glad to see him, he called you a medical miracle. You went on to live to 91.",
    "Growing up, Dad, you were both feared and revered. To me, you seemed to know everything about anything—from guessing when the power would come back (if at all) to spelling and defining *supercalifragilisticexpialidocious*, and breezing through complex crosswords and Sudoku puzzles. You also taught me practical, lasting lessons: how to stitch a button back on, knot a tie, and polish my shoes to a shine.",
    "Dad, there is so much I still wish I could tell you, so many moments I wish you could be part of, and so many conversations I miss. I miss your presence, your wisdom, your voice, and the quiet reassurance of knowing you were there. Your departure left a void word can hardly capture, yet your life left memories, lessons, and a foundation that time cannot erase. We continue to draw strength from the values you instilled in us, and your influence still shapes who we are.",
    "I have come to see that life isn’t measured by how long we get to keep those we love, but by the memories we build, the love we share, and the footprints we leave behind. We celebrate your life, honor your memory, and thank God for the privilege of calling you Dad.",
    "Though I cannot see you or hear your voice, you remain woven into our story.",
  ],
  closing: [
    "**Forever in our hearts, forever missed, and forever loved.**",
    "Rest peacefully, Dad.",
  ],
};

export const sportsDay = {
  title: 'A Sports Day I Remember',
  byline: "Titus Bitebekezi",
  paragraphs: [
    // Kept exactly as submitted. Possible typos to confirm with the author:
    //   "a5 the same time" (at?), "as won" (as he won?), and Akibua / Akiibua (two spellings).
    "My father came for a sports day around P4 or maybe P5. There was this parents-teacher race that day. The one where John Akibua effortlessly came 1st. My dad came 2nd and Makeeri (the fastest teacher) came 3rd. I remember feeling very proud of him and a5 the same time impressed about how Akiibua was almost smiling as won while the 2nd and 3rd had clearly exerted themselves to max.",
  ],
};

// ——— Ian Update (kept on this page, set apart from the tributes by the adverts) ———
// export const ianUpdate = {
//   kicker: 'Alumni Update',
//   title: 'Ian Update',
//   paragraphs: [
//     '[ Editor: opening paragraph of Ian’s update. What has Ian been up to this year? ]',
//     '[ Editor: second paragraph. ]',
//     '[ Editor: third paragraph. ]',
//     '[ Editor: fourth paragraph. ]',
//   ],
// };

// ——— The adverts that separate the tributes from Ian Update ———
export const adverts = [
  { src: img('/images/news/bbbakery.mp4'), mediaType: 'video' },
  { src: img('/images/news/sonnyad.jpg') },
];
