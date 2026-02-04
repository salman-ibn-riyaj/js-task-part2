// upto 100 ticekt = 100/-;
// more than 100-200 = 90;
// more than 200 = 70;

function discountedPrice(quantity){
    if(quantity<=100){
        const price = quantity*100;
        return price;
    }
    else if(quantity<=200){
        const price = quantity * 90;
        return price;
    }
    else{
        const price = quantity*70; 
        return price; 
    }
}


const total = discountedPrice(300);
console.log(total);