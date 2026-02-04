let products = [
    {name: 'shampoo', price: 200, quantity: 2},
    {name: 'comb', price: 100, quantity: 2},
    {name: 'shirt', price: 500, quantity: 2},
    {name: 'pant', price: 700, quantity: 2},
    {name: 'soap', price: 200, quantity: 2},
];


function totalprice(products){
    // console.log(products);
    let sum = 0;
    for(const product of products){
        // console.log(product);
        const perProductTotal = product.price*product.quantity;
        sum = sum + perProductTotal;
    }
    return sum;
}


const total = totalprice(products);
console.log(total);