function add (price1, price2){
    const total = price1+price2;
    return total;
}
const bill =add(10,15);
console.log(bill);
function add2(price1,price2){
    return price1+price2;
}
const net = add(20,45);
console.log(net,bill)
function doMath(num1, num2){
    const sum = num1+num2;
    const diff =num1-num2;
    const multiply =sum*diff;
    const result =multiply/2;
    return result;
}
const result = doMath(50,5);
console.log(result)
