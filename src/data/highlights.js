import { img } from '../utils/imagePath';

// ———————————————————————————————————————————————————————————————
//  HIGHLIGHTS PAGE CONTENT
//  Text inside *single asterisks* shows in italics, **double asterisks** in bold.
//  Anything in [ square brackets ] is a placeholder waiting for real content.
// ———————————————————————————————————————————————————————————————

// ——— The Rotary story (middle of the page) ———
export const rotaryStory = {
  kicker: 'A Rotary Story',
  title: "A Rotarian’s Journey",
  // The plaque spells his name Anthony; his signature on the article reads Antony. Please confirm.
  byline: 'Anthony Mwandha',

  // The plaque. width and height are the picture's size in pixels
  // (right-click the file > Properties > Details) so the page can fit it without cropping.
  photos: [
    {
      src: img('/images/highlights/anthony_silver.JPG'),
      alt: 'Crystal plaque from Rotary Kampala South reading South Silver Legends, Celebrating 25 Years of Service, presented to Anthony Mwandha, November 2026',
      caption: 'The “South Silver Legends” plaque presented to Anthony Mwandha by Rotary Kampala South, celebrating 25 years of service (November 2026)',
      width: 960,
      height: 1280,
    },
  ],

  // The submitted PDF is one continuous block. It is broken here into paragraphs at the natural
  // turns in the story; the words are exactly as submitted. To show it as one block, join them.
  paragraphs: [
    "From high school Interactor to midnight go-karting with Rotaractors—and eventually rubbing shoulders with Kampala’s glitterati—my Rotary journey has been anything but a quiet afternoon tea. Honestly, I didn’t have much of a choice; Rotary is practically in my DNA. I grew up watching my parents in action and listening to my uncle—one of Uganda's most prominent polio survivors—who turned his personal battle into a fierce crusade with the PolioPlus campaign back in the 1980s. He beat incredible odds: rising from peasantry, living with a disability, and growing into a larger-than-life character who became an MP and a global voice speaking for people living with disabilities at the United Nations! Rotary was a major part of that journey, and his incredible path endeared both himself and his younger brother—my father—to join the movement.",
    "I started out as a humble Interactor in S5 and S6, thinking Rotary was just something serious adults did. Then life showed me what that \"adult life\" really means when the chips fall. When my father passed away, he left behind a UGX 50 million business overdraft, and the bank practically demanded an arm, a leg, and a blood sample just to unlock the accounts. Before the bureaucracy could swallow us whole, Rotarians from my dad’s club stepped in to back his widow. They didn't just send condolences; they rallied together and made purchases worth UGX 80 million! Problem solved, debt cleared, and the rest, as they say, is history. You can't walk away from a brotherhood like that. So, the very year I started working, I became a Rotarian.",
    "Of course, my path to leadership wasn't entirely smooth—in fact, it started with me getting locked out! Back in 2007, I found myself locked out of the main Rotary District Conference. Rather than sulking outside the doors, I pivoted. I packed my bags and crashed the Rotaract conference in Bagamoyo instead. Best detour of my life. I hung out with dozens of vibrant young Rotaractors, made merry, and found myself doing things a \"serious\" Rotarian supposedly has no business doing—like riding a pirate ship and go-kart racing at midnight!",
    "Two years later, I became President of my club, and I brought that Bagamoyo energy right back home. I quietly cornered those exact same Rotaractors I had been racing at midnight, inducted them into my club, and accidentally broke a record by growing our membership by 100%! Spoiler alert: they are still serving in Rotary today.",
    "Since then, the ride has been wild. I became the go-to Fundraising Chair for president after president, birthing the legendary Boat Cruise that helped fund a major hospital at Kikandwa along the Kalagi-Kayunga road. During my presidency, we pulled off Oscar and Friends—the biggest Rotary PR event of its time—and built classrooms in Kajjansi that took a struggling school from 76 kids squeezed into 2 rooms to a thriving 800 students across 10 classrooms. The adventure hasn't slowed down one bit.",
    "Presently, I am working on what could be the biggest humanitarian project that Rotary has ever done in Uganda in terms of scalability, visibility, and extensive reach. Recently, I was named the National Rotary Coordinator for that project! Keep your fingers crossed! Along the way, I’ve had the absolute privilege of hobnobbing with the razzmatazz and glitterati of Uganda, all while doing the deeply grounding work of serving communities that need a hand up. Rotary gives you a front-row seat to the best of humanity, mixed with a healthy dose of fun. To everyone here who has already taken the leap to join—or is pushing someone else through the door—I salute you!",
  ],

  // The author card at the end of the story. Add his photo to public/images/highlights/ as anthony.jpg
  author: {
    name: 'Anthony Mwandha',
    role: "Rotary Club of Kampala South",
    lines: [
      "President 2009-10",
      "Youth Services Chair 2015-16",
      "Chair Risk Management (102nd District Conference) 2026-27",
      "Assistant Governor 2025-26",
      "New Club Advisor (started Rotary Club of Buwaate)",
      "District Learning Facilitator 2027-28",
    ],
    photo: img('/images/highlights/anthony_author.JPG'),
  },
};

