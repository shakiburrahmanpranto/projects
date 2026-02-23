const lyrics = "tumi bondhu kala pakhi ami jeno ki";

const searchString = "Pakhi";
//const doesExist = lyrics.includes("pakhi");
//console.log(doesExist);

//const doesExists = lyrics.includes("Pakhi");

//const doesExists = lyrics.includes(searchString);

//console.log(doesExists);

//--------------------------------
//
//indexOf

console.log(lyrics.indexOf("kala"));
console.log(lyrics.indexOf("lajkakla"));

if (lyrics.indexOf("kala") !== -1) {
  console.log("does exist inside the string");
} else {
  console.log("cannot find it");
}

//_-----------------------------------

//startsWith
console.log(lyrics.startsWith("tumi"));

//endsWith
console.log(lyrics.endsWith("kala"));
