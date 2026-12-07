/**
 * ============================================================================
 *  A LITTLE WORLD FOR YOU — PERSONALISATION CONFIG
 * ============================================================================
 *  Edit THIS file to personalise the whole website in seconds.
 *
 *  HOW TO EDIT:
 *  1. Replace "[HER NAME]" and "[MY NAME]" below.
 *     Every section on the website updates automatically!
 *  2. Put your 2-3 photos inside "public/photos/" (e.g. photo-1.jpg, photo-2.jpg)
 *     and update the paths in memoriesSection.photos below.
 *  3. Put your special song MP3 inside "public/audio/special-song.mp3"
 *     and set specialSong.audioSrc to "/audio/special-song.mp3".
 * ============================================================================
 */

import milestoneMetImg from "../assets/images/milestone-met.svg";
import milestoneTalkImg from "../assets/images/milestone-talk.svg";
import milestoneMemoryImg from "../assets/images/milestone-memory.svg";
import milestoneSpecialImg from "../assets/images/milestone-special.svg";
import milestoneJourneyImg from "../assets/images/milestone-journey.svg";

import memoryPhoto1 from "../assets/photos/memory-1.jpg";
import memoryPhoto2 from "../assets/photos/memory-2.jpg";
import memoryPhoto3 from "../assets/photos/memory-3.jpg";

import specialSongMp3 from "../assets/audio/special-song.mp3";

