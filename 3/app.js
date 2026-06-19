const inputValue = document.querySelector(".input")
const ul = document.querySelector(".parent")


function addELement(e) {
    e.preventDefault()
    if (inputValue.value.length !== 0) {
        const newELement = document.createElement("li")
        newELement.classList.add("li-element")
        newELement.textContent = inputValue.value
        ul.appendChild(newELement)
        e.target.reset()
    } else {
        alert("Inputni toldiring")
    }
}