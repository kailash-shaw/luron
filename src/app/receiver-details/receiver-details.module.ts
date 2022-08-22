import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReceiverDetailsPageRoutingModule } from './receiver-details-routing.module';

import { ReceiverDetailsPage } from './receiver-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    ReceiverDetailsPageRoutingModule
  ],
  declarations: [ReceiverDetailsPage]
})
export class ReceiverDetailsPageModule {}
