import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { ApiService } from '../../services/api.service';


@Component({
  selector: 'app-disbursed-payment',
  templateUrl: './disbursed-payment.page.html',
  styleUrls: ['./disbursed-payment.page.scss'],
})
export class DisbursedPaymentPage implements OnInit {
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
        this.receivedData= sett.data.disbursed;
      }
    }).catch((err)=>{
      console.log(err);
    });
  }
 async backToEdit() {
    this.router.navigate( ['/dashboard'] );
  }
}
