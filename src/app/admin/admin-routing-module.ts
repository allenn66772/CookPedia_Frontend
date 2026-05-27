import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { AdminRecipes } from './admin-recipes/admin-recipes';
import { AdminDownloadlist } from './admin-downloadlist/admin-downloadlist';
import { AdminUsers } from './admin-users/admin-users';
import { AdminFeedbacklist } from './admin-feedbacklist/admin-feedbacklist';
import { AdminAddRecipe } from './admin-add-recipe/admin-add-recipe';

const routes: Routes = [
  {
    path:"",component:AdminDashboard,title:"Admin-Dashboard"
  },
  {
    path:"recipe-list",component:AdminRecipes,title:"Admin-All-Recipes"
  },
  {
    path:"download-list",component:AdminDownloadlist,title:"Admin-Downloads"
  },
  {
    path:"user-list",component:AdminUsers,title:"Admin-Users"
  },
  {
    path:"feedback-list",component:AdminFeedbacklist,title:"Admin-Feedbacks"
  },
  {
    path:"add-recipe",component:AdminAddRecipe,title:"Admin-Add-recipe"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
