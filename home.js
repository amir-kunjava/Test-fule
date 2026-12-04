
const pieces = document.querySelectorAll(".piece");

pieces.forEach((piece) => {

    piece.addEventListener("pointerenter", () => {
        piece.classList.add("active");
    });

    piece.addEventListener("pointerleave", () => {
        piece.classList.remove("active");
    });

});
