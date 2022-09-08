import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CashPayoutConfirmationPageRoutingModule } from './cash-payout-confirmation-routing.module';

import { CashPayoutConfirmationPage } from './cash-payout-confirmation.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CashPayoutConfirmationPageRoutingModule
  ],
  declarations: [CashPayoutConfirmationPage]
})
export class CashPayoutConfirmationPageModule {}
