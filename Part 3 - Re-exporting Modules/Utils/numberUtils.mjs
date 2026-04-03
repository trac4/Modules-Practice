//basic add and multiply functions that accept an unlimited number of arguments
export function add(...nums) {
    return nums.reduce((result, nextNum) => result + nextNum);
}
export function multiply(...nums) {
    return nums.reduce((result, nextNum) => result * nextNum);
}

export function factorial(num) {
    let result = 1;
    if (!Number.isInteger(num)) return console.error('INVALID INPUT');
    if (num < 2) {return result;} else {
    for(let i = 2; i <= num; i++) {
        result*=i;
    }
    return result;
    }
}

export function areaFinder(base, height, shape) {
    let area;
    switch(shape) {
        case 'triangle':
            area = 0.5 * base * height;
            break;
        case 'rectangle':
        case 'parallelogram':
            area = base * height;
            break;
    }
    return area;
}