export const loveStoryConfig = {
  // --------------------------------------------------------------------------
  // 1. NAMES & TITLE (Edit these!)
  // --------------------------------------------------------------------------
  couple: {
    herName: "Chinki",
    myName: "Sugla",
    milestoneTag: "Happy 1 Month Together ❤️",
    websiteTitle: "A Little World For You, Chinki ❤️",
  },

  // --------------------------------------------------------------------------
  // 2. CINEMATIC OPENING SCREEN
  // --------------------------------------------------------------------------
  intro: {
    eyebrow: "One Magical Month With [HER NAME]",
    heading: "A Little World Made Just For You",
    subtext:
      "Celebrating our first month together, take a deep breath and step inside.",
    buttonText: "Open Your Surprise ❤️",
  },

  // --------------------------------------------------------------------------
  // 3. HERO SECTION
  // --------------------------------------------------------------------------
  hero: {
    badge: "",
    heading: "Every Love Story Is Beautiful, But Ours Is My Favourite.",
    subtitle: "I made something special for you.",
    scrollHint: "",
  },

  // --------------------------------------------------------------------------
  // 4. OUR STORY — EDITABLE 1-MONTH TIMELINE MILESTONES
  // --------------------------------------------------------------------------
  storySection: {
    eyebrow: "Our First Month",
    heading: "Our Story",
    subtitle:
      "It has only been one month, yet every moment with you already feels like my favourite chapter.",
    milestones: [
      {
        id: "day-we-met",
        title: "The day we met.",
        date: "Day One",
        location: "",
        tag: "Chapter I",
        description:
          "I didn't know yet that a single day was quietly becoming the turning point of my whole life. Nii soche the kii ek junior ko date karenge.",
        image: milestoneMetImg,
        imageAlt: "Romantic illustration of two paths crossing beneath golden blossoms",
      },
      {
        id: "first-conversation",
        title: "Our first conversation.",
        date: "The First Spark",
        location: "Lost in words",
        tag: "Chapter II",
        description:
          "Minutes turned into hours without either of us noticing. Talking to you felt effortless, like my heart had finally found the language it was always trying to speak.",
        image: milestoneTalkImg,
        imageAlt: "Illustration of two phones connected by golden soundwaves and a glowing heart",
      },
      {
        id: "favourite-memory",
        title: "My favourite memory.",
        date: "Golden Moments",
        location: "Just the two of us",
        tag: "Chapter III",
        description:
          "If I could freeze one moment from this past month and live inside it forever, it would be sitting in the parks or lake and watching you smile.",
        image: milestoneMemoryImg,
        imageAlt: "Illustration of a glowing sunset silhouette beneath floating rose petals",
      },
      {
        id: "became-special",
        title: "The moment you became special.",
        date: "Somewhere Between Smiles",
        location: "Quietly in my heart",
        tag: "Chapter IV",
        description:
          "It wasn't one grand movie scene, it was every tiny kindness, every late-night text, late-night walk, your eyes, hair, lips, the way you talk and of course your accent, the unmistakable warmth that only you bring into my life.",
        image: milestoneSpecialImg,
        imageAlt: "Illustration of a glowing golden heart surrounded by soft blush roses",
      },
      {
        id: "journey-together",
        title: "Our journey together.",
        date: "One Month Complete ❤️",
        location: "And forever to go",
        tag: "Chapter V",
        description:
          "Thirty days of laughter, sweet talks, and falling deeper for you, [HER NAME]. 1 month together, and the best chapters are still ahead.",
        image: milestoneJourneyImg,
        imageAlt: "Illustration of a starry champagne sky over a peaceful horizon",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. OUR MEMORIES — 2 TO 3 PHOTO GALLERY
  //    Drop your 2-3 photos into "public/photos/" and update the paths below!
  // --------------------------------------------------------------------------
  memoriesSection: {
    eyebrow: "Our First Month In Frames",
    heading: "Our Memories",
    subtitle: "",
    photos: [
      {
        id: "mem-1",
        src: memoryPhoto1,
        alt: "Sugla and Chinki standing face to face by the calm lakeside",
        caption: "Humari pehli trip ❤️",
        date: "Month One • Memory I",
      },
      {
        id: "mem-2",
        src: memoryPhoto2,
        alt: "Sugla giving Chinki a sweet forehead kiss by the water",
        caption: "Ek pyaara sa forehead kiss ✨",
        date: "Month One • Memory II",
      },
      {
        id: "mem-3",
        src: memoryPhoto3,
        alt: "Chinki gently resting her hand on Sugla's cheek",
        caption: "Tumhara saath, mera sukoon 💛",
        date: "Month One • Memory III",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. INTERACTIVE LOVE LETTER
  // --------------------------------------------------------------------------
  loveLetter: {
    eyebrow: "Sealed With Love",
    heading: "A Letter For You",
    envelopePrompt: "Someone has written something for you.",
    buttonText: "Open My Letter 💌",
    closeButtonText: "Fold Letter Back",
    greeting: "Chinki jiii,",
    paragraphs: [
      "I don't know how, but I am in love with you. I don't know how to write a love letter, but hum try kar rahe hai.",
      "Chinki, I love you, I need you, and I respect you. I don't know how and when, but tum meri life ka ek bahut beautiful part ban gayi ho. I don't know what the future holds for us, but ek baat zaroor jaanta hoon ki main tumhare saath bahut saari beautiful memories banana chahta hoon.",
      "I want to be there for your happy days, your difficult days, your silly moments, and everything in between. Main promise nahi karunga ki har din perfect hoga, but I'll always try to make you feel loved, valued, and special. I will try kii hum kabhi toxic boyfriend naa bane.",
      "And thank you so much for coming into my life and making ordinary days feel a little more beautiful. ❤️",
    ],
    closing: "Forever and always,",
    signature: "Your [MY NAME]",
    postscript: "",
  },

  // --------------------------------------------------------------------------
  // 7. OPEN WHEN... LITTLE NOTES FOR ANY MOMENT (Editable!)
  // --------------------------------------------------------------------------
  openWhenSection: {
    eyebrow: "",
    heading: "Open When You Need Me",
    subtitle:
      "Tumhare liye 6 chhote-chhote promises aur pyaare notes, [HER NAME], jab dil kare tab tap karke padh lena.",
    notes: [
      {
        id: "miss-me",
        prompt: "Open when you miss me",
        tag: "Jab Yaad Aaye",
        message:
          "Call kar liyo chup chap, nii uthaya tooo ankh band kar diyo aur humko yaad kar liyo, kya baat karte the, kitna sarmate the. ❤️",
      },
      {
        id: "long-day",
        prompt: "Open when you've had a long day",
        tag: "Thakan Bhula Do",
        message:
          "Call kar le mere ko aur sab baat bata de kaisa raha pura din, thoda dimag shant rahega, aur sab kuch batana hai. ❤️",
      },
      {
        id: "need-smile",
        prompt: "Open when you need a smile",
        tag: "Chhoti Si Smile",
        message:
          "Bas itna yaad rakhna ki tumhari hasi meri duniya ki sabse pyaari aawaaz hai, aur tumhe khush dekh kar mera har bura din theek ho jaata hai. Ab hass de bebe 😊",
      },
      {
        id: "cant-sleep",
        prompt: "Open when you can't sleep",
        tag: "Neend Na Aaye Toh",
        message:
          "Neend nii aaraha hai bebe, bs itna yaad rakhna, tum safe ho, tum bahut special ho, aur kahin na kahin tumhara [MY NAME] abhi bhi tumhe soch kar muskura raha hoga. 🌙",
      },
      {
        id: "proud",
        prompt: "Open when you doubt yourself",
        tag: "Hamesha Yaad Rakhna",
        message:
          "Kaash tum khud ko meri nazaron se dekh paati, itni pyaari, strong, aur pure heart wali. Kabhi mat bhoolna ki tum kitni special ho.",
      },
      {
        id: "our-future",
        prompt: "Open when you think about our future",
        tag: "Humara Kal ✨",
        message:
          "Abhi too start hai bebe! Abhi toh tumhare saath bahut saari trips, late-night baatein, silly moments aur pyaari yaadein banani hain, jyada niii sochna hai, BGMI khelte rehna hai! ❤️",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. A SPECIAL SONG FOR A SPECIAL LADY
  //    Put your MP3 in "public/audio/special-song.mp3" and set:
  //    audioSrc: "/audio/special-song.mp3"
  // --------------------------------------------------------------------------
  specialSong: {
    title: "A Thousand Years (Instrumental)",
    artist: "A Special Song For [HER NAME]",
    autoPlayAfterIntro: true,
    audioSrc: specialSongMp3,
  },

  // --------------------------------------------------------------------------
  // 9. THE SECRET SURPRISE
  // --------------------------------------------------------------------------
  secretSurprise: {
    eyebrow: "Shh... Look Closely",
    hintText: "There is one tiny glowing secret waiting here for you.",
    buttonAriaLabel: "Reveal the secret romantic message",
    revealLead: "There's something I've wanted to tell you...",
    revealMessage:
      "Pata niii chala kaise yaar, ye ek mahina kaisa nikal gya. Ab toh meri subah tumhare khayalon se shuru hoti hai aur raat tumhe sochte hue guzar jaati hai. Tumse baat karna, tumhari smile aur tumhara saath, sab kuch itna achha lagne laga hai. Bas aise hi saath rehna, kyunki abhi toh bahut saari yaadein banani hain aur bahut saare beautiful moments jeene hain tumhare saath. I love you so much bebe ❤️",
    revealSignature: "Your [MY NAME] ❤️",
  },

  // --------------------------------------------------------------------------
  // 10. FINAL CINEMATIC SECTION
  // --------------------------------------------------------------------------
  finale: {
    lineOne: "And If I Had To Choose Again,",
    lineTwo: "I'd Still Choose You.",
    signature: "Made with love, just for you. ❤️",
    dedication: "For [HER NAME] • Your [MY NAME] • Happy 1 Month Together ❤️",
  },
};

/**
 * Helper that replaces [HER NAME] and [MY NAME] inside any text string
 * using the values in loveStoryConfig.couple.
 */
export function formatLoveText(text) {
  if (!text || typeof text !== "string") return "";
  const { herName, myName } = loveStoryConfig.couple;
  return text
    .replaceAll("[HER NAME]", herName)
    .replaceAll("[MY NAME]", myName);
}
