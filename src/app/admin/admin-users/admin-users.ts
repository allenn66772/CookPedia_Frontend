import { Component, inject } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-admin-users',
  standalone: false,
  templateUrl: './admin-users.html',
  styleUrl: './admin-users.css',
})
export class AdminUsers {

  api = inject(Apiservice);
  allUsers: any= [];

  ngOnInit() {
    this.getAllUsers();
  }

  // get all users
  getAllUsers() {
    this.api.getAllUsersAdminAPI().subscribe({
      next: (res: any) => {
        this.allUsers = res;
      },
      error: (err: any) => {
        alert(err.error);
      }
    });
  }
}
