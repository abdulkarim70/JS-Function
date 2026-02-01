/// Objective , write a function to give me the sum of all numbers in an array
/// step 1.declare a function
//// call check wheather the function is called properly
///set a parameter
///pass the paramater in proper format
/// do the function task step by step
function sumOfNumber (numbers){
    let sum =0;
for(const number of numbers){
    
    console.log(number);
    sum=sum+number;
    
}
return sum;
}
const num = [45,47,24,54];
const sum =sumOfNumber(num);
console.log('some of number is', sum)