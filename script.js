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
    // friendly phrasing and animation
    if (score >= 2) {
        result.textContent = "You're on the NICE list — well done!";
        result.className = "result nice pop";
    } else {
        result.textContent = "You're on the NAUGHTY list — try again next year!";
        result.className = "result naughty pop";
    }

    // small UX: flash the button and re-enable
    const btn = document.getElementById('checkBtn');
    if(btn){
        btn.disabled = true;
        setTimeout(()=> btn.disabled = false, 800);
    }
}