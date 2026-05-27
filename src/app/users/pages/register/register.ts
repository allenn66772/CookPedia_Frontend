import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Apiservice } from '../../../services/apiservice';

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup
    api=inject(Apiservice)
    router=inject(Router)


  constructor(private fb: FormBuilder) {
    {
      this.registerForm = this.fb.group({
        username: ["", [Validators.required, Validators.pattern("[a-zA-Z ]*")]],
        email: ["", [Validators.required, Validators.email]],
        password: ["", [Validators.required, Validators.pattern("[a-zA-Z0-9]*")]]
      })

    }
  }
  register() {
    if (this.registerForm.valid) {
      const username = this.registerForm.value.username
      const email = this.registerForm.value.email
      const password = this.registerForm.value.password
      this.api.registerAPI({username,email,password}).subscribe({
        next:(res:any)=>{
          alert(`Welcome ${res.username}...Login To Explore more`)
          this.router.navigateByUrl("/login")
          this.registerForm.reset()
        },
        error:(reason:any)=>{
          alert(reason.error)
        }
      })
    }
    else {
      alert("Invalid Details")
    }
  }

}
