import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReceiverInformationPageRoutingModule } from './receiver-information-routing.module';

import { ReceiverInformationPage } from './receiver-information.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    ReceiverInformationPageRoutingModule
  ],
  declarations: [ReceiverInformationPage]
})
export class ReceiverInformationPageModule {}
