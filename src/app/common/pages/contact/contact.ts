import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Header } from '../../../users/component/header/header';
import { Apiservice } from '../../../services/apiservice';

@Component({
  selector: 'app-contact',
  imports: [Header, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  testimonyForm: FormGroup;
  api = inject(Apiservice);

  constructor(private fb: FormBuilder) {
    this.testimonyForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  submitTestimony() {
    if (this.testimonyForm.valid) {
      this.api.addTestimonyAPI(this.testimonyForm.value).subscribe({
        next: (res: any) => {
          alert(res);
          this.testimonyForm.reset();
        },
        error: (err: any) => {
          alert(err.error);
        }
      });
    } else {
      alert("Please fill all fields");
    }
  }
}
