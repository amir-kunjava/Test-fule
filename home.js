
const pieces = document.querySelectorAll(".piece");

pieces.forEach((piece) => {
    piece.addEventListener("pointerenter", () => {
        piece.classList.add("active");
    });

    piece.addEventListener("pointerleave", () => {
        piece.classList.remove("active");
    });

    // Mobile touch support
    piece.addEventListener("pointerdown", () => {
        piece.classList.add("active");
    });

    piece.addEventListener("pointerup", () => {
        piece.classList.remove("active");
    });

    piece.addEventListener("pointercancel", () => {
        piece.classList.remove("active");
    });
});
