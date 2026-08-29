 import "./navbar.css"

 
 //header doesnt care where it lives...we give it a parent and it
 //mount itself there
 const createNavbar = (parent, onNavigate) => {
    const header = document.createElement("header")
    const nav = document.createElement("nav")
  

    const brand = document.createElement("div")
    brand.classList.add("brand")

    brand.innerHTML = `
    <span class="brand-name">EMBER AND PLATE</span>
    <span class="brand-tagline">where the night begins</span>
    `

    const navLinks = document.createElement("div")
    navLinks.classList.add("nav-links")

    const pages  = [
    { name: "Home", id: "home" },
    { name: "Menu", id: "menu" },
    { name: "Our Story", id: "story" },
    { name: "Contact", id: "contact" },
    ];


    pages.forEach((page) => {
        const button = document.createElement("button")


       
        button.textContent = page.name;
        button.dataset.page = page.id;
        button.classList.add("nav-button")


        button.addEventListener("click", () => {
            onNavigate(page.id)
        })
        navLinks.appendChild(button)
    })


    const ember = document.createElement("span")
    ember.classList.add("nav-ember")

    nav.append(brand, navLinks, ember)
    header.append(nav)
    parent.append(header)

    return header

}

export default createNavbar