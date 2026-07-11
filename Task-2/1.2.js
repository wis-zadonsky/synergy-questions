function getDayOfWeek(day, month, year) {
    const days = [
        'Воскресенье', 
        'Понедельник', 
        'Вторник', 
        'Среда', 
        'Четверг', 
        'Пятница', 
        'Суббота'
    ];
    
    const date = new Date(year, month - 1, day);
    
    return days[date.getDay()];
}

console.log(getDayOfWeek(15, 10, 1995));