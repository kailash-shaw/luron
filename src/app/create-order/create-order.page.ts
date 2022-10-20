import { Component, OnInit } from '@angular/core';

import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';





@Component( {
  selector: 'app-create-order',
  templateUrl: './create-order.page.html',
  styleUrls: ['./create-order.page.scss'],
} )
export class CreateOrderPage implements OnInit {
  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  apiUrl='agent/create-order';
  userInfoUrl='agent/details';
  branchListUrl='branches';
  settingUrl='settings';
  agentListUrl='agents';
  branchList: any=[];
  setting: any=[];
  agentList: any=[];
  validationsForm: FormGroup;
  receivableAmount: any=0;
  priceToSend: any=0;
  commissionPercentage: any=0;
  platformCommission: any=0;

  oldFormData: any;
  branch: any;
  agent: any;
  branch_id: any;
  agent_id: any;
  userInfo: any=[];


  sending_country_code: any;
  receiving_country_code: any;

  $currency_convert=false;
  $commission: any;
  $USD_rate: any;
  $recipient_amount: any=0;
  platformCommissionDefault: any=0;
  showOrderTypeDetails=false;
  constructor(

    public api: ApiService,
    private helperService: HelperService,
    public formBuilder: FormBuilder,
    private router: Router,
    public route: ActivatedRoute
  ) { }

  validationMessages=this.helperService.validationMessage();


  async ngOnInit() {
    this.oldFormData=localStorage.getItem( 'orderData' )? JSON.parse( localStorage.getItem( 'orderData' ) ):[];
    await this.load();
    await this.getBranchList();
    // await this.getAgentList();
    await this.getUserInfoDetails();
    await this.getSetting();

    this.branch=localStorage.getItem( 'branch' )? localStorage.getItem( 'branch' ):'';
    this.agent=localStorage.getItem( 'agent' )? localStorage.getItem( 'agent' ):'';
    this.branch_id=localStorage.getItem( 'branch_id' )? localStorage.getItem( 'branch_id' ):'';
    this.agent_id=localStorage.getItem( 'agent_id' )? localStorage.getItem( 'agent_id' ):'';
    if ( localStorage.getItem( 'order_type' ) ) { this.showOrderTypeDetails=localStorage.getItem( 'order_type' )=='banking'? true:false; }

    if ( this.agent_id!=='' ) {
      await this.getAgentList( this.oldFormData.recipient_agent_id );
    }

  }

  async load() {
    this.validationsForm=this.formBuilder.group( {
      sender_name: new FormControl(
        this.oldFormData.sender_name? this.oldFormData.sender_name:'',
        Validators.compose( [
          Validators.required
        ] )
      ),
      sender_contact_no: new FormControl(
        this.oldFormData.sender_contact_no? this.oldFormData.sender_contact_no:0,
        Validators.compose( [
          Validators.required
        ] )
      ),

      receiving_currency: new FormControl(
        this.oldFormData.receiving_currency? this.oldFormData.receiving_currency:'zar',
        Validators.compose( [
          Validators.required
        ] )
      ),
      sending_currency: new FormControl(
        this.oldFormData.sending_currency? this.oldFormData.sending_currency:'zar',
        Validators.compose( [
          Validators.required
        ] )
      ),
      price_to_send: new FormControl(
        this.oldFormData.price_to_send? this.oldFormData.price_to_send:this.priceToSend,
        Validators.compose( [
          Validators.required
        ] )
      ),
      commission_percentage: new FormControl(
        this.oldFormData.commission_percentage? this.oldFormData.commission_percentage:this.platformCommissionDefault,
        Validators.compose( [
          Validators.required
        ] )
      ),
      receivable_amount: new FormControl(
        this.oldFormData.receivable_amount? this.oldFormData.receivable_amount:this.receivableAmount,
        Validators.compose( [
          Validators.required
        ] )
      ),
      order_type: new FormControl(
        this.oldFormData.order_type? this.oldFormData.order_type:'normal',
        Validators.compose( [
          Validators.required
        ] )
      ),
      order_type_details: new FormControl(
        this.oldFormData.order_type_details? this.oldFormData.order_type_details:'',
        Validators.compose( [
          // Validators.required
        ] )
      ),
      recipient_name: new FormControl(
        this.oldFormData.recipient_name? this.oldFormData.recipient_name:'',
        Validators.compose( [
          Validators.required
        ] )
      ),
      recipient_contact_no: new FormControl(
        this.oldFormData.recipient_contact_no? this.oldFormData.recipient_contact_no:0,
        Validators.compose( [
          Validators.required
        ] )
      ),
      recipient_passport: new FormControl(
        this.oldFormData.recipient_passport? this.oldFormData.recipient_passport:'',
        Validators.compose( [
          Validators.required
        ] )
      ),
      recipient_branch_id: new FormControl(
        this.oldFormData.recipient_branch_id? this.oldFormData.recipient_branch_id:'',
        Validators.compose( [
          Validators.required
        ] )
      ),


      recipient_agent_id: new FormControl(
        this.oldFormData.recipient_agent_id? this.oldFormData.recipient_agent_id:'',
        Validators.compose( [
          Validators.required
        ] )
      ),
    } );

  }
  async onSubmit( values ) {
    console.log( values );
    values.amount_receive=values.receivable_amount;
    values.recipient_contact_no=`0${values.recipient_contact_no}`;
    values.sender_contact_no=`0${values.sender_contact_no}`;
    values.conversion_rate=localStorage.getItem( 'conversion_rate' );


    localStorage.setItem( 'orderData', JSON.stringify( values ) );
    this.router.navigate( ['/review-order'] );
  }


