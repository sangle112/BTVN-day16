function squareNumber(n) {
  let result = "";
  let tmp;
  for (let i = 1; i <= n; i++) {
    if (i % 1 === 0) {
      if (i <= 1) {
        result += `${i}`;
        continue;
      } else {
        tmp = i ** 2;
      }
      if (tmp <= n) {
        result += `,${tmp}`;
      }
    }
  }
  return `Số chính phương từ 1 đến ${n} là: ${result}`;
}
console.log(squareNumber(50));
