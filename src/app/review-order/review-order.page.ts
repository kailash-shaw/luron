import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-review-order',
  templateUrl: './review-order.page.html',
  styleUrls: ['./review-order.page.scss'],
})
export class ReviewOrderPage implements OnInit {
res: any;
  keepLogin = true;
  loginErr = {
    errStatus: false,
    msg: ''
  };
   agentList: any= [];
  apiUrl = 'agent/create-order';
  agent='';
  branch='';

  constructor(
    public api: ApiService,
    private router: Router,


  ) { }

  ngOnInit() {

    this.agentList=JSON.parse(localStorage.getItem('orderData'));
    this.branch=localStorage.getItem('branch')?localStorage.getItem('branch'):'';
    this.agent=localStorage.getItem('agent')?localStorage.getItem('agent'):'';

  }



  async onSubmit() {

    const orderData=JSON.parse( localStorage.getItem( 'orderData' ) );
    orderData.recipient_currency=orderData.receiving_currency;
    orderData.commission_percent=orderData.commission_percentage;

    await this.api.authApiPostData( this.apiUrl,orderData, true ).then(
      async ( res: any ) => {
        if ( res.success ) {
          console.log('res',res);

          localStorage.removeItem('orderData');
          localStorage.removeItem('branch_id');
          localStorage.removeItem('agent_id');
          localStorage.removeItem('agent');
          localStorage.removeItem('branch');
          setTimeout(() => {
            this.router.navigate( [`/order-confirmation/${res.data.secret_code}`] );

          }, 2000);

        } else {
          this.loginErr.errStatus = true;
          this.loginErr.msg = 'Please provide the valid order information!';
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
   async backToEdit() {
    this.router.navigate( ['/create-order'] );
  }


}
