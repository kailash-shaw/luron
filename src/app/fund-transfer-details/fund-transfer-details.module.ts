import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FundTransferDetailsPageRoutingModule } from './fund-transfer-details-routing.module';

import { FundTransferDetailsPage } from './fund-transfer-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FundTransferDetailsPageRoutingModule
  ],
  declarations: [FundTransferDetailsPage]
})
export class FundTransferDetailsPageModule {}
