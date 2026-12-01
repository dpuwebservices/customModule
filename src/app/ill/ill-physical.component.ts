import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface IllPhysicalData {
  title: string;
  author: string;
  status: string;
  dueDate: string;
  type: string;
  count: number;
}


@Component({
  selector: 'ill-physical',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <div>
        <p>
        {{ item.title }}
        @if (item.author) {
          / {{ item.author }}
        }
        </p>
        @if (item.status || item.dueDate) {
          <p>
          @if (item.status) {
            {{ item.status }} <br />
          }
          @if (item.dueDate) {
            Due {{ item.dueDate }}
          }
          </p>
        }
      </div>
    </div>
  `
})
export class IllPhysicalComponent {
  @Input() item!: IllPhysicalData;
}
