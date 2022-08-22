import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';




@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
})
export class ForgotPasswordPage implements OnInit {
res: any;
  keepLogin = true;
  loginErr = {
    color:'danger',
    errStatus: false,
    msg: ''
  };
 apiUrl = 'forgot-password';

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
      email: new FormControl(
        '',
        Validators.compose([
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')
        ])
      ),
    });

  }
   async onSubmit( values ) {
    console.log(values.email);
    this.api.postApiData(`${this.apiUrl}`,true).then((orderInfo: any)=>{
      if(orderInfo.success){
         this.loginErr.errStatus=true;
        this.loginErr.msg=orderInfo.message;
        this.loginErr.color='success';
      //  this.router.navigate( [`/login`] );
      }else{
        this.loginErr.errStatus=true;
        this.loginErr.msg=orderInfo.message;
        this.loginErr.color='danger';
      }
    }).catch((err)=>{
      console.log(err);
    });


  }

   async backToDashboard() {
    this.router.navigate( ['/login'] );
  }
}
