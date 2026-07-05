let botonPassword = document.querySelector("#btn-password");

botonPassword.addEventListener("click", function () {

    let digito1 = document.querySelector("#digito1").value;
    let digito2 = document.querySelector("#digito2").value;
    let digito3 = document.querySelector("#digito3").value;

    let password = digito1 + digito2 + digito3;

    let resultado = document.querySelector("#resultado-password");

    if (password == "911") {

        resultado.innerHTML = "password 1 correcto";

    } else if (password == "714") {

        resultado.innerHTML = "password 2 correcto";

    } else {

        resultado.innerHTML = "password incorrecto";

    }

});