//mapeamento
const container = document.querySelector(".container");
const qrCodeBtn = document.querySelector("#qr-form button");

const qrCodeInput = document.querySelector("#qr-form input");
const qrCodeImg = document.querySelector("#qr-code img");

//eventos
function generateQrCode() {
    const qrCodeInputValue = qrCodeInput.value;

    if (!qrCodeInputValue) return;

    qrCodeBtn.innerText = "Generating QR Code...";

    qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeInputValue}`;

    qrCodeImg.addEventListener("load", () => {
        container.classList.add("active");
        qrCodeBtn.innerText = "QR Code Generated";
    });
}





qrCodeBtn.addEventListener("click", () => {
    generateQrCode(); //chama a função para gerar o QR Code
});
qrCodeBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        generateQrCode(); //chama a função para gerar o QR Code
    }
});