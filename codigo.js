const callsign = document.getElementById("callsign");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");
const terms = document.getElementById("terms");

const txt_callsign = document.getElementById("txt-callsign");
const txt_email = document.getElementById("txt-email");
const txt_password = document.getElementById("txt-password");
const txt_confirm = document.getElementById("txt-confirm");
const txt_terms = document.getElementById("txt-terms");

const input_callsign = document.getElementById("input-callsign");
const input_email = document.getElementById("input-email");
const input_password = document.getElementById("input-password");
const input_confirm = document.getElementById("input-confirm");
const input_terms = document.getElementById("input-terms");

let numVerificador = document.getElementById("numVerificador");
let numVerificadorCel = document.getElementById("numVerificadorCel");
const contador = document.getElementById("contador");
const contadorCel = document.getElementById("contadorCel");

const btn_form = document.getElementById("btn-form");

const primero = document.getElementById("primero");
const segundo = document.getElementById("segundo");
const tercero = document.getElementById("tercero");
const cuarto = document.getElementById("cuarto");
const error_contra = document.getElementById("error-contra");

const paloma1 = document.getElementById("paloma1");
const paloma2 = document.getElementById("paloma2");
const paloma3 = document.getElementById("paloma3");
const paloma4 = document.getElementById("paloma4");

const img_error1 = document.getElementById("img-error1");
const img_error2 = document.getElementById("img-error2");
const img_error3 = document.getElementById("img-error3");
const img_error4 = document.getElementById("img-error4");
const img_error5 = document.getElementById("img-error5");

let form_div = document.getElementById("form-div");
let resultado = document.getElementById("resultado");
let resultado_operador = document.getElementById("resultado-operador");

const ojo1 = document.getElementById("ojo1");
const ojo2 = document.getElementById("ojo2");

const permitido = /^[a-zA-Z0-9-_]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const usuario = document.getElementById("usuario");
const usuarioCel = document.getElementById("usuarioCel");

let bandera1 = false;
let bandera2 = false;
let bandera3 = false;
let bandera4 = false;
let bandera5 = false;

let banderaOjo1 = false;
let banderaOjo2 = false;

