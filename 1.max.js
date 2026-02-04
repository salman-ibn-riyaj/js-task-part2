let disha = 59;
let salman = 79;
if(disha>salman){
    console.log('salman is eat strawberry');
}
else{
    console.log('disha will eat strawberry');
}



function maxNumber(num1, num2){
    if(num1>num2){
        return num1
    }
    else{
        return num2
    }
}
const max = maxNumber(100, 98);
const max1 = maxNumber(99, 58);
const max2 = maxNumber(65, 58);
const ultimatemax = maxNumber(max1, max2);
console.log('The max no is : ', ultimatemax);
console.log('The max no is : ',max);