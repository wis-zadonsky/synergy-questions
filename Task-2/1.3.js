function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}


console.log(isLeapYear(2002));
console.log(isLeapYear(2007));
console.log(isLeapYear(3002));
console.log(isLeapYear(2026));