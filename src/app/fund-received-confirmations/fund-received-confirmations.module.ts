import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FundReceivedConfirmationsPageRoutingModule } from './fund-received-confirmations-routing.module';

import { FundReceivedConfirmationsPage } from './fund-received-confirmations.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FundReceivedConfirmationsPageRoutingModule
  ],
  declarations: [FundReceivedConfirmationsPage]
})
export class FundReceivedConfirmationsPageModule {}
