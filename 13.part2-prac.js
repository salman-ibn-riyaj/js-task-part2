// // Task -1:
// // Find the lowest number in the array below.
// // const heights2 = [167, 190, 120, 165, 137];
// const heights2 = [167, 190, 120, 165, 137];

// function findTheLowestNumber(array){
//     // console.log(array);
//     let lowestNumber = array[0];

//     for(const number of array){
//         // console.log(number);
//         if(number < lowestNumber){
//             lowestNumber = number;
//         }
//     }

//     return lowestNumber;
// }


// // const lowestNumber = findTheLowestNumber(heights2);
// // console.log(lowestNumber);

// // Task -2:
// // Find the friend with the smallest name.
// // const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

// const friends = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];


// function smallestNameFind(array){
//     // console.log(array);
//     let smallest = array[0];

//     for(const name of array){
//         // console.log(name);
//         if(name.length < smallest.length){
//             smallest = name;
//         }
//     }

//     return smallest;
// }


// // const smallestName = smallestNameFind(friends);
// // console.log(smallestName);


// // Task-3:
// // Your task is to calculate the total budget required to buy electronics:

// //     laptop = 35000 tk
// //     tablet = 15000 tk
// //     mobile = 20000 tk
// // Write a JavaScript function named calculateElectronicsBudget that takes in the number of laptop, tablets, and mobile and returns the total money required.


// function calculateElectronicsBudget(quantity1, quantity2, quantity3){
//     const laptop = 35000;
//     const tablet = 15000;
//     const mobile = 20000;

//     const laptopTotalPrice = quantity1 * laptop;
//     const tabletTotalPrice = quantity2 * tablet;
//     const mobileTotalPrice = quantity3 * mobile;

//     const totalBudget = laptopTotalPrice + tabletTotalPrice + mobileTotalPrice;

//     return totalBudget;
// }


// const totalBudget = calculateElectronicsBudget(1, 1 ,1);
// console.log(totalBudget);


// just total;
// goes wrong

// function calculateElectronicsBudget(totalBudget){
//     const laptop = 35000;
//     const tablet = 15000;
//     const mobile = 20000;

//     const totalBudget = laptop + tablet + mobile;

//     return totalBudget;
// }


// const totalBudget = calculateElectronicsBudget(totalBudget);
// console.log(totalBudget);



// Task-4:
// You are given an array of phone objects, each containing information about the model, brand, and price. Your task is to write a JavaScript function named findAveragePhonePrice that takes this array as input and returns the average price of phone.

// Input


//     const phones = [
//         { model: "PhoneA", brand: "Iphone", price: 95000 },
//         { model: "PhoneB", brand: "Samsung", price: 40000 },
//         { model: "PhoneC", brand: "Oppo", price: 26000 },
//         { model: "PhoneD", brand: "Nokia", price: 35000 },
//         { model: "PhoneE", brand: "Iphone", price: 105000 },
//         { model: "PhoneF", brand: "HTC", price: 48000 },
//     ];




// const phones = [
//     { model: "PhoneA", brand: "Iphone", price: 95000 },
//     { model: "PhoneB", brand: "Samsung", price: 40000 },
//     { model: "PhoneC", brand: "Oppo", price: 26000 },
//     { model: "PhoneD", brand: "Nokia", price: 35000 },
//     { model: "PhoneE", brand: "Iphone", price: 105000 },
//     { model: "PhoneF", brand: "HTC", price: 48000 },
// ];


// function findAveragePhonePrice(average){

//     // console.log(average);

//     let totalPrice = 0;

//     for(const phone of phones){
//         // console.log(phone);
//         totalPrice = totalPrice + phone.price;
//     }


//     const len = average.length;
//     // console.log(len);

//     const result = totalPrice / len;

//     return result;
// }


// const average = findAveragePhonePrice(phones);
// console.log(average.toFixed(2));


/**
 * Task -5: (Hard)
For each employee their current salary is calculated by multiplying yearly increment with experience then adding the result to the starting salary. Now calculate is the total salary has to be provided by the company in a month.

 const employees = [
            { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
            { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
            { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
            { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
        ];
 */


const employees = [
    { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
    { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
    { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
    { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];


function salaryNeedsToProvide(howMonth){
    // console.log(howMonth);
    let totalNeededSalary = 0;
    for(const employee of employees){
        // console.log(employee);
        const perEmployeeSalary = employee.experience * employee.increment;
        const perEmployeeTotalSalary = perEmployeeSalary + employee.starting;

        totalNeededSalary = totalNeededSalary + perEmployeeTotalSalary;
        
    }
    return totalNeededSalary;
}


const data = salaryNeedsToProvide(employees);
console.log(data);



