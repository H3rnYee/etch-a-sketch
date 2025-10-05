

document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('grid-container');
    const gridSize = 16;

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