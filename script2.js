let botonStickers = document.querySelector("#btn-stickers");

botonStickers.addEventListener("click", function () {

    let sticker1 = Number(document.querySelector("#sticker1").value);
    let sticker2 = Number(document.querySelector("#sticker2").value);
    let sticker3 = Number(document.querySelector("#sticker3").value);

    let total = sticker1 + sticker2 + sticker3;

    let resultado = document.querySelector("#resultado-stickers");

    if (total <= 10) {

        resultado.innerHTML = "Llevas " + total + " stickers";

    } else {

        resultado.innerHTML = "Llevas demasiados stickers";

    }

});