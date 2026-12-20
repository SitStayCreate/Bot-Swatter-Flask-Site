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
          if(node.matches('footer')){
            window.location.href = "/";
          }
          if(node.matches('head')){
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