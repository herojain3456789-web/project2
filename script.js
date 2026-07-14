function calculateLove() {
    // 1. Get input values
    const userName = document.getElementById('userName').value.trim().toLowerCase();
    const userDob = document.getElementById('userDob').value;
    const loverName = document.getElementById('loverName').value.trim().toLowerCase();
    const loverDob = document.getElementById('loverDob').value;

    // 2. Validate inputs
    if (!userName || !userDob || !loverName || !loverDob) {
        alert("Please fill in all the names and dates of birth! ❤️");
        return;
    }

    // 3. Create a unique string based on the combined inputs
    // Sorting names ensures "John + Jane" gives the same result as "Jane + John"
    const combinedKey = [userName, loverName].sort().join("") + userDob + loverDob;

    // 4. Generate a pseudo-random percentage (0 to 100) using the string
    let hash = 0;
    for (let i = 0; i < combinedKey.length; i++) {
        hash = combinedKey.charCodeAt(i) + ((hash << 5) - hash);
    }
    const score = Math.abs(hash % 101); // Limits the output precisely between 0 and 100

    // 5. Select a matching relationship message
    let message = "";
    if (score >= 85) {
        message = "💥 Twin Flames! An absolute match made in heaven.";
    } else if (score >= 70) {
        message = "💖 Strong Connection! Great compatibility and chemistry.";
    } else if (score >= 50) {
        message = "📈 Good Potential! Just needs a bit of effort and communication.";
    } else if (score >= 30) {
        message = "⚠️ Friction Alert! You might have to work through some differences.";
    } else {
        message = "🛑 Friendship Zone! Sparks are low, but friendships last forever.";
    }

    // 6. Update the Website UI
    const resultBox = document.getElementById('resultBox');
    const percentageText = document.getElementById('percentage');
    const messageText = document.getElementById('message');

    resultBox.classList.remove('hidden');
    percentageText.innerText = `${score}%`;
    messageText.innerText = message;
}
