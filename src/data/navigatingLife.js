import { img } from '../utils/imagePath';

// ——— Feature essay for the top of the LifeStyle page ———
// Text inside *single asterisks* shows in italics, **double asterisks** in bold.
const navigatingLife = {
  kicker: 'Reflections',
  title: "Navigating Life's Challenges and Building Mental Resilience",
  standfirst: "Reflections on adversity, adaptability, and the courage to keep moving forward",

  // The author's own question, pulled out and shown across the full width of the page.
  // pullQuoteAfter = after which paragraph it appears (0 = after the first one).
  // Delete the pullQuote line to remove it.
  pullQuote: { text: "Given the situation in which I find myself, what can I realistically do next?", who: "W.J.T.B" },
  pullQuoteAfter: 5,

  paragraphs: [
    "Looking back on my journey from the classrooms of our alma mater to various professional and personal experiences, one lesson stands out above all others: life rarely unfolds exactly as planned.",
    "As young learners, many of us imagined a straightforward path to success. We believed that hard work, education, and dedication would naturally lead to achievement and stability. While these things certainly matter, life often presents unexpected challenges that test our assumptions and force us to adapt.",
    "It is during such moments that mental resilience becomes particularly important.",
    "Mental resilience is the ability to navigate adversity, adapt to changing circumstances, and recover from setbacks while maintaining a sense of purpose. It does not mean being untouched by disappointment, fear, or vulnerability. Rather, it involves learning how to respond constructively when life becomes difficult.",
    "My own journey has included both rewarding achievements and significant challenges. I have experienced job loss, serious health crises, and periods when circumstances seemed far beyond my control. Some of the most difficult moments came not only from the challenges themselves but also from discovering that support does not always come from the people we expect.",
    "These experiences taught me that resilience is not a permanent trait. It is something that must be developed continually through reflection, adaptability, and experience.",
    "One of the most important lessons I have learned is the value of learning, unlearning, and relearning. We spend much of our lives acquiring knowledge and developing expectations about how the world works. Yet adversity often requires us to question assumptions, rethink priorities, and adopt new perspectives.",
    "Professional achievements do not necessarily prepare us for personal setbacks. Academic qualifications cannot shield us from disappointment, and experience does not guarantee that we will always know how to respond when circumstances change unexpectedly. Growth often requires us to reassess our expectations and find new ways forward.",
    "Adversity has also taught me the importance of focusing on what is within our control. While we cannot always influence external events or the actions of others, we can reflect on how best we respond.",
    "When facing difficult circumstances, I increasingly ask myself a simple question: **\"Given the situation in which I find myself, what can I realistically do next?\"**",
    "That question shifts attention from frustration to action. It encourages personal responsibility, perspective, and forward movement, even when progress seems slow.",
    "Equally important is recognising that resilience should never be confused with emotional suppression. Seeking support, acknowledging vulnerability, establishing healthy boundaries, and maintaining personal dignity are all essential aspects of emotional well-being.",
    "As alumni, we share a connection with an institution that helped shape our character and aspirations. The lessons we learned there extended far beyond academics. Through friendships, teamwork, discipline, and interactions with teachers, we began developing qualities that continue to serve us throughout life: perseverance, responsibility, respect, and adaptability.",
    "To the younger generation, I would encourage not only academic excellence but also integrity, empathy, humility, and a willingness to adapt. Setbacks do not necessarily signify failure, and success should be measured by more than professional titles or material achievements. Character, service to others, and the ability to persevere through challenges are equally important measures of a meaningful life.",
    "As I reflect on my journey, I remain a student of resilience. I do not claim to have mastered life's challenges, nor do I believe resilience means emerging from adversity unaffected. Sometimes moving forward requires persistence; at other times, it requires changing direction, seeking assistance, or accepting circumstances we cannot change.",
    "There is no universal formula for navigating life's challenges. However, a willingness to learn, unlearn, and relearn, combined with adaptability, self-awareness, supportive relationships, and a sense of purpose, can help us navigate uncertainty with greater perspective.",
    "Ultimately, mental resilience is not about becoming so strong that nothing can affect us. It is about recognising our vulnerabilities, learning from our experiences, and finding the courage to continue moving forward.",
  ],

  // Signed with initials, as submitted. Add a full name or a photo path if wanted,
  // or delete the whole author block to hide the author card.
  author: {
    name: "William. James. Tamale. B",
    role: 'Author',
    photo: img('/images/editors/jtamale.jpg'),
  },
};

export default navigatingLife;