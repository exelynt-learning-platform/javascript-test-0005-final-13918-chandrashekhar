let n = 5;

for (let i = 0; i < n; i++) {
  let row = "";

  // leading spaces
  for (let s = 0; s < i; s++) {
    row += " ";
  }

  // numbers
  let num = n - i;
  for (let j = 0; j < num; j++) {
    if (j === 0 || j === num - 1) {
      row += "1 ";
    } else {
      row += (num - j) + " ";
    }
  }

  console.log(row.trim());
}