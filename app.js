const myAge = 41; // Output: 41
let earlyYears = 2; // Output: 2
earlyYears = earlyYears * 10.5;
let laterYears = myAge - 2; // Removes early years which is 2 years
laterYears = laterYears * 4; // Multiplies later years by 4 to account for dog years
console.log(earlyYears);
console.log(laterYears);
let myAgeInDogYears = earlyYears + laterYears; // Combines early years and long years to find total age in dog years
console.log(myAgeInDogYears);
let myName = `Jennifer`.toLowerCase(); // sets name but changes it to be all lower case
console.log(myName);
console.log(`My name is ` + myName + `. I am ` + myAge + ` years old in human years, which is ` + myAgeInDogYears + ` years old in dog years.`); // Output: My name is jennifer. I am 41 years old in human years, which is 177 years old in dog years.
