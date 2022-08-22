import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DisbursedPaymentPage } from './disbursed-payment.page';

const routes: Routes = [
  {
    path: '',
    component: DisbursedPaymentPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DisbursedPaymentPageRoutingModule {}
