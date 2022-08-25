import { Component, OnInit } from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';



import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { HelperService } from '../services/helper.service';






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
    msg: '',
    color : 'danger'
  };

sendAmount: any=0;
receivableAmount: any=0;
receiveAmount: any=0;
apiUrl = 'agent/receive-fund';
transferList='agent/list-fund-transfer';


validationsForm: FormGroup;



  constructor( private router: Router,
     public route: ActivatedRoute,
     public api: ApiService,
     private helperService: HelperService,
    public formBuilder: FormBuilder) { }

    validationMessages=this.helperService.validationMessage();

  async ngOnInit() {
    this.transferId = this.route.snapshot.paramMap.get( 'id' );

    // console.log(this.transferId);
    await this.load();
   await this.getTransferFundDetails( this.transferId);
  }



  async load() {
    this.validationsForm=this.formBuilder.group( {
      expence_amount: new FormControl(
        0,
        Validators.compose( [
          Validators.required
        ] )
      ),

      receive_amount: new FormControl(
        this.receiveAmount,
        Validators.compose( [
          Validators.required
        ] )
      ),
      notes: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),


      fund_id: new FormControl(
        this.transferId
      ),
      send_amount: new FormControl(
        this.sendAmount
      ),


    } );

  }




  /***:- transfer details -:***/
   async getTransferFundDetails(id: any){
    this.api.authApiGetData(this.transferList+`/${id}`,true).then( async (sett: any)=>{
      if(sett.success){
        this.transferData=await sett.data;
        this.sendAmount=this.transferData[0].send_amount;

        this.receiveAmount= this.sendAmount;

        this.validationsForm.get('receive_amount').setValue(this.receiveAmount);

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
            this.loginErr.color = 'success';
             this.loginErr.msg = 'Fund received successfully.';
             this.router.navigate( [`/fund-received-confirmations`] );
        } else {
this.loginErr.color = 'danger';
          this.loginErr.errStatus = true;
          this.loginErr.msg = 'Failed to received the fund.';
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





   /***:- update array -:***/
  async keypressInput( e, type ) {
    // this.platformCommission=parseFloat(this.platformCommission);


        this.updateInput(type);


    setTimeout(() => {
    this.updateInput(type);
    }, 500);


  }

  updateInput(type){
    const  sendAmount=this.validationsForm.get('send_amount').value;
    const receiveAmount=this.validationsForm.get('receive_amount').value;
    const  expensiveAmount=this.validationsForm.get('expence_amount').value;
    if((receiveAmount>sendAmount)||(expensiveAmount>sendAmount)){
          this.loginErr.color = 'danger';
          this.loginErr.errStatus = true;
          this.loginErr.msg = 'The sending amount should be less than or equal to receiving amount.';

    }else{
        this.loginErr.errStatus = false;
          this.loginErr.msg = '';
    }
    if (type=='receive_amount') {
      this.receivableAmount=(sendAmount-receiveAmount).toFixed(2);
      this.validationsForm.get('expence_amount').setValue(this.receivableAmount);
    } else if ( type=='expence_amount' ) {
       this.receivableAmount=(sendAmount-expensiveAmount).toFixed(2);
      this.validationsForm.get('receive_amount').setValue(this.receivableAmount);
    }
    }





}
