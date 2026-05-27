export class RecipeModel {
    name?: string
    ingredients?: Array<String>
    instructions?:Array<String>
    prepTimeMinutes?:number
    cookTimeMinutes?:number
    servings?:number
    difficulty?: string
    cuisine?: string
    caloriesPerServing?:number
    image?: string
    mealType?: Array<String>
}