const textBox = document.getElementById("textBox");
const copyBtn = document.getElementById("copyBtn");
const pasteBtn = document.getElementById("pasteBtn");
const status = document.getElementById("status");

// Copy
copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(textBox.value);
        status.textContent = "Copied!";
        setTimeout(() => status.textContent = "", 1500);
    } catch (err) {
        status.textContent = "Copy failed!";
    }
});

// Paste
pasteBtn.addEventListener("click", async () => {
    try {
        const text = await navigator.clipboard.readText();
        textBox.value = text;
        status.textContent = "Pasted!";
        setTimeout(() => status.textContent = "", 1500);
    } catch (err) {
        status.textContent = "Paste blocked!";
    }
});
