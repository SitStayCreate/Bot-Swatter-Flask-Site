import {BotSwatter} from "./BotSwatter.js";
import {captchaTools, 
        createCaptchaImage, 
        createCaptchaField, 
        createSubmitButton, 
        createErrorMessage} from "./Captcha.js";

function postData() {

    // IT Admins: Update these to reflect your HTML elements
    var usernameTextFieldID = "username";
    var passwordTextFieldID = "password";
    var submitButtonID = "submit";

    // Create form
    const form = document.createElement('form');

    // Set method to post by default
    form.method = 'post';

    const emailElement = document.getElementById(usernameTextFieldID);
    const passwordElement = document.getElementById(passwordTextFieldID);
    const buttonElement = document.getElementById(submitButtonID);

    form.appendChild(emailElement);
    form.appendChild(passwordElement);
    form.appendChild(buttonElement);

    document.body.appendChild(form);
    form.submit();
}

function main(){
    // IT Admins: Update these to reflect your HTML elements
    var usernameTextFieldID = "username";
    var submitButtonID = "submit";
    // From Old-School-Captcha
    // Create Elements and add them to the container
    const container = document.getElementById("container-div");
    var captchaImage = createCaptchaImage(container);
    var captchaInputField = createCaptchaField(container);
    var submitButton = createSubmitButton(container);
    var errorMessage = createErrorMessage(container);
    // Create Captcha code
    captchaTools("generateCaptcha", captchaImage);
    // Assign click to refresh button
    const refresh = document.getElementById("refresh-captcha");

    refresh.addEventListener("click", () => {
        captchaTools('generateCaptcha', captchaImage);
    });

    submitButton.addEventListener('click', () => {
        // Get email element
        const emailElement = document.getElementById(usernameTextFieldID);
        // Get value from email element
        const email = emailElement.value;
        // Test captcha
        if(captchaTools('updateHTML', captchaImage)){
            // Test with BotSwatter
            if(BotSwatter(email)){
                // Submit form
                postData();
            }
        }
    });
}

main();
/* Attribution:
This content was created from a geeksforgeeks.org tutorial.
https://www.geeksforgeeks.org/javascript/javascript-post-request-like-a-form-submit/
Licensed under an Apache 2.0 license.
*/