btn_form.addEventListener("click", (e) => {
  e.preventDefault();

  const valor_input_callsign = document.getElementById("input-callsign").value;
  const valor_input_email = document.getElementById("input-email").value;
  const valor_input_password = document.getElementById("input-password").value;
  const valor_input_confirm = document.getElementById("input-confirm").value;

  /* Callsign */
  if (valor_input_callsign.length < 3 && valor_input_callsign.length > 0) {
    img_error1.hidden = false;
    txt_callsign.textContent = "Use at least 3 characters";
    txt_callsign.classList.add("error");
    input_callsign.classList.add("input-error");
    callsign.classList.add("error");
    callsign.textContent = "Too short";
    paloma1.hidden = true;
    callsign.classList.remove("ok");
    usuarioCel.textContent = "UNASSIGNED";
    usuario.textContent = "UNASSIGNED";
    usuario.classList.remove("ok");
    usuarioCel.classList.remove("ok");
    if (bandera1 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera1 = false;
    }
  } else if (valor_input_callsign.length == 0) {
    img_error1.hidden = false;
    txt_callsign.textContent = "Enter a callsign";
    txt_callsign.classList.add("error");
    input_callsign.classList.add("input-error");
    callsign.classList.add("error");
    callsign.textContent = "Missing";
    paloma1.hidden = true;
    callsign.classList.remove("ok");
    usuarioCel.textContent = "UNASSIGNED";
    usuario.textContent = "UNASSIGNED";
    usuario.classList.remove("ok");
    usuarioCel.classList.remove("ok");
    if (bandera1 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera1 = false;
    }
  } else if (!permitido.test(valor_input_callsign)) {
    img_error1.hidden = false;
    txt_callsign.textContent = "Use letters, numbers, _ or - only";
    txt_callsign.classList.add("error");
    input_callsign.classList.add("input-error");
    callsign.classList.add("error");
    callsign.textContent = "Malformed";
    paloma1.hidden = true;
    callsign.classList.remove("ok");
    usuarioCel.textContent = "UNASSIGNED";
    usuario.textContent = "UNASSIGNED";
    usuario.classList.remove("ok");
    usuarioCel.classList.remove("ok");
    if (bandera1 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera1 = false;
    }
  } else {
    img_error1.hidden = true;
    txt_callsign.textContent = "3–20 characters: letters, numbers, _ or -";
    txt_callsign.classList.remove("error");
    input_callsign.classList.remove("input-error");
    usuario.textContent = valor_input_callsign;
    usuarioCel.textContent = valor_input_callsign;
    paloma1.hidden = false;
    callsign.textContent = "OK";
    callsign.classList.remove("error");
    callsign.classList.add("ok");
    usuario.classList.add("ok");
    usuarioCel.classList.add("ok");
    if (!bandera1) {
      numVerificador.textContent = Number(numVerificador.textContent) + 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) + 1;
      bandera1 = true;
    }
  }

  /* email */
  if (valor_input_email.length == 0) {
    img_error2.hidden = false;
    txt_email.hidden = false;
    txt_email.textContent = "Enter your email";
    txt_email.style.color = "hsl(4 100% 74%)";
    input_email.classList.add("input-error");
    email.classList.add("error");
    email.textContent = "Missing";
    email.classList.remove("ok");
    paloma2.hidden = true;
    if (bandera2 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera2 = false;
    }
  } else if (!emailRegex.test(valor_input_email)) {
    img_error2.hidden = false;
    txt_email.hidden = false;
    txt_email.textContent = "Enter a valid email, like you@example.com<";
    txt_email.style.color = "hsl(4 100% 74%)";
    input_email.classList.add("input-error");
    email.classList.add("error");
    email.textContent = "Malformed";
    email.classList.remove("ok");
    paloma2.hidden = true;
    if (bandera2 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera2 = false;
    }
  } else {
    img_error2.hidden = true;
    txt_email.hidden = true;
    input_email.classList.remove("input-error");
    paloma2.hidden = false;
    email.textContent = "OK";
    email.classList.remove("error");
    email.classList.add("ok");
    if (!bandera2) {
      numVerificador.textContent = Number(numVerificador.textContent) + 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) + 1;
      bandera2 = true;
    }
  }

  /* password */
  if (valor_input_password.length == 0) {
    img_error3.hidden = false;
    txt_password.textContent = "Enter a password";
    txt_password.style.color = "hsl(4 100% 74%)";
    input_password.classList.add("input-error");
    password.classList.add("error");
    password.textContent = "Missing";
    password.classList.remove("ok");
    paloma3.hidden = true;
    if (bandera3 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera3 = false;
    }
  } else if (valor_input_password.length < 8) {
    img_error3.hidden = false;
    txt_password.textContent = "Use at least 8 characters";
    txt_password.style.color = "hsl(4 100% 74%)";
    input_password.classList.add("input-error");
    password.classList.add("error");
    password.textContent = "Too short";
    error_contra.hidden = false;
    error_contra.style.color = "hsl(4 100% 74%)";
    password.classList.remove("ok");
    paloma3.hidden = true;
    if (bandera3 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera3 = false;
    }
  } else {
    input_password.classList.remove("error-input");
    error_contra.hidden = false;
  }

  if (valor_input_password.length <= 7) {
    error_contra.textContent = "weak";
    primero.style.backgroundColor = "hsl(4 100% 74%)";
    segundo.style.backgroundColor = "hsl(210 18% 42%)";
    tercero.style.backgroundColor = "hsl(210 18% 42%)";
    cuarto.style.backgroundColor = "hsl(210 18% 42%)";
  } else if (valor_input_password.length <= 10) {
    error_contra.textContent = "fair";
    primero.style.backgroundColor = "hsl(40 100% 65%)";
    segundo.style.backgroundColor = "hsl(40 100% 65%)";
    tercero.style.backgroundColor = "hsl(210 18% 42%)";
    cuarto.style.backgroundColor = "hsl(210 18% 42%)";
    error_contra.style.color = "hsl(40 100% 65%)";
  } else if (valor_input_password.length <= 14) {
    error_contra.textContent = "good";
    primero.style.backgroundColor = "hsl(77 90% 59%)";
    segundo.style.backgroundColor = "hsl(77 90% 59%)";
    tercero.style.backgroundColor = "hsl(77 90% 59%)";
    cuarto.style.backgroundColor = "hsl(210 18% 42%)";
    error_contra.style.color = "hsl(77 90% 59%)";
  } else if (valor_input_password.length >= 15) {
    error_contra.hidden = false;
    error_contra.textContent = "strong";
    primero.style.backgroundColor = "hsl(77 90% 59%)";
    segundo.style.backgroundColor = "hsl(77 90% 59%)";
    tercero.style.backgroundColor = "hsl(77 90% 59%)";
    cuarto.style.backgroundColor = "hsl(77 90% 59%)";
    error_contra.style.color = "hsl(77 90% 59%)";
    input_password.style.outline = "1px solid hsl(210 18% 42%)";
    txt_password.textContent = "At least 8 characters";
    txt_password.classList.remove("error");
    txt_password.style.color = "hsl(211 18% 68%)";
    img_error3.hidden = true;
    password.textContent = "OK";
    password.classList.remove("error");
    input_password.classList.remove("input-error");
    password.classList.add("ok");
    paloma3.hidden = false;
    if (!bandera3) {
      numVerificador.textContent = Number(numVerificador.textContent) + 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) + 1;
      bandera3 = true;
    }
  }

  /* confirm password */

  if (valor_input_confirm.length == 0) {
    txt_confirm.hidden = false;
    img_error4.hidden = false;
    txt_confirm.textContent = "Confirm your password";
    txt_confirm.classList.add("error");
    input_confirm.classList.add("input-error");
    confirm.classList.add("error");
    confirm.textContent = "Missing";
    paloma4.hidden = true;
    confirm.classList.remove("ok");
    if (bandera4 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera4 = false;
    }
  } else if (valor_input_confirm != valor_input_password) {
    img_error4.hidden = false;
    txt_confirm.hidden = false;
    txt_confirm.textContent = "Passwords don't match";
    txt_confirm.classList.add("error");
    input_confirm.classList.add("input-error");
    confirm.classList.add("error");
    confirm.textContent = "Mismatch";
    paloma4.hidden = true;
    confirm.classList.remove("ok");
    if (bandera4 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera4 = false;
    }
  } else {
    img_error4.hidden = true;
    txt_confirm.hidden = true;
    txt_confirm.classList.remove("error");
    input_confirm.classList.remove("input-error");
    confirm.textContent = "OK";
    paloma4.hidden = true;
    confirm.classList.add("ok");
    if (!bandera4) {
      numVerificador.textContent = Number(numVerificador.textContent) + 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) + 1;
      bandera4 = true;
    }
  }

  /* terms */

  if (!input_terms.checked) {
    txt_terms.hidden = false;
    img_error5.hidden = false;
    txt_terms.classList.add("error");
    input_terms.classList.add("input-error");
    terms.textContent = "Missing";
    terms.classList.add("error");
    terms.classList.remove("ok");
    if (bandera5 && numVerificador.textContent > 0) {
      numVerificador.textContent = Number(numVerificador.textContent) - 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) - 1;
      bandera5 = false;
    }
  } else {
    txt_terms.hidden = true;
    img_error5.hidden = true;
    input_terms.classList.remove("input-error");
    terms.textContent = "OK";
    terms.classList.add("ok");
    if (!bandera5) {
      numVerificador.textContent = Number(numVerificador.textContent) + 1;
      numVerificadorCel.textContent = Number(numVerificadorCel.textContent) + 1;
      bandera5 = true;
    }
  }

  if (numVerificador.textContent == 5) {
    btn_form.textContent = "Transmiting_";
    btn_form.style.backgroundColor = "hsl(210 39% 7%)";
    btn_form.style.color = "hsl(77 90% 59%)";
    btn_form.disabled = false;
    contador.style.color = "hsl(77 90% 59%)";
    contadorCel.style.color = "hsl(77 90% 59%)";
    setTimeout(() => {
      form_div.style.display = "none";
      resultado.style.display = "flex";
      resultado_operador.textContent = valor_input_callsign;
      callsign.textContent = "LOCKED";
      email.textContent = "LOCKED";
      password.textContent = "LOCKED";
      confirm.textContent = "LOCKED";
      terms.textContent = "LOCKED";
      contador.textContent = "PROVISIONED";
      contadorCel.textContent = "PROVISIONED";
    }, 2000);
  }
});

ojo1.addEventListener("click", () => {
  if (!banderaOjo1) {
    ojo1.setAttribute("src", "assets/images/icon-eye-off.svg");
    banderaOjo1 = true;
    input_password.type = "text";
  } else {
    ojo1.setAttribute("src", "assets/images/icon-eye.svg");
    banderaOjo1 = false;
    input_password.type = "password";
  }
});

ojo2.addEventListener("click", () => {
  if (!banderaOjo2) {
    ojo2.setAttribute("src", "assets/images/icon-eye-off.svg");
    banderaOjo2 = true;
    input_confirm.type = "text";
  } else {
    ojo2.setAttribute("src", "assets/images/icon-eye.svg");
    banderaOjo2 = false;
    input_confirm.type = "password";
  }
});
