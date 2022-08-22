import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaymentsPage } from './payments.page';

const routes: Routes = [
  {
    path: '',
    component: PaymentsPage,
    children:[
        { path: '',
      redirectTo: '/payments/disbursed-payment',
      pathMatch: 'full'
    },
      {
          path: 'disbursed-payment',
          children: [{
            path:'',
            loadChildren: () => import('./disbursed-payment/disbursed-payment.module').then( m => m.DisbursedPaymentPageModule)
          }],

        },
  {
    path: 'received-payment',
    children:[{
      path:'',
      loadChildren: () => import('./received-payment/received-payment.module').then( m => m.ReceivedPaymentPageModule)
    }],

  }
    ]
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaymentsPageRoutingModule {}
