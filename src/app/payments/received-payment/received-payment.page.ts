import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-received-payment',
  templateUrl: './received-payment.page.html',
  styleUrls: ['./received-payment.page.scss'],
})
export class ReceivedPaymentPage implements OnInit {
 apiUrl = 'agent/my-transactions';
  receivedData: any=[];
  constructor(
     private router: Router,

     public api: ApiService,) { }

  async ngOnInit() {
     await this.getDashboard();
  }

  /***:- get all dashboard data -:***/
 async getDashboard(){
    this.api.authApiGetData(this.apiUrl,true).then( async (sett: any)=>{
      if(sett.success){
        this.receivedData= sett.data.received;
      }
    }).catch((err)=>{
      console.log(err);
    });
  }
 async backToEdit() {
    this.router.navigate( ['/dashboard'] );
  }
}
