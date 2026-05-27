import { Component, inject, OnInit } from '@angular/core';
import { Header } from '../../component/header/header';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Apiservice } from '../../../services/apiservice';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

@Component({
  selector: 'app-view-recipe',
  imports: [Header,RouterLink],
  templateUrl: './view-recipe.html',
  styleUrl: './view-recipe.css',
})
export class ViewRecipe implements OnInit{
  recipeId:string=""
  recipe:any={}
  relatedRecipes:any=[]
  router=inject(ActivatedRoute)
  api=inject(Apiservice)
  path=inject(Router)

  ngOnInit(){
    this.router.params.subscribe((res:any)=>{
      this.recipeId=res.id
      console.log(this.recipeId);
      this.getRecipeDetails()

    
    })
  }
  getRecipeDetails(){
    this.api.viewRecipeAPI(this.recipeId).subscribe({
      next:(res:any)=>{
        // console.log(res);
        this.recipe=res
        console.log(this.recipe);
        this.getRelatedRecipes(res.cuisine)
      }
    })
  }

  //get related recipes
  getRelatedRecipes(cuisine:any){
    this.api.relatedRecipesAPI(cuisine).subscribe({
      next:(res:any)=>{
        console.log(res);
        if(res.length>0){
          this.relatedRecipes=res
          
        }else{
          this.relatedRecipes=[]
        }
      }
    })
  }
  saveRecipe(){
    this.api.addSavedRecipeAPI(this.recipe).subscribe({
      next:(res:any)=>{
        console.log(res);
        alert("Recipe saved succesfully")
        this.path.navigateByUrl("/saved-recipes")
        
      },
      error:(reason:any)=>{
         alert(reason.error?.message || reason.error)
      }
    })
  }
  
  addToDownload(){
    this.api.addToDownloadAPI(this.recipe).subscribe((res:any)=>{
      this.downloadRecipe()
    })
  }
  //downloadRecipe
  downloadRecipe(){
    let pdf=new jsPDF()
    let headRow=['Name','Cuisine','Servings','Ingredients','Instructions']
    let bodyData=[this.recipe.name,this.recipe.cuisine,this.recipe.servings,this.recipe.ingredients,this.recipe.instructions]
    autoTable(pdf,{
      head:[headRow],
      body:[bodyData]
    })
    pdf.save('recipe.pdf')
  }
  navigateToView(recipeId:string){
    if(sessionStorage.getItem("token")){
      this.path.navigateByUrl(`/view/${recipeId}/recipe`)
    }
    else{
      alert("Please Login to view Recipe details")
    }
  }
}