  /***:- gt branch list -:***/
  async getBranchList() {
    this.api.getApiData( this.branchListUrl, true ).then( ( brnch: any ) => {
      if ( brnch.success ) {
        this.branchList=brnch.data;
      }
    } ).catch( ( err ) => {
      console.log( err );
    } );
  }
  /***:- get user info details -:***/
  async getUserInfoDetails() {
    this.api.authApiGetData( this.userInfoUrl, true ).then( ( usrInfo: any ) => {

      console.log( 'user info', usrInfo );
      if ( usrInfo.success ) {
        this.userInfo=usrInfo.data;
        this.sending_country_code=this.userInfo.branch.country.short_name;
        console.log( this.sending_country_code );
      }
    } ).catch( ( err ) => {
      console.log( err );
    } );
  }
  /***:- gt branch list -:***/
  async getAgentList( branchId: any ) {
    this.api.getApiData( `${this.agentListUrl}?branch_id=${branchId}`, true ).then( ( agnt: any ) => {
      console.log( 'agnt', agnt.data );
      if ( agnt.success ) {
        this.agentList=agnt.data;
      }
    } ).catch( ( err ) => {
      console.log( err );
    } );
  }

  /***:- get all setting -:***/
  async getSetting() {
    this.api.getApiData( this.settingUrl, true ).then( async ( sett: any ) => {
      if ( sett.success ) {
        for await ( const iterator of sett.data ) {
          if ( iterator.key==='platform_commission' ) {
            this.platformCommission=iterator.value;
          }
        }
        this.setting=sett.data;


        this.platformCommissionDefault=this.setting.filter( ( k ) => {
          if ( k.key=='platform_commission' ) {
            return k.value;
          };

        } );

        this.platformCommissionDefault=parseFloat( this.platformCommissionDefault[0].value );
        this.validationsForm.get( 'commission_percentage' ).setValue( this.platformCommissionDefault );

      }
    } ).catch( ( err ) => {
      console.log( err );
    } );
  }


  /***:- update array -:***/
  async keypressInput( e, type ) {
    this.platformCommission=parseFloat( this.platformCommission );

    if ( type=='price_to_send' ) {
      this.updateInput();
    }

    // if(type=='receivable_amount'){
    // const priceToReceived=this.validationsForm.get('receivable_amount').value;
    // this.priceToSend=(priceToReceived/((100+this.platformCommission)/100)).toFixed(2);
    // this.validationsForm.get('price_to_send').setValue(this.priceToSend);
    // }

    setTimeout( () => {
      this.updateInput();
    }, 500 );


  }

  updateInput() {

    const priceToSend=this.validationsForm.get( 'price_to_send' ).value;

    //console.log( `ffffffffffffffff`, ( priceToSend-( ( this.platformCommission/100 )*priceToSend ) ).toFixed( 2 ) );
    /*this.receivableAmount=(priceToSend-((this.platformCommission/100)*priceToSend)).toFixed(2);
    this.validationsForm.get('receivable_amount').setValue(this.receivableAmount);*/

    this.calculations();
  }


  async updateOpt( e, type: string ) {
    if ( type==='branch' ) {
      for await ( const iterator of this.branchList ) {
        if ( iterator.id==e.detail.value ) {
          console.log( 'iterator', iterator );
          localStorage.setItem( 'branch', `${iterator.name}` );
          localStorage.setItem( 'branch_id', iterator.id );
        }
      }

      await this.getAgentList( e.detail.value );
    }
    if ( type==='agent' ) {
      for await ( const iterator of this.agentList ) {
        if ( iterator.id==e.detail.value ) {
          console.log( 'agent', `${iterator.first_name} ${iterator.last_name}` );
          console.log( 'agent_country_code', iterator.branch.country.short_name );
          this.receiving_country_code=iterator.branch.country.short_name;
          localStorage.setItem( 'agent', `${iterator.first_name} ${iterator.last_name}` );
          localStorage.setItem( 'agent_id', iterator.id );
        }
      }
    }

    //console.log( e.detail.value );



    this.getCommissionRate();
    this.calculations();
  }


