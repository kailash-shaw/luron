import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FundReceivedConfirmationsPage } from './fund-received-confirmations.page';

describe('FundReceivedConfirmationsPage', () => {
  let component: FundReceivedConfirmationsPage;
  let fixture: ComponentFixture<FundReceivedConfirmationsPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FundReceivedConfirmationsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FundReceivedConfirmationsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
