import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';

@Component({
  selector: 'app-receiver-details',
  templateUrl: './receiver-details.page.html',
  styleUrls: ['./receiver-details.page.scss'],
})
export class ReceiverDetailsPage implements OnInit {
code: any;
 res: any;
  keepLogin = true;
  loginErr = {
    errStatus: false,
    msg: ''
  };

apiUrl = 'agent/close-order';
orderUrl='agent/order-details-using-code';
agentName: any;
branchName: any;
orderDetail: any= [];
docVerify = false;
showSuccessForm =false;

  constructor(
    public api: ApiService,
     public route: ActivatedRoute,
     private router: Router,
  ) { }



  async ngOnInit() {
    this.code = this.route.snapshot.paramMap.get( 'code' );
    await this.getOrderDetails();
  }

  /***:- gt branch list -:***/
 async getOrderDetails(){
    this.api.authApiGetData(`${this.orderUrl}?code=${this.code}`,true).then((orderInfo: any)=>{
      if(orderInfo.success){
        this.orderDetail= orderInfo.data;
        this.agentName=`${this.orderDetail.agent.first_name} ${this.orderDetail.agent.last_name}`;
        this.branchName=`${this.orderDetail.agent.branch.name}`;
      }else{
        this.loginErr.errStatus=true;
        this.showSuccessForm=false;
        this.docVerify=false;
        this.loginErr.msg=orderInfo.message;
        // success.false
      }
    }).catch((err)=>{
      console.log(err);
    });
  }



  /***:- close the order -:***/
  async onSubmit() {
    await this.api.authApiPostData( this.apiUrl, {order_id:this.orderDetail.id}, true ).then(
      async ( res: any ) => {
        if ( res.success ) {
          this.showSuccessForm=true;
            this.loginErr.errStatus = false;
             this.loginErr.msg = '';
            //this.router.navigate( [`/order-confirmation/${res.data.secret_code}`] );
             this.router.navigate( [`/order-closed`] );
        } else {
          this.showSuccessForm=false;
          this.loginErr.errStatus = true;
          this.loginErr.msg = 'Failed to closed the order. Please check the collection pin.';
        }
      },
      err => {
        console.log( 'err', err );
        if ( err.status === 401 ) {
          alert( err.error.message );
          localStorage.clear();
          this.router.navigate( ['/login'] );
        } else {
          alert( 'ngOnInit:=>' + JSON.stringify( err ) );
        }

      }

    );

  }



   async backToEdit(url) {
    this.router.navigate( [`/${url}`] );
  }



   onChange( $event) {
    this.docVerify=$event.target.checked;
  }

}
