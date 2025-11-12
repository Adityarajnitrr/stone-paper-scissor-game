let btn = document.querySelector("#mode");
let curr = "light";
let body=document.querySelector("body");

btn.addEventListener("click", () => {
    if (curr == "light") {
        body.classList.add("dark");
        curr="dark";
    } else {
        body.classList.add("white");
        curr = "light";
    }
});
