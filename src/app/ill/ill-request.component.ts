import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface IllRequestData {
  title: string;
  author: string;
  status: string;
  type: string;
  count: number;
}


@Component({
  selector: 'ill-request',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <div>
        <p>{{ item.title }}
        @if (item.author) {
          / {{ item.author }}
        }
        </p>
        @if (item.status) {
          <p>{{ item.status }}</p>
        }
      </div>
    </div>
  `
})
export class IllRequestComponent {
  @Input() item!: IllRequestData;
}
