import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PendingAmountListPage } from './pending-amount-list.page';

const routes: Routes = [
  {
    path: '',
    component: PendingAmountListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PendingAmountListPageRoutingModule {}
