const input = document.getElementById("textInput");
const button = document.getElementById("analyzeBtn");
const output = document.getElementById("output");

button.addEventListener("click", () => {

    const text = input.value.trim();

    if(text === ""){
        output.innerHTML = "For God sake.. Please enter some text!!";
        return;
    }

    output.innerHTML = `
        <strong>Input Received:</strong><br><br>
        ${text}
    `;

    input.value = "";
});