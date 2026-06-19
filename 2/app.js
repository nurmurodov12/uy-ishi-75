const input = document.querySelector(".input")
console.log(input);
input.setAttribute("type", "password")
console.log(input.getAttribute("type"));



function hiddenPasword() {
    if (input.getAttribute("type") == "password") {
        input.setAttribute("type", "text")
    }else if (input.getAttribute("type") == "text"){
        input.setAttribute("type", "password")
    }
}

