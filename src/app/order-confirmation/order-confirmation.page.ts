import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-order-confirmation',
  templateUrl: './order-confirmation.page.html',
  styleUrls: ['./order-confirmation.page.scss'],
})
export class OrderConfirmationPage implements OnInit {

  code: any;
  constructor(
     public route: ActivatedRoute,
       private router: Router,
  ) { }

  ngOnInit() {
    this.code = this.route.snapshot.paramMap.get( 'code' );
  }


  async backToEdit() {
    this.router.navigateByUrl('/dashboard', {skipLocationChange: true}).then(() => {
this.router.navigate(['/dashboard']);
});
    // this.router.navigate( ['/dashboard'] );
  }

}
