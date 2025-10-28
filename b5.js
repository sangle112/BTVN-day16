function numberChangeString(m) {
  switch (m) {
    case 0:
      return "không";

    case 1:
      return "một";

    case 2:
      return "hai";

    case 3:
      return "ba";

    case 4:
      return "bốn";

    case 5:
      return "năm";

    case 6:
      return "sáu";

    case 7:
      return "bảy";

    case 8:
      return "tám";

    case 9:
      return "chín";
  }
}

function unitToString(count) {
  switch (count) {
    case 2:
      return " mươi ";
    case 3:
      return " trăm ";
    case 4:
      return "ngàn ";
    default:
      return "";
  }
}
function changeUnit(n) {
  let unit = n % 10;
  let result;
  if (n < 10) {
    result = unit !== 0 ? `${numberChangeString(unit)}` : `không`;
    return result;
  }
  switch (unit) {
    case 0:
      return n % 10 === 0 ? "" : `mươi`;
    case 1:
      return n === 11 ? `một` : `mốt`;
    case 4:
      return n === 14 ? `bốn` : `tư`;
    case 5:
      return `lăm`;
    default:
      return `${numberChangeString(unit)}`;
  }
}
function changeDozen(n) {
  let unit = n % 10;
  let count = 2;
  let result;
  let dozen = (n - unit) / 10;

  if (n < 100) {
    if (dozen === 1) {
      return `mười `;
    }
    result =
      dozen !== 0 ? `${numberChangeString(dozen)}${unitToString(count)}` : ``;
    return result;
  }
}
function changeHundred(n) {
  let dozen = n % 100;
  let count = 3;
  let result;
  let hundred = (n - dozen) / 100;
  result = `${numberChangeString(hundred)}${unitToString(count)}`;
  return result;
}

function changeThousand(n) {
  let hundred = n % 1000;
  let count = 4;
  let result;
  let thousand = (n - hundred) / 1000;
  result = `${numberChangeString(thousand)} ${unitToString(count)}`;
  return result;
}

function numberToString(n) {
  console.log(n);
  let result = ``;
  let thousand = ``;
  let hundred = ``;
  let dozen = ``;
  let unit = ``;
  if (n < 0 || n > 9999) {
    return `Số ${n} không thỏa mãn điều kiện`;
  }
  if (n === 0) {
    return `không`;
  }
  if (n % 1000 === 0) {
    return (thousand = `${changeThousand(n)}`);
  }
  if (n > 1000) {
    thousand = `${changeThousand(n)}`;
    n = n % 1000;
    hundred = `${changeHundred(n)}`;
    if (n % 100 === 0) {
      return (result = `${thousand}${hundred}`);
    }
    n = n % 100;
    dozen = `${changeDozen(n)}`;
    if (n < 10 && hundred !== "") {
      dozen = `lẻ `;
      unit = `${changeUnit(n)}`;
    } else {
      unit = `${changeUnit(n)}`;
    }
    result = `${thousand}${hundred}${dozen}${unit}`;
    return result;
  }
  if (n % 100 === 0) {
    return (hundred = `${changeHundred(n)}`);
  }
  if (n > 100) {
    hundred = `${changeHundred(n)}`;
    n = n % 100;
    console.log(n);
    dozen = `${changeDozen(n)}`;
    if (n < 10) {
      dozen = `lẻ `;
      unit = `${changeUnit(n)}`;
    } else {
      unit = `${changeUnit(n)}`;
    }
    result = `${hundred}${dozen}${unit}`;
    return result;
  }
  if (n > 10) {
    dozen = `${changeDozen(n)}`;
    unit = `${changeUnit(n)}`;
    result = `${dozen}${unit}`;
    return result;
  }
  if (n % 10 === 0) {
    return (dozen = `${changeDozen(n)}`);
  }
  if (n < 10) {
    return (unit = `${changeUnit(n)}`);
  }
}
console.log(numberToString(8386));
