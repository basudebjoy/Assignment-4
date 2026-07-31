// Problem-02: Detect email valid or not
function validEmail(email) {
    // email অবশ্যই string হতে হবে
    if (typeof email !== "string") {
        return "Invalid";
    }

    const forbiddenStartChars = [".", "-", "_", "+", "@"];
    const firstChar = email[0];

    // শুরুতে special character থাকলে invalid
    if (forbiddenStartChars.includes(firstChar)) {
        return false;
    }

    // মাঝে space থাকা যাবে না
    if (email.includes(" ")) {
        return false;
    }

    // মাঝে অবশ্যই @ থাকতে হবে
    if (!email.includes("@")) {
        return false;
    }

    // শেষে অবশ্যই .com থাকতে হবে
    if (!email.endsWith(".com")) {
        return false;
    }

    return true;
}