  select( event: any ) {

    console.log( 'tab', event );
    this.validationsForm.get( 'receivable_amount' ).setValue( '' );
    this.validationsForm.get( 'price_to_send' ).setValue( '' );

    if ( event.target.select ) { // tapped directly on html input
      event.target.select();
    } else if ( event.target.children[0].select ) { // tapped on the wrapper
      event.target.children[0].select();
    }

    this.calculations();
  }

  selectContactNumber( event: any, fieldName ) {
    this.validationsForm.get( `${fieldName}` ).setValue( 0 );
  }

  changeReceivingCurrency( e ) {

    console.log( e.target.value );
    if ( e.target.value=='normal'||e.target.value=='banking' ) {
      this.validationsForm.get( 'order_type_details' ).setValue( '' );
      if ( e.target.value=='normal' ) {
        this.showOrderTypeDetails=false;
      } else {
        this.showOrderTypeDetails=true;

      }
    }

    this.calculations();

  }


  changeSendingCurrency( e ) {

    console.log( e.target.value );

    this.calculations();

  }

  calculations() {
    this.$USD_rate=1;
    this.$currency_convert=false;
    const $sending_currency=this.validationsForm.get( 'sending_currency' ).value;
    const $reciving_currency=this.validationsForm.get( 'receiving_currency' ).value;
    const $sending_amount=this.validationsForm.get( 'price_to_send' ).value;
    this.$commission=parseFloat( this.validationsForm.get( 'commission_percentage' ).value );
    const $sending_country_sname=this.sending_country_code;
    const $reciving_country_sname=this.receiving_country_code;


    if ( $sending_currency!=$reciving_currency ) {
      this.$currency_convert=true;
    }



    /***:- for backend commission rate, no change in frontend -:***/
    if ( $sending_currency=='usd'||$reciving_currency=='usd' ) {

      /*  if ( $sending_country_sname=='RSA'&&$reciving_country_sname=='RSA' ) {
          this.$USD_rate=this.setting.filter( ( k ) => {
            if ( k.key=='SA_USD_Rate' ) {
              return k.value;
            };

          } );
          this.$USD_rate=( `${this.$USD_rate[0].value}` );
        } else {
          this.$USD_rate=this.setting.filter( ( k ) => {
            if ( k.key=='ZIM/ZAM_USD_Rate' ) {
              return k.value;
            };

          } );

          this.$USD_rate=( `${this.$USD_rate[0].value}` );

        }*/
      if ( $sending_country_sname=='RSA'&&$reciving_country_sname=='RSA' ) {
        this.$USD_rate=this.setting.filter( ( k ) => {
          if ( k.key=='SA_USD_Rate' ) {
            return k.value;
          };

        } );
        this.$USD_rate=( this.$USD_rate[0].value );
      } else {

        if ( $sending_country_sname==='RSA'&&( $reciving_country_sname==='ZW'||$reciving_country_sname==='ZM' ) ) {

          if ( $sending_currency=='zar'&&$reciving_currency=='usd' ) {
            this.$USD_rate=this.setting.filter( ( k ) => {
              if ( k.key=='SA_USD_Rate' ) {
                return k.value;
              };

            } );

            this.$USD_rate=( this.$USD_rate[0].value );
          } else {
            this.$USD_rate=this.setting.filter( ( k ) => {
              if ( k.key=='ZIM/ZAM_USD_Rate' ) {
                return k.value;
              };

            } );

            this.$USD_rate=( this.$USD_rate[0].value );
          }


        } else {

          this.$USD_rate=this.setting.filter( ( k ) => {
            if ( k.key=='ZIM/ZAM_USD_Rate' ) {
              return k.value;
            };

          } );

          this.$USD_rate=( this.$USD_rate[0].value );
        }



      }
    }




    // this.$commission = ($sending_amount * (this.$commission/100)).toFixed(2);
    const $commission_amount=this.$commission;
    if ( !this.$currency_convert ) {
      // Same currency

      this.$recipient_amount=( $sending_amount/( ( 100+$commission_amount )/100 ) ).toFixed( 2 );

    } else {

      if ( $sending_country_sname=='RSA'&&$reciving_country_sname=='RSA' ) {
        this.$USD_rate=this.setting.filter( ( k ) => {
          if ( k.key=='SA_USD_Rate' ) {
            return k.value;
          };

        } );
        this.$USD_rate=( this.$USD_rate[0].value );
      } else {

        if ( $sending_country_sname==='RSA'&&( $reciving_country_sname==='ZW'||$reciving_country_sname==='ZM' ) ) {

          if ( $sending_currency=='zar'&&$reciving_currency=='usd' ) {
            this.$USD_rate=this.setting.filter( ( k ) => {
              if ( k.key=='SA_USD_Rate' ) {
                return k.value;
              };

            } );

            this.$USD_rate=( this.$USD_rate[0].value );
          } else {
            this.$USD_rate=this.setting.filter( ( k ) => {
              if ( k.key=='ZIM/ZAM_USD_Rate' ) {
                return k.value;
              };

            } );

            this.$USD_rate=( this.$USD_rate[0].value );
          }


        } else {

          this.$USD_rate=this.setting.filter( ( k ) => {
            if ( k.key=='ZIM/ZAM_USD_Rate' ) {
              return k.value;
            };

          } );

          this.$USD_rate=( this.$USD_rate[0].value );
        }



      }
      // this.$recipient_amount=$sending_amount-$commission_amount;

      // this.$recipient_amount=($sending_amount-(($commission_amount/100)*$sending_amount)).toFixed(2);
      this.$recipient_amount=( $sending_amount/( ( 100+$commission_amount )/100 ) );

      if ( $sending_currency=='zar' ) {
        this.$recipient_amount=( this.$recipient_amount/this.$USD_rate ).toFixed( 2 );
      } else {
        this.$recipient_amount=( this.$recipient_amount*this.$USD_rate ).toFixed( 2 );
      }
    }

    this.validationsForm.get( 'receivable_amount' ).setValue( this.$recipient_amount );
    // this.validationsForm.get( 'price_to_send' ).setValue( $sending_amount );

    localStorage.setItem( 'conversion_rate', this.$USD_rate );
    console.log( `
    'commission_amount'=>${this.$recipient_amount-$sending_amount},
    'commission_percentage'=>${$commission_amount},
    'sending_amount' => ${$sending_amount},
    'sending_currency'=>${$sending_currency},
    'recipient_amount'=>${this.$recipient_amount},
    'sending_country_sname'=>${$sending_country_sname},
    'reciving_country_sname'=>${$reciving_country_sname},
    'recipient_currency'=>${$reciving_currency},
    'commission_currency'=>${$sending_currency},
    'conversion_rate'=>${this.$USD_rate}
    `);
  }


