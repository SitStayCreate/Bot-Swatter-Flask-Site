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

export function captchaTools(mode, captcha){
    if(mode === "updateHTML"){
        return updateHTML(captcha);
    } else if (mode === "generateCaptcha"){
        generateCaptcha(captcha);
    }
}

export function createCaptchaImage(container){
    const paragraph = document.createElement("p");
    // Create div
    const div = document.createElement("div");
    div.id = randomString();
    // Disable selection
    // Standard syntax (modern browsers)
    div.style.userSelect = 'none';
    // Optional: Safari / older WebKit fallback
    div.style.webkitUserSelect = 'none';
    div.style.textDecoration = "line-through";
    div.style.fontStyle = "italic";
    div.style.fontSize = "x-large";
    div.style.border = "black 1px solid";
    div.style.textAlign = "center";
    div.style.display = "block";
    div.style.width = "100%";
    div.style.borderRadius = "6px";
    // Delete this line
    div.classList.add("block");
    paragraph.appendChild(div);
    container.appendChild(paragraph);
    return div;
}

export function createCaptchaField(container){
    const paragraph = document.createElement("p");
    // Create div
    const div = document.createElement("div");
    div.classList.add("no-border-block");
    // Create Text Input
    const input = document.createElement("input");
    input.placeholder = "Captcha code";
    input.id = "captcha-input";
    input.required = true;
    // Create i element
    const i = document.createElement("i");
    i.id = "refresh-captcha";
    i.classList.add("fas");
    i.classList.add("fa-sync");
    i.style.margin = "3px";
    div.appendChild(input);
    div.appendChild(i);
    paragraph.appendChild(div);
    container.appendChild(paragraph);
    return input;
}

export function createSubmitButton(container){
    const paragraph = document.createElement("p");
    const submitButton = document.createElement("button");
    submitButton.id = "submit";
    submitButton.innerHTML = "Submit";
    submitButton.classList.add("block");
    paragraph.appendChild(submitButton);
    container.appendChild(paragraph);
    return submitButton;
}

export function createErrorMessage(container){
    const errorMessage = document.createElement("p");
    errorMessage.id = "key";
    container.appendChild(errorMessage);
    return errorMessage;
}