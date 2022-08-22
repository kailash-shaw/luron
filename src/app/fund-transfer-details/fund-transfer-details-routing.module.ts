import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FundTransferDetailsPage } from './fund-transfer-details.page';

const routes: Routes = [
  {
    path: '',
    component: FundTransferDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FundTransferDetailsPageRoutingModule {}
