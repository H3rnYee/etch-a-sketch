const myButton = document.getElementById("button");
let gridSize = 16;
document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('grid-container');



    function createGrid(size) {
        //Clear existing Grid
        gridContainer.innerHTML = '';
        // Set CSS variable
        gridContainer.style.setProperty('--grid-size', size);
        for (let i = 0; i < size*size; i++) {
            const gridCell = document.createElement('div');
            gridCell.classList.add('grid-cell');
            gridContainer.appendChild(gridCell);
        }
    }

    createGrid(gridSize);

    function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
    }


    gridContainer.addEventListener("mouseover", (e) => {
        // Change background color
        if (e.target.classList.contains("grid-cell")){
            e.target.style.backgroundColor = getRandomColor()
        }
        })


    myButton.addEventListener('click', function(){
        let size = prompt("How many squares do you want your length be? Maximum 100");
        if (size > 100 || size < 1 || isNaN(size)){
            size = 100
        };
        gridSize = size
        createGrid(gridSize);
    });
});

