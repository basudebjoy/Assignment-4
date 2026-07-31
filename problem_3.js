// Problem-03: Who will Win (Mango / Banana)
function electionResult(votes) {
    // Input অবশ্যই Array হতে হবে
    if (!Array.isArray(votes)) {
        return "Invalid";
    }

    let mangoVote = 0;
    let bananaVote = 0;

    for (const vote of votes) {
        if (vote === "mango") {
            mangoVote++;
        } else if (vote === "banana") {
            bananaVote++;
        }
        // অন্য কোনো ভোট (Na-Vote ইত্যাদি) গণনা করা হবে না
    }

    if (mangoVote > bananaVote) {
        return "Mango";
    } else if (bananaVote > mangoVote) {
        return "Banana";
    } else {
        return "Draw";
    }
}
