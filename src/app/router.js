import home from "../pages/Home/home.js";
import menu from "../pages/Menu/menu.js";
import story from "../pages/Story/story.js";
import contact from "../pages/Contact/contact.js"

//we make an object of all our routes
const routes = {
    home, 
    menu,
    story,
    contact
}


const router = (outlet, pageName) => {
    outlet.innerHtml = "";

    //we dynamically render a route if the page name exists
    const page = routes[pageName]

    if(page){
        page(outlet)
    }
}

export default router
