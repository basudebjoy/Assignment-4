// Problem-01: Calculate the cash-out Charge
function cashOut(money) {
    // money অবশ্যই number হতে হবে এবং negative হওয়া যাবে না
    if (typeof money !== "number" || money < 0) {
        return "Invalid";
    }

    // 1.75% cash-out charge ক্যালকুলেট করা হচ্ছে
    const charge = (money * 1.75) / 100;
    return charge;
}
