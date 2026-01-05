import Home from "./pages/home.js";
import About from "./pages/about.js";
import Contact from "./pages/contact.js";

const app = document.getElementById("app");

function router() {
  const route = window.location.hash;

  switch (route) {
    case "":
    case "#/":
      app.innerHTML = Home();
      break;

    case "#/about":
      app.innerHTML = About();
      break;

    case "#/contact":
      app.innerHTML = Contact();
      break;

    default:
      app.innerHTML = "<h1>404 - Page Not Found</h1>";
  }
}

// Initial load
window.addEventListener("load", router);

// Route change
window.addEventListener("hashchange", router);
