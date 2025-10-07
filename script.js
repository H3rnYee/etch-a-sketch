myButton = document.getElementById("button")
let gridSize = 16;
document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('grid-container');

    function createGrid(size) {
        for (let i = 0; i < size*size; i++) {
            const gridCell = document.createElement('div');
            gridCell.classList.add('grid-cell');
            gridContainer.appendChild(gridCell);
        }
    }

    createGrid(gridSize);

    gridContainer.addEventListener("mouseover", (e) => {
        // Change background color
        if (e.target.classList.contains("grid-cell")){
            e.target.style.backgroundColor = "#ff0000";}
        })
});

myButton.addEventListener('click', function(){
    gridSize = prompt("How many squares do you want your length be? Maximum 100");
    if (gridSize > 100){
        gridSize = 100
    };
});