  onFocusOutEvent( event: any ) {

    console.log( event.target.value );
    this.validationsForm.get( 'price_to_send' ).setValue( ( `${( this.validationsForm.get( 'price_to_send' ).value ).toFixed( 2 )}` ) );
  }

  getCommissionRate() {

    this.platformCommissionDefault=this.setting.filter( ( k ) => {
      if ( k.key=='platform_commission' ) {
        return k.value;
      };

    } );

    const $sending_country_sname=this.sending_country_code;
    const $reciving_country_sname=this.receiving_country_code;

    console.log( ` $sending_country_sname=> ${$sending_country_sname},
    $reciving_country_sname=>${$reciving_country_sname} ` );



    if ( $sending_country_sname==$reciving_country_sname ) {
      this.platformCommissionDefault=this.setting.filter( ( k ) => {
        if ( k.key=='platform_commission' ) {
          return k.value;
        };

      } );

      this.platformCommissionDefault=parseFloat( this.platformCommissionDefault[0].value );

    } else if ( $sending_country_sname=='RSA'&&( $reciving_country_sname=='ZW'||$reciving_country_sname=='ZM' ) ) {
      this.platformCommissionDefault=this.setting.filter( ( k ) => {
        if ( k.key=='SA_to_ZIM/ZAM_commission' ) {
          return k.value;
        };

      } );


    } else if ( $sending_country_sname=='ZW'&&$reciving_country_sname=='RSA' ) {
      this.platformCommissionDefault=this.setting.filter( ( k ) => {
        if ( k.key=='ZIM_to_SA_commission' ) {
          return k.value;
        };

      } );

    } else if ( $sending_country_sname=='ZM'&&$reciving_country_sname=='RSA' ) {
      this.platformCommissionDefault=this.setting.filter( ( k ) => {
        if ( k.key=='ZAM_to_SA_commission' ) {
          return k.value;
        };

      } );

    } else if ( $sending_country_sname=='ZW'&&$reciving_country_sname=='ZM' ) {
      this.platformCommissionDefault=this.setting.filter( ( k ) => {
        if ( k.key=='ZIM_to_ZAM_commission' ) {
          return k.value;
        };

      } );


    } else if ( $sending_country_sname=='ZM'&&$reciving_country_sname=='ZW' ) {
      this.platformCommissionDefault=this.setting.filter( ( k ) => {
        if ( k.key=='ZAM_to_ZIM_commission' ) {
          return k.value;
        };

      } );


    }

    this.platformCommissionDefault=parseFloat( this.platformCommissionDefault[0].value );
    console.log( 'this.platformCommissionDefault', this.platformCommissionDefault );
    this.validationsForm.get( 'commission_percentage' ).setValue( this.platformCommissionDefault );
  }
}
