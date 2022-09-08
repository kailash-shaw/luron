import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CashPayoutConfirmationPage } from './cash-payout-confirmation.page';

const routes: Routes = [
  {
    path: '',
    component: CashPayoutConfirmationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CashPayoutConfirmationPageRoutingModule {}
