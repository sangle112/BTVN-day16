let tableHTML = `<table
      border="1"
      width="100%"
      height="80px"
    >`;
let multiplication = "";
let result;
let output = "";
let tdContent = "";
let maxRow = 4;
let className = `text-center-bold`;
for (let row = 1; row <= maxRow; row++) {
  tableHTML += `<tr>`;
  let maxCol = 10;
  if (row % 2 !== 0) {
    maxCol = row === 1 ? maxCol / 2 : maxCol;
    for (let col = row === 1 ? 1 : 6; col <= maxCol; col++) {
      multiplication = `${col}`;
      tableHTML += `<td class = ${className}>${multiplication}</td>`;
    }
  } else {
    maxCol = row === 2 ? maxCol / 2 : maxCol;
    for (let col = row === 2 ? 1 : 6; col <= maxCol; col++) {
      tdContent = "";
      for (let i = 1; i <= 10; i++) {
        result = col * i;
        output = `${col} x ${i} = ${result}<br>`;
        tdContent += `${output}`;
      }
      tableHTML += `<td>${tdContent}</td>`;
    }
  }

  tableHTML += `</tr>`;
}
tableHTML += `</table>`;

document.body.innerHTML = tableHTML;
