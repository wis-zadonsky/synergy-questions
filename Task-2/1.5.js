function printDigitalDate(day, month, year) {
    const d = String(day).padStart(2, '0');
    const m = String(month).padStart(2, '0');
    const y = String(year).padStart(4, '0');
    
    const dateString = `${d} ${m} ${y}`;

    const font = {
        '0': [' *** ', '*   *', '*   *', '*   *', ' *** '],
        '1': ['  *  ', ' **  ', '  *  ', '  *  ', ' *** '],
        '2': [' *** ', '*   *', '  ** ', ' *   ', '*****'],
        '3': ['***  ', '   * ', ' **  ', '   * ', '***  '],
        '4': ['*   *', '*   *', '*****', '    *', '    *'],
        '5': ['*****', '*    ', '**** ', '    *', '**** '],
        '6': [' *** ', '*    ', '**** ', '*   *', ' *** '],
        '7': ['*****', '   * ', '  *  ', ' *   ', ' *   '],
        '8': [' *** ', '*   *', ' *** ', '*   *', ' *** '],
        '9': [' *** ', '*   *', ' ****', '    *', ' *** '],
        ' ': ['   ', '   ', '   ', '   ', '   '] 
    };

    for (let row = 0; row < 5; row++) {
        let line = '';
        
        for (let char of dateString) {
            if (font[char]) {
                line += font[char][row] + '  ';
            }
        }
        console.log(line);
    }
}

printDigitalDate(22, 10, 2002);
