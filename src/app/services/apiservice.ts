import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { RecipeModel } from '../admin/model/recipeModel';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  http = inject(HttpClient);

  serverUrl = "https://cookpedia-backend-2a2s.onrender.com";

  //get home recipes api
  getHomeRecipesAPI() {
    return this.http.get(`${this.serverUrl}/home-recipes`)
  }
  //get all recipes api
  getAllRecipesAPI() {
    return this.http.get(`${this.serverUrl}/all-recipes`)
  }
  //register
  registerAPI(reqBody: any) {
    return this.http.post(`${this.serverUrl}/register`, reqBody)
  }
  //login
  loginAPI(reqBody: any) {
    return this.http.post(`${this.serverUrl}/login`, reqBody)
  }

  appendToken() {
    const token = sessionStorage.getItem("token")
    let headers = new HttpHeaders()
    if (token) {
      headers = headers.append("Authorization", `Bearer ${token}`)
    }
    return { headers }
  }

  //logged user 

  //to view
  viewRecipeAPI(recipeId: string) {
    return this.http.get(`${this.serverUrl}/view-recipe/${recipeId}`, this.appendToken())
  }
  relatedRecipesAPI(cuisine: string) {
    return this.http.get(`${this.serverUrl}/related-recipes?cuisine=${cuisine}`, this.appendToken())
  }


  // add saved recipe
  addSavedRecipeAPI(recipe: any) {
    return this.http.post(`${this.serverUrl}/add-saved-recipes/${recipe.id}`, recipe, this.appendToken());
  }

  // get saved recipes
  getSavedRecipesAPI() {
    return this.http.get(`${this.serverUrl}/saved-recipes`, this.appendToken());
  }
  // delete saved recipe
  deleteSavedRecipeAPI(recipeId: any) {
    return this.http.delete(`${this.serverUrl}/delete-saved-recipes/${recipeId}`, this.appendToken());
  }
  //add to download
  addToDownloadAPI(recipe: any) {
    return this.http.put(`${this.serverUrl}/recipes/${recipe._id}/download`, recipe, this.appendToken());
  }
  //get downloaded recipe list
  getDownloadedRecipesAPI() {
    return this.http.get(`${this.serverUrl}/downloaded-recipes`, this.appendToken());
  }
  //update profile
  updateProfileAPI(profileImage: any) {
    return this.http.put(`${this.serverUrl}/update-profile`, profileImage, this.appendToken());

  }
  //add testimony
  addTestimonyAPI(reqBody: any) {
    return this.http.post(`${this.serverUrl}/add-testimony`,reqBody)
  }
  //get all users by admin
  getAllUsersAdminAPI() {
    return this.http.get(`${this.serverUrl}/admin-user-list`, this.appendToken());
  }
  //get all testimony 
  getAllTestimonyAPI() {
    return this.http.get(`${this.serverUrl}/all-testimony`, this.appendToken());
  }

  // update feedback status
  updateFeedbackAPI(id:string,status:string){
    return this.http.put(`${this.serverUrl}/edit/${id}/testimony?status=${status}`,{},this.appendToken())
  }

  // get all downloadlist
  getAllDownloadListAPI(){
    return this.http.get(`${this.serverUrl}/downloadlist`,this.appendToken())
  }

  // delete recipe
  deleteRecipeAPI(id:any){
    return this.http.delete(`${this.serverUrl}/delete-recipe/${id}`,this.appendToken())
  }
//add recipe 
addrecipe(recipe:RecipeModel){
  return this.http.post(`${this.serverUrl}/add-recipe`,recipe,this.appendToken())
}

}
