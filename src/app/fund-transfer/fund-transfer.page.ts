import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicSelectableComponent } from 'ionic-selectable';


import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';




@Component( {
  selector: 'app-fund-transfer',
  templateUrl: './fund-transfer.page.html',
  styleUrls: ['./fund-transfer.page.scss'],
} )
export class FundTransferPage implements OnInit {
  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: '',
    color: 'danger'
  };
  apiUrl='agent/transfer-fund';

  agentListUrl='agents';

  setting: any=[];
  agentList: any=[];
  validationsForm: FormGroup;






  agent: any;

  agent_id: any;
  constructor(
    public api: ApiService,
    private helperService: HelperService,
    public formBuilder: FormBuilder,
    private router: Router,
    public route: ActivatedRoute
  ) { }



  validationMessages=this.helperService.validationMessage();


  async ngOnInit() {
    await this.load();
    await this.getAgentList();
  }

  async load() {
    this.validationsForm=this.formBuilder.group( {
      recipient_agent_id: new FormControl(
        this.agentList,
        Validators.compose( [
          Validators.required
        ] )
      ),

      fund_amount: new FormControl(
        0,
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


    } );

  }



  /***:- close the order -:***/
  async onSubmit( values ) {
    console.log( values );

    if ( values ) {
      if ( values.recipient_agent_id ) {
        values.recipient_agent_id=values.recipient_agent_id.id;
      }
      console.log( values );
      // return false;
    }

    await this.api.authApiPostData( this.apiUrl, values, true ).then(
      async ( res: any ) => {
        if ( res.success ) {

          this.loginErr.errStatus=true;
          this.loginErr.msg=res.message;
          this.loginErr.color='success';
          //this.router.navigate( [`/order-confirmation/${res.data.secret_code}`] );
          // this.router.navigate( [`/order-closed`] );

          this.validationsForm.reset();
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






  /***:- get agent list -:***/
  async getAgentList() {
    this.api.getApiData( `${this.agentListUrl}`, true ).then( ( agnt: any ) => {
      console.log( 'agnt', agnt.data );
      if ( agnt.success ) {
        this.agentList=( agnt.data ).map( ( e ) => {
          e.name=`${e.first_name} ${e.last_name}`;
          return e;
        } );
      }
    } ).catch( ( err ) => {
      console.log( err );
    } );
  }


  selectNumber( event: any ) {
    this.validationsForm.get( 'fund_amount' ).setValue( 0 );
  }


  portChange( event: {
    component: IonicSelectableComponent;
    value: any;
  } ) {
    console.log( 'port:', event.value );
  }


}
