jim = 5563764786;
tim = 854656176879674858756;
kim = 9545681687487967;

if (jim > tim && jim > kim) {
    console.log('Jim is the boss.')
}
if (tim > jim && tim > kim) {
    console.log('Tim is the boss.')
}
else {
    console.log('Kim is the boss.')
}



// same thing declaring function:
function maxThree(num1, num2, num3){
    if(num1>num2 && num1>num3){
        return num1;
    }
    else if(num2>num1 && num2>num3){
        return num2;
    }
    else{
        return num3;
    }
}

const biggerNumber = maxThree(56, 66, 77);
console.log(biggerNumber);



// using max function
const max = Math.max(12,13,14,15,16,19,20);
console.log('The max no. is :', max);
