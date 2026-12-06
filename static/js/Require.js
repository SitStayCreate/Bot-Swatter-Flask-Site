import {BotSwatter} from "./BotSwatter.js";

function postData(path) {

    // IT Admins: Update these to reflect your HTML elements
    var usernameTextFieldID = "username";
    var passwordTextFieldID = "password";
    var submitButtonID = "submit";

    // Create form
    const form = document.createElement('form');

    // Set method to post by default
    form.method = 'post';

    // Set path
    form.action = path;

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


    send_button.addEventListener('click', () => {
        // Get email element
        const emailElement = document.getElementById(usernameTextFieldID);
        // Get value from email element
        const email = emailElement.value;
        // Test with BotSwatter
        if(BotSwatter(email)){
            // Submit form
            postData('http://127.0.0.1:5000/');
        }
    })
}

main();
/* Attribution:
This content was created from a geeksforgeeks.org tutorial.
https://www.geeksforgeeks.org/javascript/javascript-post-request-like-a-form-submit/
Licensed under an Apache 2.0 license.
*/