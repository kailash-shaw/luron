import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FundSendListPageRoutingModule } from './fund-send-list-routing.module';

import { FundSendListPage } from './fund-send-list.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FundSendListPageRoutingModule
  ],
  declarations: [FundSendListPage]
})
export class FundSendListPageModule {}
