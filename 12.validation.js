function multiply(num1, num2){
    if(typeof num1!=='number' || typeof num2!=='number'){
        return 'please provide a number.'
    }
    const mult = num1 * num2;
    return mult;
}

const result = multiply('5', 5);
console.log(result);


// String validation:


function fullName(first, second){
    if(typeof first!=='string'){
        return 'please provide a value';
    }
    else if(typeof second!=='string'){
        return 'second should be a text'
    }
    const full = first + ' ' + second;
    return full;
}


const output = fullName('salman', 5);
console.log(output);


// If Argument is an object:

function productPrice(object){
    if(typeof object!=='object'){
        return 'Please provide an object.'
    }
    const price = object.price;
    return price;
}


const tellMe = productPrice(5);
console.log(tellMe);

// In Case of an Array;

function getArray(array){
    if(Array.isArray(array)!==true){
        return 'please provide an array.'
    }
    const expectedNumber = array[1];
    return expectedNumber;
}


const numbers = getArray(5);
console.log(numbers);