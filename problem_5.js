// Problem-05: Let's Calculate Video watch Time
function calculateWatchTime(times) {
    // Input অবশ্যই Array হতে হবে
    if (!Array.isArray(times)) {
        return "Invalid";
    }

    let total = 0;

    for (let i = 0; i < times.length; i++) {
        // Array-এর প্রতিটা element অবশ্যই number হতে হবে
        if (typeof times[i] !== "number") {
            return "Invalid";
        }
        total += times[i];
    }

    const hour = Math.floor(total / 3600);
    const minute = Math.floor((total % 3600) / 60);
    const second = total % 60;

    return { hour: hour, minute: minute, second: second };
}
