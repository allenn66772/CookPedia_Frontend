import { Component, inject, OnInit} from '@angular/core';
import { Header } from '../../component/header/header';
import { Apiservice } from '../../../services/apiservice';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-saved-recipe',
  imports: [Header,RouterLink],
  templateUrl: './saved-recipe.html',
  styleUrl: './saved-recipe.css',
})
export class SavedRecipe implements OnInit {   
  api=inject(Apiservice)
  savedRecipes:any=[]

  ngOnInit(){
    this.getAllRecipes()
  }
  //get saved recipe
  getAllRecipes(){
    this.api.getSavedRecipesAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.savedRecipes=res
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }
  deleteSavedRecipe(id:any){
    this.api.deleteSavedRecipeAPI(id).subscribe((res:any)=>{
      console.log(res);
      this.getAllRecipes()
      alert('Recipe deleted successfully!');
    })
  }
}



