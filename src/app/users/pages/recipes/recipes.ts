import { Component, inject } from '@angular/core';
import { Header } from '../../component/header/header';
import { Router} from '@angular/router';
import { Apiservice } from '../../../services/apiservice';

@Component({
  selector: 'app-recipes',
  imports: [Header],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes {
  api=inject(Apiservice)
  router=inject(Router)
  allRecipes:any=[]
  mealTypeArray:any=[]
  cuisineArray:any=[]
  dummyAllRecipes:any=[]

  ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipesAPI().subscribe((res:any)=>{
      // console.log(res);
      this.allRecipes=res
      this.dummyAllRecipes=res

      this.allRecipes.forEach((item:any)=>{
        !this.cuisineArray.includes(item.cuisine) && this.cuisineArray.push(item.cuisine)
        console.log(this.cuisineArray);
        
      })
      const dummyMealTypeArray=this.allRecipes.map((item:any)=>item.mealType).flat(Infinity)
      dummyMealTypeArray.forEach((item:any)=>{
        !this.mealTypeArray.includes(item) && this.mealTypeArray.push(item)
        console.log(this.mealTypeArray);
        
      })

    })
  }
  //filter recipes
  filterRecipe(key:string,value:string){
    this.allRecipes=this.dummyAllRecipes.filter((item:any)=>item[key]==value)
  }

  navigateToView(recipeId:string){
    if(sessionStorage.getItem("token")){
      this.router.navigateByUrl(`/view/${recipeId}/recipe`)
    }
    else{
      alert("Please Login to view Recipe details")
    }
  }
  
  
}
