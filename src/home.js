import homeBg from "./src/assets"

export default  function home(){
const content = document.getElementById("content")

const image = document.createElement("img")
image.src = homeBg
homeBg.width = 200

const headline = document.createElement("h1")
headline.textContent = "Welcome to Eka's Cuisine, where luxury meets taste..."


content.appendChild(image)
content.appendChild(headline)

}