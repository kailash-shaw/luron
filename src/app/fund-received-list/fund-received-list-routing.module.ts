import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FundReceivedListPage } from './fund-received-list.page';

const routes: Routes = [
  {
    path: '',
    component: FundReceivedListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FundReceivedListPageRoutingModule {}
