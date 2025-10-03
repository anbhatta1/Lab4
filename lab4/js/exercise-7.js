function square(num) {
  return function(n) {
    return n * n;
  };
}
let squareIt = square(5);
alert(`The square of 5 is ${squareIt(5)}`);
