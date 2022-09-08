import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';



@Component({
  selector: 'app-cash-payout',
  templateUrl: './cash-payout.page.html',
  styleUrls: ['./cash-payout.page.scss'],
})
export class CashPayoutPage implements OnInit {
res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: '',
    color: 'danger'
  };
  apiUrl='agent/add-expense';

  totalCashBalance: any=100;

  validationsForm: FormGroup;

  constructor( public api: ApiService,
    private helperService: HelperService,
    public formBuilder: FormBuilder,
    private router: Router,
    public route: ActivatedRoute) { }


  validationMessages=this.helperService.validationMessage();


  async ngOnInit() {
    await this.load();
    // await this.getAgentList();
  }

  async load() {
    this.validationsForm=this.formBuilder.group( {
      reason: new FormControl(
        '',
        Validators.compose( [
          Validators.required
        ] )
      ),

      paid_amount: new FormControl(
        0,
        Validators.compose( [
          Validators.required
        ] )
      ),


      notes: new FormControl(
        ' '
      ),


    } );

  }



  /***:- close the order -:***/
  async onSubmit( values ) {
    console.log( values );

    if ( values.paid_amount>this.totalCashBalance ) {
       this.loginErr.errStatus=true;
          this.loginErr.color='danger';
      this.loginErr.msg='You don\'nt have sufficient balance to cash payout. ';
      // this.validationsForm.valid=false;
      return false;
   }

    await this.api.authApiPostData( this.apiUrl, values, true ).then(
      async ( res: any ) => {
        if ( res.success ) {

          this.loginErr.errStatus=true;
          this.loginErr.msg=res.message;
          this.loginErr.color='success';
          this.validationsForm.reset();
          this.router.navigate( [`/cash-payout-confirmation`] );

        } else {

          this.loginErr.errStatus=true;
          this.loginErr.color='danger';
          this.loginErr.msg='Failed to closed the order. Please check the collection pin.';
        }
      },
      err => {
        console.log( 'err', err );
        if ( err.status===401 ) {
          alert( err.error.message );
          localStorage.clear();
          this.router.navigate( ['/login'] );
        } else {
          alert( 'ngOnInit:=>'+JSON.stringify( err ) );
        }

      }

    );

  }


  selectNumber( event: any ) {
    this.validationsForm.get( 'paid_amount' ).setValue( '' );
  }

}
