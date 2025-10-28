function getTotal(a, b) {
  let evenTotal = 0;
  let oddTotal = 0;
  for (let i = a; i <= b; i++) {
    if (i % 2 === 0) {
      evenTotal += i;
    } else {
      oddTotal += i;
    }
  }
  return `Tổng số lẻ: ${oddTotal}\nTổng số chẵn: ${evenTotal}`;
}
console.log(getTotal(5, 9));
