// Upto 100 = 100;
// 101 - 200 = 90;
//  above 200 = 70; 


function layeredDiscountPrice(quantity) {
    const first100Price = 100;
    const second100Price = 90;
    const above200Price = 70;
    if (quantity <= 100) {
        const price = quantity * first100Price;
        return price;
    }
    else if (quantity <= 200) {
        const first100Total = 100 * first100Price;
        const remainingQuantity = quantity - 100;
        const remainingPrice = remainingQuantity * second100Price;
        const price = first100Total + remainingPrice;
        return price;
    }
    else{
        const first100Total = 100 * first100Price;
        const second100Total = 100 * second100Price;
        const remainingQuantity = quantity - 200;
        const remainingPrice = remainingQuantity *above200Price;
        const price = first100Total + second100Total + remainingPrice;
        return price;
    }
}

const price = layeredDiscountPrice(150);
console.log(price);