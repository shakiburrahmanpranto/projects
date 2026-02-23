const lyrics =
  "tumi bondhu kala pakhi ami jeno ki. ami jeno ki. tomai vulte parini";
//console.log(lyrics);
const parts = lyrics.split(" ");
const sentences = lyrics.split(".");
const chars = lyrics.split("");
//console.log(sentences);
//console.log(parts);
//console.log(chars);

const partial = lyrics.slice(5, 9);
//console.log(partial);

const lines = [
  "Tumi bondhu kala pakhi ami jeno ki",
  "Ami jeno ki",
  "Tomai vulte parini",
];

const newSong = lines.join(". ");
console.log(newSong);
