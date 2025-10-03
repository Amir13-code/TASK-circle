const circles = document.querySelectorAll(".circle");

circles.forEach(circle => {
    circle.addEventListener("click", () => {
        const color = circle.style.backgroundColor;
        document.body.style.backgroundColor = color;
    });
});
