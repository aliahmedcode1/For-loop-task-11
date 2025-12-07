const A_both = [24, 53, 78, 91, 12];
let minNum = A_both[0];
let maxNum = A_both[0];

for (let i = 1; i < A_both.length; i++) {
    if (A_both[i] < minNum) {
        minNum = A_both[i];
    }
    if (A_both[i] > maxNum) {
        maxNum = A_both[i];
    }
}

console.log("Array items: " + A_both.join(","));
console.log("The smallest number is " + minNum);
console.log("The largest number is " + maxNum);
