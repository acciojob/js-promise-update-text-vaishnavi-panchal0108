//your JS code here. If required.
function delayedPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Hello, world!");
        }, 1000);
    });
}

delayedPromise().then((message) => {
    document.getElementById("output").textContent = message;
});