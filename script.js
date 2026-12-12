const images = [
    "https://picsum.photos/id/237/200/200",
    "https://picsum.photos/id/10/200/200",
    "https://picsum.photos/id/20/200/200",
    "https://picsum.photos/id/29/200/200",
    "https://picsum.photos/id/42/200/200"
];

//generate random index
const randomIndex = Math.floor(Math.random() * images.length);
const tiles = [...images, images[randomIndex]];

//shuffle
for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]]; //swap
}

const container = document.querySelector(".main");
const resetButton = document.querySelector("#reset");
const verifyButton = document.querySelector("#verify");

const selectedTiles = new Set();

const para = document.querySelector("#para");
let isVerified = false;


tiles.forEach((path, index) => {
    const newImg = document.createElement("img");
    newImg.src = path;
    newImg.alt = `Tile ${index + 1}`;
    newImg.addEventListener("click", () => {
        if(isVerified) return;
        selectedTiles.add(index);
        resetButton.hidden = selectedTiles.size === 0;
        verifyButton.hidden = selectedTiles.size !== 2;
    })
    container.appendChild(newImg);
});

verifyButton.addEventListener("click", () => {
    let [first, second] = selectedTiles;
    if (tiles[first] === tiles[second]) {
        para.textContent = "You are a human. Congratulations!";
        para.style.color = "green";
    }
    else {
        para.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
        para.style.color="red"
    }
    verifyButton.hidden = true;
    isVerified = true;
})

resetButton.addEventListener("click", () => {
    selectedTiles.clear();
    para.textContent = "";
    isVerified = false;
    resetButton.hidden = true;
    verifyButton.hidden = true;

})






