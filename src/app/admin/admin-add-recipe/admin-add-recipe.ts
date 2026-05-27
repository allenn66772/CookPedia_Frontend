import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { RecipeModel } from '../model/recipeModel';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-admin-add-recipe',
  standalone: false,
  templateUrl: './admin-add-recipe.html',
  styleUrl: './admin-add-recipe.css',
})
export class AdminAddRecipe {
  recipeDetails:RecipeModel={}
   ingredientsArray: any = []
  instructionsArray: any = []
  mealType:any=[]
  selectedMealTypeArray:any=[]
api=inject(Apiservice)

ngOnInit(){
  this.getAllRecipes()
}

constructor(private cdr:ChangeDetectorRef){}

getAllRecipes(){
  this.api.getAllRecipesAPI().subscribe({
    next:(res:any)=>{
      console.log(res);
      const dummyMeal =res.map((item:any)=>item.mealType)
      dummyMeal.flat(Infinity).forEach((item:any)=>{
        !this.mealType.includes(item)&&this.mealType.push(item)
        this.cdr.detectChanges()
      })
      console.log(this.mealType);
      
    }
  })
}


  addIngredients(IngredientsInput: any) {
    if (IngredientsInput.value) {
      this.ingredientsArray.push(IngredientsInput.value)
      IngredientsInput.value = ""
      console.log(this.ingredientsArray);
      
    }
  }
  removeIngredient(value: string) {
    this.ingredientsArray = this.ingredientsArray.filter((item: string) => item != value)
  }
  addInstructions(instructionsInput: any) {
    if (instructionsInput.value) {
      this.instructionsArray.push(instructionsInput.value)
      instructionsInput.value = ""
      console.log(this.instructionsArray);
      
    }
  }
  removeInstruction(value: string) {
    this.instructionsArray = this.instructionsArray.filter((item: string) => item != value)
  }

  choooseMeal(mealCheckEvent:any){
    if(mealCheckEvent.target.checked){
      !this.selectedMealTypeArray.includes(mealCheckEvent.target.name) && this.selectedMealTypeArray.push(mealCheckEvent.target.name)
    }
    else{
      this.selectedMealTypeArray=this.selectedMealTypeArray.filter((item:string)=>item !=mealCheckEvent.target.name)
    }
    console.log(this.selectedMealTypeArray);
    
  }

  removeMealType(meal:any){
    this.selectedMealTypeArray=this.selectedMealTypeArray.filter((item:string)=>item !=meal)
  }

  //add recipe
 // add recipe
addRecipe() {
  this.recipeDetails.ingredients = this.ingredientsArray
  this.recipeDetails.instructions = this.instructionsArray
  this.recipeDetails.mealType = this.selectedMealTypeArray

  const {
    name,
    ingredients,
    instructions,
    prepTimeMinutes,
    cookTimeMinutes,
    servings,
    difficulty,
    cuisine,
    caloriesPerServing,
    image,
    mealType,
  } = this.recipeDetails

  if (
    name &&
    ingredients &&
    instructions &&
    prepTimeMinutes &&
    cookTimeMinutes &&
    servings &&
    difficulty &&
    cuisine &&
    caloriesPerServing &&
    image &&
    mealType
  ) {
    // API call
    this.api.addrecipe(this.recipeDetails).subscribe({
      next: (res: any) => {
        console.log(res)
      },
      error: (reason: any) => {
        console.log(reason.error)
      },
    })
  } else {
    alert("Enter the details ")
  }
}

}

