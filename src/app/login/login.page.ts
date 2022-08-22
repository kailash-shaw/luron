
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';


import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';



@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  res: any;
  keepLogin = true;
  loginErr = {
    errStatus: false,
    msg: ''
  };
 apiUrl = 'agent/login';
  validationsForm: FormGroup;



  constructor(

    public api: ApiService,
    private helperService: HelperService,
    public formBuilder: FormBuilder,
    private router: Router,
    public route: ActivatedRoute
  ) { }

 validationMessages = this.helperService.validationMessage();


  async ngOnInit() {

    await this.load();
  }

  async load() {
    this.validationsForm = this.formBuilder.group({
      password: new FormControl(
        '',
        Validators.compose([
          Validators.minLength(5),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ])
      ),
      email: new FormControl(
        '',
        Validators.compose([
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')
        ])
      ),
      rememberMe: new FormControl(''),
    });

  }
  async onSubmit( values ) {
    await this.api.postApiData( this.apiUrl, values, true ).then(
      async ( res: any ) => {
        if ( res.success ) {
          localStorage.setItem('access_token', res.access_token);
          localStorage.setItem('userData', JSON.stringify(res.userdata));
              localStorage.setItem('rememberMe', values.rememberMe);

          this.router.navigate( [`/dashboard`] );
        } else {
          this.loginErr.errStatus = true;
          this.loginErr.msg = 'Invalid login credentials! Please provide correct login credentials.';

          setTimeout( () => {
            this.loginErr.errStatus = false;
            this.loginErr.msg = '';
          }, 10000 );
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
