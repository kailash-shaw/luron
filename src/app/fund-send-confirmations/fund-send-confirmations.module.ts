import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FundSendConfirmationsPageRoutingModule } from './fund-send-confirmations-routing.module';

import { FundSendConfirmationsPage } from './fund-send-confirmations.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FundSendConfirmationsPageRoutingModule
  ],
  declarations: [FundSendConfirmationsPage]
})
export class FundSendConfirmationsPageModule {}
