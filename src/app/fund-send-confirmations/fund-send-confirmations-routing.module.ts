import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FundSendConfirmationsPage } from './fund-send-confirmations.page';

const routes: Routes = [
  {
    path: '',
    component: FundSendConfirmationsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FundSendConfirmationsPageRoutingModule {}
