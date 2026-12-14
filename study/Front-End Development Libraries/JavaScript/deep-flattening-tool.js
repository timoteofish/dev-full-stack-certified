
function steamrollArray(arr) {
  let flattened = [];

  for (let element of arr) {
    if (Array.isArray(element)) {
      flattened.push(...steamrollArray(element));
    } else {
      flattened.push(element);
    }
  }

  return flattened;
}

console.log(steamrollArray([1, [2], [3, [[4]]]])); // [1, 2, 3, 4]