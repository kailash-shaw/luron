import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReceiverInformationPage } from './receiver-information.page';

const routes: Routes = [
  {
    path: '',
    component: ReceiverInformationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReceiverInformationPageRoutingModule {}
