import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Apiservice } from '../../../services/apiservice';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup
  api = inject(Apiservice)
  router = inject(Router)
  constructor(private fb: FormBuilder) {
    {
      this.loginForm = this.fb.group({
        email: ["", [Validators.required, Validators.email]],
        password: ["", [Validators.required, Validators.pattern("[a-zA-Z0-9]*")]]
      })

    }
  }
  login() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email
      const password = this.loginForm.value.password
      this.api.loginAPI({ email, password }).subscribe({//api calling
        next: (res: any) => {
          sessionStorage.setItem("token", res.token);
          sessionStorage.setItem("existingUser", JSON.stringify(res.user));
          alert(`Login Succesfull`)
          res.user.role=='user'? this.router.navigateByUrl("/") : this.router.navigateByUrl("/admin");
          this.loginForm.reset()
        },
        error: (reason: any) => {
          alert(reason.error)
        }
      })
    }
    else {
      alert("Invalid Details")
    }
  }
}
