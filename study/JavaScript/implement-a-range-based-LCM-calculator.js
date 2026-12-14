
function smallestCommons(arr) {
  // Organiza os números em ordem crescente
  const min = Math.min(...arr);
  const max = Math.max(...arr);

  // Calcula o MDC usando o algoritmo de Euclides
  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  // Calcula o MMC de dois números
  function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
  }

  // Calcula o MMC de todos os números do intervalo
  let result = min;

  for (let i = min + 1; i <= max; i++) {
    result = lcm(result, i);
  }

  return result;
}

console.log(smallestCommons([1, 5]));  // 60
console.log(smallestCommons([5, 1]));  // 60
console.log(smallestCommons([2, 10])); // 2520
console.log(smallestCommons([1, 13])); // 360360
console.log(smallestCommons([23, 18])); // 6056820
