import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListAllFundPageRoutingModule } from './list-all-fund-routing.module';

import { ListAllFundPage } from './list-all-fund.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ListAllFundPageRoutingModule
  ],
  declarations: [ListAllFundPage]
})
export class ListAllFundPageModule {}
