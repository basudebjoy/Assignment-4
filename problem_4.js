// Problem-04: Detect The Perfect Best Friend
function isBestFriend(f1, f2) {
    // দুইটা input-ই অবশ্যই object হতে হবে (null নয়)
    if (typeof f1 !== "object" || f1 === null || typeof f2 !== "object" || f2 === null) {
        return "Invalid";
    }

    // প্রতিটা object-এ name, roll, bestFriend property থাকতে হবে
    if (
        f1.name === undefined || f1.roll === undefined || f1.bestFriend === undefined ||
        f2.name === undefined || f2.roll === undefined || f2.bestFriend === undefined
    ) {
        return "Invalid";
    }

    // একে অপরকে bestFriend হিসেবে চিহ্নিত করেছে কিনা চেক করা হচ্ছে
    if (f1.bestFriend === f2.roll && f2.bestFriend === f1.roll) {
        return true;
    }

    return false;
}
