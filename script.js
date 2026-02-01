const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

// Make NO button escape (mouse + phone)
noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("touchstart", moveNo);

function moveNo() {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 100 - 50;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// YES button celebration
yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="
            height:100vh;
            display:flex;
            flex-direction:column;
            justify-content:center;
            align-items:center;
            background:linear-gradient(135deg,#ffb6c1,#ffd6e8);
            font-family:'Comic Sans MS', cursive;
            text-align:center;
            padding:20px;
        ">
            <h1 style="color:#ff4d6d;">YAYYYY 💖</h1>
            <img src="yay.gif" width="200">
            <p>You just made me the happiest person ever 🥹</p>
            <img src="hearts.gif" width="250">
        </div>
    `;
});
