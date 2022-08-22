import { Component, OnInit} from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { Router } from '@angular/router';

import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {

  apiUrl = 'agent/cash-flow';
  customerCountUrl = 'agent/customers';
  dashboardData: any=[];
  customerCount: any=0;
  constructor(
      private router: Router,
     private loadingCtrl: LoadingController,
     public api: ApiService,
  ) { }

  async ngOnInit() {
    await this.getDashboard();
         await this.getCustomerCount();
  }


async dashboardRedirection(url) {
    const loading = await this.loadingCtrl.create();
    await loading.present();
    if (this.router.navigate(['/' + url])) {
      await loading.dismiss();
    }
  }



  /***:- get all dashboard data -:***/
 async getDashboard(){
    this.api.authApiGetData(this.apiUrl,true).then( async (sett: any)=>{
      if(sett.success){
        this.dashboardData= sett.data;
        // console.log('this.dashboardData',this.dashboardData,this.dashboardData.cash_balance);
      }
    }).catch((err)=>{
      console.log(err);
    });
  }
  /***:- get all customer count -:***/
 async getCustomerCount(){
    this.api.authApiGetData(this.customerCountUrl,true).then( async (sett: any)=>{
      if(sett.success){
        this.customerCount= sett.data.total;
      }
    }).catch((err)=>{
      console.log(err);
    });
  }


  async paymentUrl(url) {
    this.router.navigate( [`/${url}`] );
  }

  logout(){
    localStorage.clear();
    this.router.navigate( [`/login`] );
  }

   ionViewDidEnter() {
     setTimeout(async () => {
      await this.getDashboard();
      await this.getCustomerCount();
    }, 1000);
  }

}
