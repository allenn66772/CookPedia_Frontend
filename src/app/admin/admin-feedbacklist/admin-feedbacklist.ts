import { Component, inject } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-admin-feedbacklist',
  standalone: false,
  templateUrl: './admin-feedbacklist.html',
  styleUrl: './admin-feedbacklist.css',
})
export class AdminFeedbacklist {
   api = inject(Apiservice);
  allTestimonies: any= [];

  ngOnInit() {
    this.getAllTestimonies();
  }

  // get all users feedbacks
  getAllTestimonies() {
    this.api.getAllTestimonyAPI().subscribe((res:any)=>{
      console.log(res);
      this.allTestimonies=res
      
    });
  }

  // updateFeedback
  updateFeedback(id:string,data:string){
    this.api.updateFeedbackAPI(id,data).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.getAllTestimonies()
        
      }
    })
  }
}
