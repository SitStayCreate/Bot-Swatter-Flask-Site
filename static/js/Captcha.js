function randomString() {
    // Initialize generated string
    var generatedString = "";
    // Available values
    var capitals = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var lowers = "abcdefghijklmnopqrstuvwxyz";
    var numeric = "0123456789";
    const charBank = capitals + lowers + numeric;

    // Generate captcha for length of
    // 10 with random letters
    for (let i = 1; i < 10; i++) {
        generatedString += charBank.charAt(Math.random() * charBank.length);
    }

    return generatedString;
}

function generateCaptcha(captcha) {
    // Clear old input
    document.getElementById("captcha-input").value = "";


    // Store generated input
    captcha.innerHTML = randomString();
}

function verifyCaptcha(captchaString){
    const user_input = document.getElementById("captcha-input").value;
    // Check whether the input is equal
    // to generated captcha or not
    if (user_input === captchaString) {
        return true;
    }
    else {
        return false;
    }
}

function updateHTML(captcha) {
    var captchaString = captcha.innerHTML;
    if (verifyCaptcha(captchaString)) {
        return true;
    }
    else {
        let s = document.getElementById("key").innerHTML = "Captcha incorrect, please try again";
        generateCaptcha(captcha);
        return false;
    }
}

export function captchaTools(mode){
    // Access the element to store
    // the generated captcha
    var captcha = document.getElementById("captcha");
    if(mode === "updateHTML"){
        return updateHTML(captcha);
    } else if (mode === "generateCaptcha"){
        generateCaptcha(captcha);
    }
}