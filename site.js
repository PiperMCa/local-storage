
// localStorage.setItem("name", "Piper")

const key = "personalInfo"
const span = document.querySelector("span")
//const userInput = span.querySelector("input")
const firstNameInput = span.querySelector("#firstName")
const lastNameInput = span.querySelector("#lastName")
const dobInput = span.querySelector("#dob")
const button = span.querySelector("button")

button.addEventListener("click", () => {
    //const name = userInput.value
    const info = {
        firstName : firstNameInput.value,
        lastName : lastNameInput.value,
        dob : dobInput.value
    }
    localStorage.setItem(key, JSON.stringify(info))

})

// is there smth in local storage already?
//userInput.value = localStorage.getItem(key) || "Hello"

//const storedInfo = localStorage.getItem(key) || { }
const emptyInfo = { firstName: "", lastName: "", dob: null}
const storedInfo = JSON.parse(localStorage.getItem(key)) //Can be null (or an object)
const { firstName, lastName, dob } = storedInfo || emptyInfo

firstNameInput.value = firstName
lastNameInput.value = lastName
dobInput.value = dob

const message = firstName == "" ? "Welcome!" : `Welcome back ${firstName}!`
document.querySelector("h3").textContent = message

const deleteButton = document.querySelector("#delete")
deleteButton.addEventListener("click", () => { 
    localStorage.removeItem(key)
    //localStorage.clear()
})
