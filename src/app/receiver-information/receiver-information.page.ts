import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';



@Component({
  selector: 'app-receiver-information',
  templateUrl: './receiver-information.page.html',
  styleUrls: ['./receiver-information.page.scss'],
})
export class ReceiverInformationPage implements OnInit {
res: any;
  keepLogin = true;
  loginErr = {
    errStatus: false,
    msg: ''
  };
 apiUrl = 'agent/create-order';
 orderUrl='agent/order-details-using-code';
 validationsForm: FormGroup;
  constructor(
     public api: ApiService,
      public formBuilder: FormBuilder,
    private router: Router,
     private helperService: HelperService,
    public route: ActivatedRoute
  ) { }
 validationMessages = this.helperService.validationMessage();
  async ngOnInit() {
    await this.load();
  }


async load() {
    this.validationsForm = this.formBuilder.group({
      code: new FormControl(
        '',
        Validators.compose([
          Validators.required
        ])
      ),
    });

  }
   async onSubmit( values ) {
    console.log(values.code);
    this.api.authApiGetData(`${this.orderUrl}?code=${values.code}`,true).then((orderInfo: any)=>{
      if(orderInfo.success){
       this.router.navigate( [`/receiver-details/${values.code}`] );
      }else{
        this.loginErr.errStatus=true;
        this.loginErr.msg=orderInfo.message;
        // success.false
      }
    }).catch((err)=>{
      console.log(err);
    });


  }

   async backToDashboard() {
    this.router.navigate( ['/dashboard'] );
  }

}
