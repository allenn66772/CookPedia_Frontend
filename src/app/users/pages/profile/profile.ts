import { Component, inject } from '@angular/core';
import { Header } from '../../component/header/header';
import { Apiservice } from '../../../services/apiservice';

@Component({
  selector: 'app-profile',
  imports: [Header],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  api = inject(Apiservice)
  downloadedRecipes: any = []
  profileImage: any = ""
  uploadImage: any = ""

  ngOnInit() {
    this.getDownloadedRecipes()
     const user=JSON.parse(sessionStorage.getItem("existingUser") || "").profile
     this.profileImage=user
  }
  getDownloadedRecipes() {
    this.api.getDownloadedRecipesAPI().subscribe({
      next: (res: any) => {
        console.log(res);
        this.downloadedRecipes = res

      },
      error: (err) => {
        console.log(err);

      }
    })
  }

  //getFile
  getFile(event: any) {
    console.log(event.target.value);

    //to convert file into url-fileReader()
    //1.create an instance for fileReader
    const fr = new FileReader()

    //2.convert the file -readAsDataurl
    fr.readAsDataURL(event.target.files[0])

    //3.to access url-onload
    fr.onload = (event: any) => {
      console.log(event.target.result);
      this.profileImage = event.target.result
      this.uploadImage = event.target.result


    }
    console.log(this.profileImage);

  }

  //update profile
  updateProfile() {
    if (this.uploadImage) {
      this.api.updateProfileAPI({ "profileImage": this.profileImage }).subscribe({
        next: (res: any) => {
          console.log(res);
          sessionStorage.setItem("existingUser",JSON.stringify(res))
        }
      })
    }
    else {
      alert("Please add an image")
    }
  }
}
