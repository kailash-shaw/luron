import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FundTransferPageRoutingModule } from './fund-transfer-routing.module';

import { FundTransferPage } from './fund-transfer.page';
import { IonicSelectableModule } from 'ionic-selectable';

@NgModule( {
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    FundTransferPageRoutingModule,
    IonicSelectableModule
  ],
  declarations: [FundTransferPage]
} )
export class FundTransferPageModule { }
