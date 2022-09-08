import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CashPayoutListPageRoutingModule } from './cash-payout-list-routing.module';

import { CashPayoutListPage } from './cash-payout-list.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CashPayoutListPageRoutingModule
  ],
  declarations: [CashPayoutListPage]
})
export class CashPayoutListPageModule {}
