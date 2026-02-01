function isEven (number){
    if(number%2===0){
        return true;
    }
    else{
        return false;
    }
}
const result = isEven(10);
console.log('This is an even Number', result);
console.log(isEven(5));
console.log(isEven(20));
function isOdd(number){
    if(number%2===1){
        return true
    }
    return false
}
const odd = isOdd(12);
console.log('this is a odd number',odd);// by declaring a variable
console.log(isOdd(21)); //different way
console.log(isOdd(50));// different