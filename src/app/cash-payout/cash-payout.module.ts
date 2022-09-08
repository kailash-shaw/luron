import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CashPayoutPageRoutingModule } from './cash-payout-routing.module';

import { CashPayoutPage } from './cash-payout.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    CashPayoutPageRoutingModule
  ],
  declarations: [CashPayoutPage]
})
export class CashPayoutPageModule {}
