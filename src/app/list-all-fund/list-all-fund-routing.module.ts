import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListAllFundPage } from './list-all-fund.page';

const routes: Routes = [
  {
    path: '',
    component: ListAllFundPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListAllFundPageRoutingModule {}
