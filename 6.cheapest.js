const mobiles = [
    { name: 'samsung', price: 20000, color: 'black', processor: 'snapdragon' },
    { name: 'xaomi', price: 15000, color: 'black', processor: 'snapdragon' },
    { name: 'Oppo', price: 16000, color: 'black', processor: 'snapdragon' },
    { name: 'ipnone', price: 100000, color: 'black', processor: 'snapdragon' },
    { name: 'htc', price: 14000, color: 'black', processor: 'snapdragon' }
]


function cheapestPhone(phones){
    // console.log(phones);
    let min = phones[0];
    for(const phone of phones){
        // console.log(phone);
        if(phone.price<min.price){
            min = phone;
        }
    }
    return min;
}

const cheap = cheapestPhone(mobiles);
console.log("The cheapest phone is:", cheap);


//  In Case of Most Expensive phone:

const mobiles = [
    { name: 'samsung', price: 20000, color: 'black', processor: 'snapdragon' },
    { name: 'xaomi', price: 15000, color: 'black', processor: 'snapdragon' },
    { name: 'Oppo', price: 16000, color: 'black', processor: 'snapdragon' },
    { name: 'ipnone', price: 100000, color: 'black', processor: 'snapdragon' },
    { name: 'htc', price: 14000, color: 'black', processor: 'snapdragon' }
];


function mostExpensivePhone(phones){
    // console.log(phones);
    let max = phones[0];
    for(const phone of phones){
        // console.log(phone);
        if(phone.price>max.price){
            max = phone;
        }
    }
    return max;
}


const expensive = mostExpensivePhone(mobiles);
console.log(expensive);


