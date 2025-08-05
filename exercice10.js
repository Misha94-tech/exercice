function squareDigits(num) {
  // Convert the number to string, split to array of digits
  return Number(
    num
      .toString()
      .split('')
      .map(digit => {
        const n = Number(digit);
        return (n * n).toString();
      })
      .join('')
  );
}
console.log(squareDigits(9119));  
