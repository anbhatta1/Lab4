function makeSquare() {
  return function(num) {
    return num * num;
  };
}

const square = makeSquare();

function showSquare() {
  let input = parseFloat(document.getElementById("numberInput").value);
  let output = document.getElementById("output");

  if (!isNaN(input)) {
    let result = square(input);
    output.innerHTML = `<p><b>Square of ${input} is ${result}</b></p>`;
  } else {
    output.textContent = "Please enter a valid number.";
  }
}
