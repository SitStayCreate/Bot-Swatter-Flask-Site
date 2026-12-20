import {BotSwatter} from "./BotSwatter.js";
import {captchaTools} from "./Captcha.js";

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
    const send_button = document.getElementById(submitButtonID);
    // From Old-School-Captcha
    // Create Captcha code
    captchaTools("generateCaptcha");
    // Assign click to refresh button
    const refresh = document.getElementById("refresh-captcha");
    refresh.addEventListener("click", () => {
        captchaTools('generateCaptcha');
    });
    
    const submit = document.getElementById("submit");
    submit.addEventListener("click", () => {
        captchaTools('updateHTML');
    });


    send_button.addEventListener('click', () => {
        // Get email element
        const emailElement = document.getElementById(usernameTextFieldID);
        // Get value from email element
        const email = emailElement.value;
        // Test captcha
        if(captchaTools('updateHTML')){
            // Test with BotSwatter
            if(BotSwatter(email)){
                // Submit form
                postData();
            }
        }
    })
}

main();
/* Attribution:
This content was created from a geeksforgeeks.org tutorial.
https://www.geeksforgeeks.org/javascript/javascript-post-request-like-a-form-submit/
Licensed under an Apache 2.0 license.
*/