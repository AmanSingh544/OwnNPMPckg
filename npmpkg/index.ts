export function checkEvenOdd(num: number): String {
    if(isNaN(num)) {
        return "Not a number";
    }
    if(num % 2 === 0) {
        return `${num} is Even`;
    }
    return `${num} is Odd`;
}
