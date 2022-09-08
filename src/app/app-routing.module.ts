import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

import { LoginCheckService } from './services/login-check.service';
import { CheckLoginService } from './services/check-login.service';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    canActivate: [LoginCheckService],
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'forgot-password',
    canActivate: [LoginCheckService],
    loadChildren: () => import('./forgot-password/forgot-password.module').then( m => m.ForgotPasswordPageModule)
  },
  {
    path: 'dashboard',
    canActivate: [CheckLoginService],
    loadChildren: () => import('./dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
  {
    path: 'create-order',
    canActivate: [CheckLoginService],
    loadChildren: () => import('./create-order/create-order.module').then( m => m.CreateOrderPageModule)
  },
  {
    path: 'order-confirmation/:code',
    canActivate: [CheckLoginService],
    loadChildren: () => import('./order-confirmation/order-confirmation.module').then( m => m.OrderConfirmationPageModule)
  },
  {
    path: 'review-order',
    canActivate: [CheckLoginService],
    loadChildren: () => import('./review-order/review-order.module').then( m => m.ReviewOrderPageModule)
  },
  {
    path: 'receiver-information',
     canActivate: [CheckLoginService],
    loadChildren: () => import('./receiver-information/receiver-information.module').then( m => m.ReceiverInformationPageModule)
  },
  {
    path: 'receiver-details/:code',
     canActivate: [CheckLoginService],
    loadChildren: () => import('./receiver-details/receiver-details.module').then( m => m.ReceiverDetailsPageModule)
  },

  {
    path: 'payments',
    canActivate: [CheckLoginService],
    loadChildren: () => import('./payments/payments.module').then( m => m.PaymentsPageModule)
  },
  {
    path: 'order-closed',
    canActivate: [CheckLoginService],
    loadChildren: () => import('./order-closed/order-closed.module').then( m => m.OrderClosedPageModule)
  },
  {
    path: 'fund-transfer',
    loadChildren: () => import('./fund-transfer/fund-transfer.module').then( m => m.FundTransferPageModule)
  },
  {
    path: 'list-all-fund',
    loadChildren: () => import('./list-all-fund/list-all-fund.module').then( m => m.ListAllFundPageModule)
  },
  {
    path: 'fund-transfer-details/:id',
    loadChildren: () => import('./fund-transfer-details/fund-transfer-details.module').then( m => m.FundTransferDetailsPageModule)
  },
  {
    path: 'fund-received-list',
    loadChildren: () => import('./fund-received-list/fund-received-list.module').then( m => m.FundReceivedListPageModule)
  },
  {
    path: 'fund-send-list',
    loadChildren: () => import('./fund-send-list/fund-send-list.module').then( m => m.FundSendListPageModule)
  },
  {
    path: 'fund-send-confirmations',
    loadChildren: () => import('./fund-send-confirmations/fund-send-confirmations.module').then( m => m.FundSendConfirmationsPageModule)
  },
  {
    path: 'fund-received-confirmations',
    loadChildren: () => import('./fund-received-confirmations/fund-received-confirmations.module').then( m => m.FundReceivedConfirmationsPageModule)
  },  {
    path: 'cash-payout',
    loadChildren: () => import('./cash-payout/cash-payout.module').then( m => m.CashPayoutPageModule)
  },
  {
    path: 'cash-payout-confirmation',
    loadChildren: () => import('./cash-payout-confirmation/cash-payout-confirmation.module').then( m => m.CashPayoutConfirmationPageModule)
  },
  {
    path: 'cash-payout-list',
    loadChildren: () => import('./cash-payout-list/cash-payout-list.module').then( m => m.CashPayoutListPageModule)
  },
  {
    path: 'pending-amount-list',
    loadChildren: () => import('./pending-amount-list/pending-amount-list.module').then( m => m.PendingAmountListPageModule)
  },



];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
