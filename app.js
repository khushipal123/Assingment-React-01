import nav from "./navbar.js";
import hero from "./hero.js";

const app = () => {
 return React.createElement("div", { className: "app" },[nav(), hero()]);

}


export default app;