/*function reverseString(text) {
  for (let i = 0; i < text.length; i++) {
    const element = text[i];
    console.log(element);
  }
}

const myString = " My name is pranto";
const reversed = reverseString(myString);*/

//--------------------------------
//reversed

/*function reverseString(text) {
  //for (let i = 0; i < text.length; i++) {}
  for (let i = text.length - 1; i >= 0; i--) {
    const element = text[i];
    console.log(element);
  }
}

const myString = " My name is pranto";
const reversed = reverseString(myString);*/

///--------

function reverseString(text) {
  //for (let i = 0; i < text.length; i++) {}
  let reversed = " ";
  for (let i = text.length - 1; i >= 0; i--) {
    const element = text[i];
    reversed = reversed + element;
    console.log(element, reversed);
  }
}

const myString = " My name is pranto";
const reversed = reverseString(myString);
console.log("reversed output : ", reversed);
