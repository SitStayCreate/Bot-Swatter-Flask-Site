/* Created by SitStayCreate LLC - December 19, 2026
###Licensing provided by terms below###
This code may be used for commercial and non-commercial users provided the following conditions are met:

1) The creators are attributed in the source code. At present, this means SitStayCreate LLC.
2) This code may not be modified UNDER ANY CIRCUMSTANCES. You must use this code as-is.
3) No derivative works of this code may be made. That means specifically if you read this code,
you cannot create a derivative work UNDER ANY CIRCUMSTANCES - commercial or non-commercial.
4) The creators (SitStayCreate LLC) of this code provide it as-is. They are indemnified from
any legal recourse including lawsuits and arbitration. Use at your own perile.
5) This code may not be used to train LLMs also known as AI or for any other kind of code generation tools.
6) Violations of these terms of use will result in the permanent revocation of this license.
7) By using this code, you waive your right to a civil lawsuit and must agree to arbitration by the creators (SitStayCreate LLC).*/
// Select the node that will be observed for mutations
const targetNode = document.body

// Options for the observer (which mutations to observe)
const config = { attributes: true, childList: true, subtree: true };

// Callback function to execute when mutations are observed
const callback = (mutationList, observer) => {
  for (const mutation of mutationList) {
    if (mutation.type === "childList") {
      // Log added nodes
      mutation.addedNodes.forEach((node) => {
        // Optional: Filter for HTML elements only (ignores text/whitespace nodes)
        if (node.nodeType === Node.ELEMENT_NODE) {
          if(node.matches('body')){
            window.location.href = "/";
          }
          if(node.matches('form')){
            window.location.href = "/";
          }
        }
      });
      mutation.removedNodes.forEach((node) => {
        // Optional: Filter for HTML elements only (ignores text/whitespace nodes)
        if (node.nodeType === Node.ELEMENT_NODE) {
          if(node.matches('body')){
            window.location.href = "/";
          }
        }
      });
    }
  }
};

// Create an observer instance linked to the callback function
const observer = new MutationObserver(callback);

// Start observing the target node for configured mutations
observer.observe(document.documentElement, config);
