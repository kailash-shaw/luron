import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FundReceivedListPageRoutingModule } from './fund-received-list-routing.module';

import { FundReceivedListPage } from './fund-received-list.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FundReceivedListPageRoutingModule
  ],
  declarations: [FundReceivedListPage]
})
export class FundReceivedListPageModule {}
