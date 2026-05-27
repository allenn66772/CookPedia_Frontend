import { Routes } from '@angular/router';
import { Home } from './common/pages/home/home';
import { About } from './common/pages/about/about';
import { Contact } from './common/pages/contact/contact';
import { Login } from './common/pages/login/login';
import { Pagenotfound } from './common/pages/pagenotfound/pagenotfound';
import { Profile } from './users/pages/profile/profile';
import { Recipes } from './users/pages/recipes/recipes';
import { Register } from './users/pages/register/register';
import { SavedRecipe } from './users/pages/saved-recipe/saved-recipe';
import { ViewRecipe } from './users/pages/view-recipe/view-recipe';

export const routes: Routes = [

    {
        path:"admin",loadChildren:()=>import("./admin/admin-module").then(module=>module.AdminModule)
    },
    //common
    //baseurl: http://localhost:4200/
    {
        path: "", component: Home
    },
    //http://localhost:4200/about
    {
        path: "about", component: About, title: "CookPedia - About"
    },
    {
        path: "contact", component: Contact, title: "CookPedia - Contact"
    },
    {
        path: "login", component: Login, title: "CookPedia - Login"
    },
    //users
    {
        path: "profile", component: Profile, title: "CookPedia - Profile"
    },
    {
        path: "recipes", component: Recipes, title: "CookPedia - Recipes"
    },
    {
        path: "register", component: Register, title: "CookPedia - Register"
    },
    {
        path: "saved-recipes", component: SavedRecipe, title: "CookPedia - Saved-Recipes"
    },
    {
        path: "view/:id/recipe", component: ViewRecipe, title: "CookPedia - View-Recipes"
    },
    
    //page not found
    {
        path: "**", component: Pagenotfound, title: "CookPedia - PageNotFound"
    },

];