// ——— The reminder that follows the story: keep supporting our school ———
// DRAFT wording, written from facts in Anthony's article (the Kajjansi school figures). Edit freely.
export const supportCallout = {
  kicker: 'Where It All Began',
  title: 'Keep Supporting Our School',
  paragraphs: [
    'Anthony’s story is a reminder of what steady, committed support can do. The classrooms he and his club built in Kajjansi took a struggling school from 76 pupils squeezed into two rooms to 800 students across ten classrooms.',
    'Our own childhood school gave every one of us our start. As we reconnect with each other, let us keep reconnecting with the school that brought us together, and keep up our support for it.',
  ],
  // Optional. Delete this line to hide it.
  howToHelp: ' Nathan, Martha N, Carol KM, Titus and Anita are a call away for any ideas on how we can continue to be of help ',
};

// ——— Reconnecting Across Decades, by Nathan Wasolo (left of the page, under Ian Update) ———
// In the submitted PDF "The KPS 80-86 Story" ran straight into the first sentence, so it is shown as a subtitle.
export const reconnecting = {
  title: "Reconnecting Across Decades",
  subtitle: "The KPS 80-86 Story",
  byline: "Nathan Wasolo",
  paragraphs: [
    "On 8th July 2023, a simple idea mooted by \"Silverfox\" Titus sparked something extraordinary: the KPS 80-86 WhatsApp group. Tasked with spreading the word, a small team quickly gathered over 30 familiar names within the very first week. Today, our vibrant community stands strong at 112 members, uniting classmates who had not crossed paths in over 35 years. While roughly 20% of us keep the daily banter alive and the rest affectionately serve as our silent onlookers—or kamolists—our remarkably low drop-off rate speaks volumes. Everyone values this space. Beyond the main chat, our shared passions have blossomed into 10 specialized subgroups spanning books, music, golf, tourism, and business and investment.",
    "In-person connections have been just as meaningful. From our memorable reunion dinner in October 2024 to various mini-gatherings, seeing each other face-to-face has rekindled old sparks. Even as big meetups naturally ebb and flow, smaller pockets of friends continue to link up. Most importantly, we have kept alive our cherished tradition of standing together in times of sorrow, with contributions and showing up to support members who have lost loved ones. Long may this spirit of solidarity continue.",
    "We first met as carefree children in the classrooms of KPS. Today, we are seasoned adults, parents, and even grandparents. As the seasons of life shift, the value of old friendships and a supportive community only grows deeper. There is unmatched comfort in sharing life’s milestones with people who knew you when your journey began. Here is to finding more lost classmates, strengthening our bonds, and keeping the KPS 80-86 flame burning bright for years to come.",
  ],
  author: {
    name: "Nathan Wasolo",
    role: 'Coffee Don',
    photo: img('/images/highlights/nathan_wasolo.jpg'),
  },
};

// ——— Ian Update (left of the page, where the list of highlights used to be) ———
export const ianUpdate = {
  title: 'Visiting Ian',
  paragraphs: [
    ' On July 11, 2026, 16 classmates were warmly hosted by Ian and his family at their home. It was an afternoon filled with laughter, nostalgia and plenty of "remember whens". ',
    " We overstayed, but it was certainly an afternoon well spent! ",
    ' The visit ended on a special note with a prayer and the school anthem, (mis)guided by conductress Anita. ',
    ' Thank you Ian, for the wonderful hospitality! We hope the scrapbook continues to bring a smile. ',
  ],
};

// ——— Shout Outs (below the articles on the left) ———
export const shoutOuts = [
  { name: ' Anita Nanyumba Mwandha ', note: ' Our money bags, webaale inno! ' },
  { name: ' Elizabeth Hunt ', note: ' For hollering out everyone on their birthday ' },
  { name: ' Martha Ngabirano ', note: ' For opening Ishaazi doors to us ' },
  { name: ' Nathan Wasolo ', note: ' For his attempts to get us better prepared for the unpleasant unexpected ' },
  { name: ' Rebecca Mwesigwa ', note: ' Installed as President, Rotary Club of Muyenga Tank Hill! ' },
  { name: ' Caroline Kisembo ', note: ' For putting the magazine together ' },
];

// ——— The adverts (right of the page). To add one, put the file in public/images/news/ and add a line. ———
export const adverts = [
  { src: img('/images/highlights/bbbakery.mp4'), mediaType: 'video' },
  { src: img('/images/highlights/sonnyad.jpg') },
  { src: img('/images/highlights/marare_coffee_flyer.png') },
];
