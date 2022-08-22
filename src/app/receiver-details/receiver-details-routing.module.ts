import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReceiverDetailsPage } from './receiver-details.page';

const routes: Routes = [
  {
    path: '',
    component: ReceiverDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReceiverDetailsPageRoutingModule {}
