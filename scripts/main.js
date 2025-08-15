//'https://randomfox.ca/floof/'

const displayFoxImage = async () => {
    const response = await fetch('https://randomfox.ca/floof/')
    const foxData = await response.json()
    const foxImage = document.querySelector("#fox")
    foxImage.src = foxData.image
}
const foxButton = document.querySelector("#fox-button")
foxButton.addEventListener("click", displayFoxImage)

const displayDogImage = async () => {
    const response = await fetch("https://random.dog/woof.json")
    const dogData = await response.json()
    const dogImage = document.querySelector("#dog")
    dogImage.src = dogData.url
}
const dogButton = document.querySelector("#dog-button")
dogButton.addEventListener("click", displayDogImage)