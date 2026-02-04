let heights = [65,66,67,68,69,70,71,72,64,63,62,61,60];


function tallest(numbers){
    // console.log(numbers);
    let max = heights[0];
    for(let num of numbers){
        // console.log(num);
        if(num>max){
            max = num;
        }
    }
    return max;
}

const max = tallest(heights);
console.log("the tallest men:", max);


// smaller challenge:

function smallerHeight(array){
    // console.log(array);
    let min = heights[0];
    for(const number of array){
        // console.log(number);
        if(number<min){
            min = number;
        }
    }
    return min;
}

const min = smallerHeight(heights);
console.log('the smaller men is:', min);