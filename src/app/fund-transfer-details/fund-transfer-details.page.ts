import { Component, OnInit } from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';


@Component({
  selector: 'app-fund-transfer-details',
  templateUrl: './fund-transfer-details.page.html',
  styleUrls: ['./fund-transfer-details.page.scss'],
})
export class FundTransferDetailsPage implements OnInit {
  transferId: any;
  transferData: any=[];
 res: any;
  keepLogin = true;
  loginErr = {
    errStatus: false,
    msg: ''
  };

apiUrl = 'agent/close-order';
transferList='agent/list-fund-transfer';


  constructor( private router: Router,
     public route: ActivatedRoute,
     public api: ApiService) { }

  async ngOnInit() {
    this.transferId = this.route.snapshot.paramMap.get( 'id' );

    console.log(this.transferId);
   await this.getTransferFundDetails( this.transferId);
  }



  /***:- transfer details -:***/

   async getTransferFundDetails(id: any){
    this.api.authApiGetData(this.transferList+`/${id}`,true).then( async (sett: any)=>{
      if(sett.success){
        this.transferData=await sett.data;

        console.log('55555555555555',this.transferData.recipient_agent);
      }
    }).catch((err)=>{
      console.log(err);
    });
  }

    async onSubmit(data) {
    await this.api.authApiPostData( this.apiUrl, data, true ).then(
      async ( res: any ) => {
        if ( res.success ) {
            this.loginErr.errStatus = true;
             this.loginErr.msg = 'Fund received successfully.';
            //  this.router.navigate( [`/dashboard`] );
        } else {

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


}
