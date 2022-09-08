import { Component, OnInit } from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';



@Component({
  selector: 'app-cash-payout-list',
  templateUrl: './cash-payout-list.page.html',
  styleUrls: ['./cash-payout-list.page.scss'],
})
export class CashPayoutListPage implements OnInit {

  code: any;
 res: any;
  keepLogin = true;
  loginErr = {
    errStatus: false,
    msg: ''
  };


transferList='agent/my-expenses';

  receivedData: any=[];
  constructor( private router: Router,
     public route: ActivatedRoute,
     public api: ApiService,) { }

   async ngOnInit() {

     await this.getDashboard();
  }

  /***:- get all dashboard data -:***/
 async getDashboard(){
    this.api.authApiGetData(this.transferList,true).then( async (sett: any)=>{

      console.log(sett);
      if(sett.success){
        this.receivedData= sett.data.list;
      }
    }).catch((err)=>{
      console.log(err);
    });
  }

 async backToEdit() {
    this.router.navigate( ['/dashboard'] );
  }


}
