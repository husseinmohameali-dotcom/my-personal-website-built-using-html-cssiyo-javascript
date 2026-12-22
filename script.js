
console.log("Welcome to Hussein's Personal Portfolio!");

const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", () => {
        console.log("You clicked: " + link.textContent);
    });
});
