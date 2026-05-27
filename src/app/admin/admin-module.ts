import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { AdminUsers } from './admin-users/admin-users';
import { AdminRecipes } from './admin-recipes/admin-recipes';
import { AdminFeedbacklist } from './admin-feedbacklist/admin-feedbacklist';
import { AdminAddRecipe } from './admin-add-recipe/admin-add-recipe';
import { AdminDownloadlist } from './admin-downloadlist/admin-downloadlist';
import { AdminSidebar } from './admin-sidebar/admin-sidebar';
import { FormsModule, ɵInternalFormsSharedModule } from "@angular/forms";


@NgModule({
  declarations: [
    AdminDashboard,
    AdminUsers,
    AdminRecipes,
    AdminFeedbacklist,
    AdminAddRecipe,
    AdminDownloadlist,
    AdminSidebar
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    ɵInternalFormsSharedModule,
    FormsModule
]
})
export class AdminModule { }
