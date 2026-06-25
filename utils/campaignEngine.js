const calculateDiscount = (cart) => {

    let subtotal = cart.subtotal;

    let discount = 0;

    let campaign = "No Offer";

    // Tier 1
    if (subtotal >= 20000) {

        discount = subtotal * 0.15;
        campaign = "Platinum";

    }

    // Tier 2
    else if (subtotal >= 10000) {

        discount = subtotal * 0.10;
        campaign = "Gold";

    }

    // Tier 3
    else if (subtotal >= 5000) {

        discount = subtotal * 0.05;
        campaign = "Silver";

    }

    // Diversity Bonus

    const categories = new Set(
        cart.items.map(item => item.category)
    );

    if (categories.size >= 3) {

        discount += 300;

    }

    return {

        campaign,

        discount,

        finalTotal: subtotal - discount

    };

};

module.exports = calculateDiscount;