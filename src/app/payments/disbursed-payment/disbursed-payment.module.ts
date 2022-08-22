import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DisbursedPaymentPageRoutingModule } from './disbursed-payment-routing.module';

import { DisbursedPaymentPage } from './disbursed-payment.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DisbursedPaymentPageRoutingModule
  ],
  declarations: [DisbursedPaymentPage]
})
export class DisbursedPaymentPageModule {}
