function diffArray(arr1, arr2) {
  const firstDifference = arr1.filter(item => !arr2.includes(item));
  const secondDifference = arr2.filter(item => !arr1.includes(item));

  return firstDifference.concat(secondDifference);
}

console.log(diffArray([1, 2, 3], [2, 3, 4])); // Output: [1, 4]  