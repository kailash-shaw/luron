import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PendingAmountListPageRoutingModule } from './pending-amount-list-routing.module';

import { PendingAmountListPage } from './pending-amount-list.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PendingAmountListPageRoutingModule
  ],
  declarations: [PendingAmountListPage]
})
export class PendingAmountListPageModule {}
