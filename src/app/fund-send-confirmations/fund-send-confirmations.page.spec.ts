import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FundSendConfirmationsPage } from './fund-send-confirmations.page';

describe('FundSendConfirmationsPage', () => {
  let component: FundSendConfirmationsPage;
  let fixture: ComponentFixture<FundSendConfirmationsPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FundSendConfirmationsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FundSendConfirmationsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
