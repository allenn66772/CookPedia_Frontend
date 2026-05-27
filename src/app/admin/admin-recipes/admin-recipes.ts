import { Component, inject } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-admin-recipes',
  standalone: false,
  templateUrl: './admin-recipes.html',
  styleUrl: './admin-recipes.css',
})
export class AdminRecipes {

  api = inject(Apiservice)
  allRecipes: any =[]

  ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipesAPI().subscribe({
      next:(res:any)=>{
        this.allRecipes = res
        console.log(this.allRecipes);
        
      }
    })
  }

  // delete recipe
  deleteRecipe(id:any){
    this.api.deleteRecipeAPI(id).subscribe({
      next:(res:any)=>{
        alert(`${res.name} Deleted Successfully`)
      }
    })
  }

}
