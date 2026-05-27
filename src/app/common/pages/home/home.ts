import { Component, inject } from '@angular/core';
import { Header } from '../../../users/component/header/header';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../../../services/apiservice';

@Component({
  selector: 'app-home',
  imports: [Header,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  api=inject(Apiservice)
  homeRecipes:any=[]

  ngOnInit(){
    this.getHomeRecipes()
  }
  //get home recipes
  getHomeRecipes(){
    this.api.getHomeRecipesAPI().subscribe((res:any)=>{//return observable - by subscribe
      console.log(res);
      this.homeRecipes=res
      console.log(this.homeRecipes);
      
      
    })
  }
}
