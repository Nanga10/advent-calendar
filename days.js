/*
 * ✏️ Personalise here!
 * `to`   – her name or your nickname for her (shown at the top of the page)
 * `from` – your name (signed on the Christmas Eve note)
 */
const CONFIG = {
  to: "My Love",
  from: "Nanga",
};

/*
 * What's behind each door.
 *
 * type:
 *   "message"   – title + body
 *   "journal"   – title + body, plus a writing space (her answer is saved on her device)
 *   "joke"/"reveal" – `answer` is revealed on click
 *   "checklist" – tick-boxes (`items`)
 *   "coupon"    – a love coupon she can redeem (`coupon`)
 * Optional: `tag` (small label above the title), `signed: true`, `confetti: true`
 */
const DAYS = [
  { day: 1,  emoji: "❤️", type: "message", title: "A little reminder",
    body: "You are capable of amazing things. Never underestimate what you can achieve when you believe in yourself. Keep dreaming big." },

  { day: 2,  emoji: "🎅", type: "message", tag: "Did you know?", title: "Christmas Trivia",
    body: "Jingle Bells wasn't originally a Christmas song! It was published in 1857 as The One Horse Open Sleigh and was associated with Thanksgiving." },

  { day: 3,  emoji: "✍️", type: "journal", title: "Journal Time",
    body: "Write down three things you're grateful for and three things you're proud of yourself for this year." },

  { day: 4,  emoji: "🌍", type: "journal", title: "Your next adventure",
    body: "If you could travel anywhere in the world next year, where would you go and why?" },

  { day: 5,  emoji: "💪", type: "message", title: "A little challenge",
    body: "Do one thing today that your future self will thank you for. Small actions create big changes." },

  { day: 6,  emoji: "🦌", type: "message", tag: "Did you know?", title: "Christmas Trivia",
    body: "Rudolph wasn't always part of Christmas! He was created in 1939 by Robert L. May for a department store Christmas promotional booklet." },

  { day: 7,  emoji: "✨", type: "journal", title: "Dream BIG",
    body: "Write down your biggest dream. Don't worry about how unrealistic it sounds. Every great achievement starts with an idea." },

  { day: 8,  emoji: "❤️", type: "message", title: "Something I admire about you",
    body: "One thing I admire about you is your ability to reset. No matter what life throws your way, you find a way to regroup, refocus and keep moving forward. Never underestimate that quality in yourself." },

  { day: 9,  emoji: "🎄", type: "journal", title: "New traditions",
    body: "What's one Christmas tradition you'd love us to start together? Something we can look forward to every year." },

  { day: 10, emoji: "🪞", type: "journal", title: "Self-reflection",
    body: "What's one thing you've learned about yourself this year that you didn't know before?" },

  { day: 11, emoji: "🏃", type: "message", title: "Move your body",
    body: "Get outside, move your body and give yourself some time away from screens. Your mind deserves a little fresh air too." },

  { day: 12, emoji: "🎁", type: "message", title: "Halfway there!",
    body: "Take a moment to appreciate how far you've come. Sometimes we're so busy thinking about where we're going that we forget to appreciate how far we've travelled." },

  { day: 13, emoji: "☀️", type: "journal", title: "A little gratitude",
    body: "Write down five things that make your life a little brighter. Don't overlook the little things." },

  { day: 14, emoji: "💌", type: "message", title: "Open when you need it",
    body: "A bad day doesn't mean a bad life. You're allowed to have difficult days, change direction and start again. Tomorrow is another opportunity." },

  { day: 15, emoji: "🎅", type: "journal", title: "Christmas bucket list",
    body: "Name three things you'd love to experience before the end of the year. Make time for the things that make life exciting!" },

  { day: 16, emoji: "🧠", type: "message", title: "A little wisdom",
    body: "You don't need to be the smartest person in the room. Just be the person willing to keep learning. Curiosity will take you places." },

  { day: 17, emoji: "📸", type: "journal", title: "Our favourite memories",
    body: "What's been your favourite memory of us this year? What's one moment you'd love to relive?" },

  { day: 18, emoji: "🚀", type: "message", title: "Learn something new",
    body: "Spend 30 minutes learning something you've always been curious about. Never stop being a student of life." },

  { day: 19, emoji: "✍️", type: "journal", title: "A letter to future you",
    body: "Write a letter to yourself to open next Christmas. Where do you hope to be? What do you hope to have achieved? What kind of person do you hope to become?" },

  { day: 20, emoji: "🧘", type: "message", title: "Permission to rest",
    body: "You don't have to earn your rest. Slow down, recharge and enjoy the moment. Life isn't just about the next milestone." },

  { day: 21, emoji: "❤️", type: "message", title: "Spread a little kindness",
    body: "Do something kind for someone today without expecting anything in return. A little kindness can go a long way." },

  { day: 22, emoji: "🥂", type: "journal", title: "Our future",
    body: "What's one big adventure you'd love us to go on together next year? Let's put it on the bucket list!" },

  { day: 23, emoji: "✨", type: "message", title: "Keep going",
    body: "Keep showing up for yourself. The life you want is built through the little things you do consistently. Trust the process and enjoy the journey." },

  { day: 24, emoji: "❤️", type: "message", title: "Merry Christmas!",
    body: "My favourite part of this year is getting to share it with you. I hope this little calendar has reminded you to dream, laugh, learn, appreciate the little things and most importantly, enjoy life.\n\nHere's to more memories, more adventures, more growth and many more Christmases together.\n\nMerry Christmas! ❤️",
    signed: true, confetti: true },
];
