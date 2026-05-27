import { Component, inject } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-admin-downloadlist',
  standalone: false,
  templateUrl: './admin-downloadlist.html',
  styleUrl: './admin-downloadlist.css',
})
export class AdminDownloadlist {

  api = inject(Apiservice)
  allDownloads: any =[]

  ngOnInit(){
    this.getAllDownloads()
  }

  getAllDownloads(){
    this.api.getAllDownloadListAPI().subscribe({
      next:(res:any)=>{
        this.allDownloads = res
        console.log(this.allDownloads);
        
      },
      error:(reason:any)=>{
        console.log(reason.error);
        
      }
    })
  }

}
