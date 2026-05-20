// DATE

const dayElement = document.getElementById("day");
const monthElement = document.getElementById("month");

const today = new Date();

const months = [
  "JAN", "FEB", "MAR", "APR",
  "MAY", "JUN", "JUL", "AUG",
  "SEP", "OCT", "NOV", "DEC"
];

dayElement.innerHTML = today.getDate();
monthElement.innerHTML = months[today.getMonth()];

// QUOTES + CHARACTERS

const animeData = [

  {
    character: "Luffy",
    image: "images/luffy.jpg",
    quote: "I'd share my last piece of meat with you. That's basically marriage."
  },

  {
    character: "Zoro",
    image: "images/zoro.jpg",
    quote: "Even Zoro couldn't get as lost as I am in your eyes."
  },

  {
    character: "Sanji",
    image: "images/sanji.jpg",
    quote: "I’d cook for you even after a 12-hour boss fight."
  },

  {
    character: "Nami",
    image: "images/nami.jpg",
    quote: "You stole my heart harder than Nami steals wallets."
  },

  {
    character: "Chopper",
    image: "images/chopper.jpg",
    quote: "You make my heart do emergency medical situations."
  },

  {
    character: "Robin",
    image: "images/robin.jpg",
    quote: "I'd read all the poneglyphs just to learn your love language."
  },

  {
    character: "Ace",
    image: "images/ace.jpg",
    quote: "You're hotter than my flame-flame fruit."
  },

  {
    character: "Zoro",
    image: "images/zoro2.jpg",
    quote: "Diagnosis: hopelessly in love with you."
  },

  {
    character: "Usopp",
    image: "images/usopp.jpg",
    quote: "I may exaggerate a lot, but your beauty is not one of them."
  },

  {
    character: "Brook",
    image: "images/brook.jpg",
    quote: "You took my heart... oh wait, I don't have one. YOHOHOHO."
  },

  {
    character: "Luffy",
    image: "images/luffy2.jpg",
    quote: "You’re my real One Piece."
  },

  {
    character: "Sanji",
    image: "images/sanji.jpg",
    quote: "You're the secret ingredient in my happiness recipe."
  },

  {
    character: "Nami",
    image: "images/nami.jpg",
    quote: "I’d survive Grand Line traffic just to see you."
  },

  {
    character: "Zoro",
    image: "images/zoro.jpg",
    quote: "I got lost again... somehow ended up thinking about you."
  },

  {
    character: "Robin",
    image: "images/robin.jpg",
    quote: "History says true treasures are rare. Then I found you."
  },

  {
    character: "Ace",
    image: "images/ace.jpg",
    quote: "You're the only person who could stop me mid-meal."
  },

  {
    character: "Chopper",
    image: "images/chopper.jpg",
    quote: "My prescription says: one hug from you daily."
  },

  {
    character: "zoro",
    image: "images/zoro2.jpg",
    quote: "My heartbeat becomes illegal around you."
  },

  {
    character: "Brook",
    image: "images/brook.jpg",
    quote: "Can I see your panties? Just kidding. Unless..."
  },

  {
    character: "Usopp",
    image: "images/usopp.jpg",
    quote: "I defeated 700 pirates today. Still scared to text you first."
  },

  {
    character: "Luffy",
    image: "images/luffy.jpg",
    quote: "Adventure is cool, but staying with you sounds better."
  },

  {
    character: "Sanji",
    image: "images/sanji.jpg",
    quote: "You’re prettier than every All Blue theory combined."
  },

  {
    character: "Nami",
    image: "images/nami.jpg",
    quote: "You're worth more than all the treasure in One Piece."
  },

  {
    character: "Zoro",
    image: "images/zoro.jpg",
    quote: "I’d fight Mihawk again if it made you smile."
  },

  {
    character: "Robin",
    image: "images/robin.jpg",
    quote: "You’re the calm chapter in my chaotic story."
  },

  {
    character: "Ace",
    image: "images/ace.jpg",
    quote: "You're the only fire I don't mind getting burned by."
  },

  {
    character: "Law",
    image: "images/law.jpg",
    quote: "Room: created space for only me and you."
  },

  {
    character: "Chopper",
    image: "images/chopper.jpg",
    quote: "Stop being cute. My doctor brain can't handle this."
  },

  {
    character: "Brook",
    image: "images/brook.jpg",
    quote: "Even without eyes, I can clearly see I like you."
  },

  {
    character: "Usopp",
    image: "images/usopp.jpg",
    quote: "Legend says I’m brave. Then why do I panic when you reply fast?"
  }

];

// CHANGE DAILY

const dayNumber = today.getDate();

let selected = animeData[dayNumber % animeData.length];

// Override quote for the 3rd of every month
if (dayNumber === 3) {
  selected = {
    character: selected.character,
    image: selected.image,
    quote: "Happy anniversary my love!"
  };
}

// UPDATE UI

document.getElementById("quote").innerHTML =
`"${selected.quote}"`;

document.getElementById("character-name").innerHTML =
`— ${selected.character}`;

document.getElementById("character-img").src =
selected.image;