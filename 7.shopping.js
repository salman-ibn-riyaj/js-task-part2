let products = [
    {name: 'shirt', price: 300},
    {name: 'pant', price: 600},
    {name: 'comb', price: 50},
    {name: 'shampoo', price: 200}

];


function totalPrice(products){
    // console.log(products);
    let sum = 0;
    for(const product of products){
        // console.log(product);
        sum = sum + product.price;

    }
    return sum;
}


const total = totalPrice(products);
console.log(total);