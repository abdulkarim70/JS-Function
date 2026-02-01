/// for a given string tell me wheather it has even number of character or not
function evenSizeString (str){
   const size =str.length
    console.log(str,size);
    if(size%2===0){
        console.log('Even Size');
        return true;
    }
    else{
        console.log('odd size');
        return false;
    }
}
// evenSizeString('Dhaka');
// evenSizeString('faka');
function doubleOrTriple( number, doDouble){
if(doDouble===true){
    const result = number*2;
    return result;
}
else {
    const result =number*3;
    return result;
}
}
// console.log(doubleOrTriple(5,true))
// console.log(doubleOrTriple(5,false))
function numbersOfElement( numbers){
    const len= numbers.length;
    return len;
    
}
// numbersOfElement([12,54,58,47,85,41,65,98]);
function getAge (person){
    const age = person.age;  //object
    return age;
}
