import { Component } from '@angular/core';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { IllLoansOverviewComponent } from '../ill/ill-loans-overview.component';
import { SpringshareEquipmentOverviewComponent } from '../springshare/springshare-equipment-overview.component';

@Component({
  selector: 'account-addons',
  standalone: true,
  imports: [CommonModule, IllLoansOverviewComponent, SpringshareEquipmentOverviewComponent, NgIf, NgFor],
  template: '<ill-loans-overview /><springshare-equipment-overview />',
})
export class AccountAddons {}

