import "../css/global.css"
import "./appLayout.css"

import createNavbar from "../components/Navbar/navbar.js"
import router from "./router.js"


const createAppLayout = () => {
    const app = document.querySelector("#app")

   
    //houses navbar
    const layout = document.createElement("div")
    layout.classList.add("app-layout")

    const main = document.createElement("main")
    main.id = "outlet"


    const navigate = (pageName) => {
        router(main, pageName)
    }

    createNavbar(layout, navigate)

    layout.append(main)
    app.append(layout)

    navigate("home")
    
    return main
}

export default createAppLayout