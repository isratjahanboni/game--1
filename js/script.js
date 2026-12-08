let playerOneNameInput = document.getElementById("playerOneNameInput")

let playerOneNameBtn = document.getElementById("playerOneNameBtn")

let playerOneNameError = document.getElementById("playerOneNameError")



playerOneNameBtn.addEvenetListener("click", ()=>{
    let inputValue =playerOneNameInput.inputValue

    if (inputValue === "") {

        playerOneNameError.removeAttribute("hidden")
        
    }
    
    else{
        playerOneNameError.setAttribute("hidden",true)
    }
})












