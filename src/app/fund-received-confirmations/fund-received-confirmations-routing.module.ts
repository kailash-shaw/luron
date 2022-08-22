import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FundReceivedConfirmationsPage } from './fund-received-confirmations.page';

const routes: Routes = [
  {
    path: '',
    component: FundReceivedConfirmationsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FundReceivedConfirmationsPageRoutingModule {}
