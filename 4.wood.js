function woodQuantity(chairQuantity, tableQuantity, bedQuantity){
        const perChairWood = 3;
        const perTableWood = 5;
        const perBedWood = 10;

        const chairTotalWood = chairQuantity * perChairWood;
        const tableTotalWood = tableQuantity * perTableWood;
        const bedTotalWood = bedQuantity * perBedWood;

        const totalWood = chairTotalWood + tableTotalWood + bedTotalWood;
        return totalWood;
}

const totalWood = woodQuantity(5, 5, 5);
console.log(totalWood);


// per shirt price 500;
// per pant price = 300;
// per shoe price = 900;

function totalPrice(shirtQuantity, pantQuantity, shoeQuantity){
    const perShirtPrice = 500;
    const perPantPrice = 300;
    const perShoePrice = 900;

    const shirtTotalPrice = shirtQuantity * perShirtPrice;
    const pantTotalPrice = pantQuantity * perPantPrice;
    const shoeTotalPrice = shoeQuantity * perShoePrice;

    const totalPrice = shirtTotalPrice + pantTotalPrice + shoeTotalPrice;
    return totalPrice;
    
    
}

const totalBuyPrice = totalPrice(3, 3, 2);
console.log(totalBuyPrice);

