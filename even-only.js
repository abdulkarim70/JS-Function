/// create a function that will return only even number
/// return the sum of even numbers
function evenNumberOnly(numbers){
let evens=[];
    for( const number of numbers){
        if(number%2===0){
            console.log(number)
            evens.push(number);
        }  
    } 
    return evens
}
const numbers =[2,7,88,47,55,60,62];
// const evens =evenNumberOnly(numbers);
// console.log('even number are', evens);
function sumOfEvenNumbers(numbers){
    let sum=0;
for(const number of numbers){
    if(number%2===0){
        console.log(number);
        sum=sum+number;
    }
    
}
return sum
}
const sum =sumOfEvenNumbers(numbers);
console.log(sum)