import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-order-closed',
  templateUrl: './order-closed.page.html',
  styleUrls: ['./order-closed.page.scss'],
})
export class OrderClosedPage implements OnInit {

  constructor(private router: Router,) { }

  ngOnInit() {
  }

   async backToEdit() {
    this.router.navigate( ['/dashboard'] );
  }

}
