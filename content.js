// =====================================================================
//  EVERYTHING PERSONAL LIVES IN THIS FILE.
//  Change the words between the "quotes". Keep the quotes and commas.
//  An empty list [] or empty "" hides that section of the site.
// =====================================================================

const GIFT = {
  herName: "Cara",
  fromName: "Shubh",

  // Shown on the very first screen, above the gift box
  openingLine: "Something little, just for you",

  // ---- Our story ----
  //  image: optional picture shown inside the card
  //  butterfly: true puts a small butterfly on the card
  timeline: [
    {
      date: "12 August 2026",
      title: "The night I first saw you",
      text: "12:30 am, by the pool table at Scape. You were talking with Amitabh, and I thought you were someone else, a girl I used to see in the study room. So I just kept staring at you like a confused little boy. You were so chill, like you were far away from all the bullshit. I joined in, and that night we all watched The Package together. I didn't know then that you'd become my whole world.",
    },
    {
      date: "September 2026",
      title: "Our 5 am nights",
      text: "Hungry Jack's in the Scape media room, cracking jokes and talking till 5 am. Honestly, I don't even remember what we talked about. I just remember that I never wanted those nights to end.",
    },
    {
      date: "October 2026",
      title: "Your head on my shoulder",
      text: "Movie nights at Yugo, till 5 am again (of course). Then one night you put your head on my shoulder, and my heart just stopped. I held your hand. It was so awkward, but I'd do it a thousand times again.",
    },
    {
      date: "24 October 2026",
      title: "Our first kiss",
      text: "We were watching Game of Thrones together. I asked you to come to my room to watch, and that night we kissed. I still think about that night.",
    },
    {
      date: "November 2026",
      title: "Thank you for picking up",
      text: "I messed up. We were this close to never being together. But I called you, and you picked up the phone that day. Thank you for picking up. Even when I wasn't at my best, you stayed. Regardless of everything, you supported me. You were there for my studies and my exams, and I tried to be there for yours. When I got sick, you were there looking after me. You saw me, even then.",
    },
    {
      date: "Late November 2026",
      title: "Ice cream, drinks and our Christmas tree",
      text: "Ice cream, then drinks at the bar, then the Christmas tree. Just a simple day, but with you, it felt like everything.",
    },
    {
      date: "1 December 2026",
      title: "Happy birthday, my butterfly",
      text: "It was your birthday, so I drew the two of us and gave it to you. From the very beginning, I saw you as a butterfly. I still do.",
      image: "photos/our-drawing.jpg", // put the photo of your drawing here, with exactly this name
      butterfly: true,
    },
    {
      date: "1 December 2026",
      title: "Just you and me at Glenelg",
      text: "Then I took you to Glenelg, just you and me. I tried to make it special, just for you. It was your birthday. It was all about you. Just you. I saw you.",
      butterfly: true,
    },
    {
      date: "Christmas 2026",
      title: "Apart, but not really",
      text: "You're with your family this Christmas, and I'm still thinking about you every minute. This is my first Christmas with someone, and it means so much to me that it's you.",
    },
  ],

  // ---- The letter (each "..." is one paragraph) ----
  letter: [
    "Merry Christmas and Happy New Year, my love.",
    "I wanted to make you something special, so I made you this little corner of the internet, just for you.",
    "From that night by the pool table to now, you've been there through everything. My studies. My exams. When I was sick. When I was going through a rough time and didn't know how to say it. You listened to me. You saw me, even when I couldn't see myself. I will always be thankful for that.",
    "I'm sorry for the times I wasn't respectful, especially at Halloween. It still stays with me. You didn't deserve that, and you still stood by me. I don't take that for granted, not even for a second.",
    "We were so close to losing each other. Thank you for picking up the phone that day. That call changed everything for me.",
    "Sometimes I don't listen properly. It's not that I don't care. Sometimes I just can't hear, and I get lost. But please know this: no matter what, I'll be there.",
    "We've had our small problems, but every time, we sat down, talked, and understood each other. I love how we look at every problem and move through it together. I'm still getting to know you, and I want to keep getting to know you, every single day.",
    "I know you're with your family this Christmas and New Year, and that's how it should be. But this is my first Christmas with someone, and it's so important to me. I just want to spend time with you.",
    "From the very first day, you've been my butterfly.",
    "I'll be there. Always. I love you.",
  ],
  letterSignoff: "Always yours,",

  // ---- Last words at the very end of the page ----
  closing: "Merry Christmas and Happy New Year to you and your family.",

  // ---- Photos: put image files in the "photos" folder ----
  //      file = the file name, caption = the handwritten note under it
  photos: [
    { file: "photos/us-1.jpg", caption: "first photo i took of you" },
    { file: "photos/us-2.jpg", caption: "prettiest girl picture" },
    { file: "photos/us-3.jpg", caption: "sits as a very important place" },
    { file: "photos/us-7.jpg", caption: "our first picture together" },
    { file: "photos/us-8.jpg", caption: "just being ourselves" },
    { file: "photos/us-6.jpg", caption: "the night i caught feelings for you" },
  ],

  // ---- Countdown to when you see each other ----
  //  3 January 2027, 12:00 am, Adelaide time (+10:30 = Adelaide in summer)
  meetDate: "2027-01-03T00:00:00+10:30",
  meetLabel: "until I get to hug you again",
  meetArrived: "You're here. Come here, my butterfly.",

  // ---- Reasons I love you (tap to flip) ----
  reasons: [
    { front: "Reason #1", back: "The way you laugh at your own jokes before you even finish them." },
    { front: "Reason #2", back: "You bought me Monster, not Red Bull." },
    { front: "Reason #3", back: "Your eyes, and the way you look at me." },
    { front: "Reason #4", back: "You had a crush on me first. (I know you're still in denial.)" },
    { front: "Reason #5", back: "You don't just care for me, you care for everyone. You have a very soft and good heart." },
    { front: "Reason #6", back: "And the biggest one: you're you." },
  ],

  // ---- Songs we love (tapping a card opens the link in a new tab) ----
  songs: [
    { title: "Cigarette - Alfie Jukes", note: "our song", link: "https://www.youtube.com/watch?v=S1UMlrL4Rks" },
    { title: "My Home - Myles Smith", note: "this one feels like us", link: "https://www.youtube.com/watch?v=K_luTGR4LVI" },
    { title: "Wonderful Tonight - Eric Clapton", note: "every time I hear it, I think of you", link: "https://www.youtube.com/watch?v=Pu5c4aEg3NM" },
  ],
};
