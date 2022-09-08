import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CashPayoutListPage } from './cash-payout-list.page';

const routes: Routes = [
  {
    path: '',
    component: CashPayoutListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CashPayoutListPageRoutingModule {}
