
let playerOneNameInput = document.getElementById("playerOneNameInput");

let playerOneNameBtn = document.getElementById("playerOneNameBtn");

let playerOneNameError = document.getElementById("playerOneNameError");

let palyerOneNumberHeading = document.getElementById("palyerOneNumberHeading");

let playerOneNumberInput = document.getElementById("playerOneNumberInput");

let playerOneNumberBtn = document.getElementById("playerOneNumberBtn");

let playerOneNumberError = document.getElementById("playerOneNumberError");

//Player name Part

playerOneNameBtn.addEventListener("click", () => {

    let inputValue = playerOneNameInput.value;

    if (inputValue === "") {

        playerOneNameError.removeAttribute("hidden");

    } else {

        playerOneNameError.setAttribute("hidden", true);
        playerOneName.setAttribute( "hidden",true)
        playerOneNumber.removeAttribute("hidden")
        palyerOneNumberHeading.innerText = playerOneNameInput.value;


        
    }

});
//Player One Number 


playerOneNumberBtn.addEventListener("click", () =>{

    let inputValue = playerOneNumberInput.value;
    if (inputValue === "") {
        playerOneNumberError.setAttribute("hidden");
        
    }
    else {
        playerOneNumberError.setAttribute("hidden", true);
        playerOneNumber.setAttribute( "hidden", true)

    }
});





















