import { Component, OnInit } from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';



@Component({
  selector: 'app-fund-send-list',
  templateUrl: './fund-send-list.page.html',
  styleUrls: ['./fund-send-list.page.scss'],
})
export class FundSendListPage implements OnInit {

  code: any;
 res: any;
  keepLogin = true;
  loginErr = {
    errStatus: false,
    msg: ''
  };

apiUrl = 'agent/close-order';
transferList='agent/list-fund-transfer?type=send';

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
        this.receivedData= sett.data;
      }
    }).catch((err)=>{
      console.log(err);
    });
  }

 async backToEdit() {
    this.router.navigate( ['/dashboard'] );
  }

  async transferDetails(id: any) {
    console.log(id);
    this.router.navigate( [`/fund-transfer-details/${id}`] );
    // this.router.navigate( ['/dashboard'] );
  }


}
