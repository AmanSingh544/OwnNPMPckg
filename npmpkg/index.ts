export function checkEvenOdd(num: number): String {
    if(isNaN(num)) {
        return "Not a number. Please enter a valid number";
    }
    if(num % 2 === 0) {
        return `${num} is Even`;
    }
    return `${num} is Odd`;
}
