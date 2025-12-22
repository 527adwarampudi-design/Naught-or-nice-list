function checkNaughtyOrNice() {
    let score = 0;

    // Good behavior
    score += document.getElementById("q1").value === "yes" ? 1 : -1;
    score += document.getElementById("q3").value === "yes" ? 1 : -1;
    score += document.getElementById("q4").value === "yes" ? 1 : -1;
    score += document.getElementById("q5").value === "yes" ? 1 : -1;

    // Bad behavior (lying)
    score += document.getElementById("q2").value === "yes" ? -1 : 1;

    const result = document.getElementById("result");

    if (score >= 2) {
        result.textContent = "You are on the NICE list!";
        result.className = "result nice";
    } else {
        result.textContent = "You are on the NAUGHTY list!";
        result.className = "result naughty";
    }
}
