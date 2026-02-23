function minInArray(numbers) {
  let smallest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    const index = i;
    const element = numbers[index];
    if (element < smallest) {
      smallest = element;
    }
  }
  return smallest;
}

const heights = [167, 190, 120, 165, 137];
const smallest = minInArray(heights);
console.log("smallest person is :  ", smallest);
