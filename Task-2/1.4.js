function getAge(day, month, year) {
    const today = new Date();
    
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();
    
    let age = currentYear - year;
    
    if (currentMonth < month || (currentMonth === month && currentDay < day)) {
        age--;
    }
    
    return age;
}

console.log(getAge(15, 10, 1995));