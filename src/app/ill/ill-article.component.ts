import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface IllArticleData {
  url: string;
  title: string;
  jtitle: string;
  author: string;
  status: string;
  count: number;
  expires: string;
}

@Component({
  selector: 'ill-article',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <div>
        <p>
          <a [href]="item.url" target="_blank">{{ item.title }}</a>
        @if (item.author) {
          / {{ item.author }}
        }
        <p>
        @if (item.status) {
          {{ item.status }}<br />
        }
          Expires {{ item.expires }}</p>
      </div>
    </div>
  `
})
export class IllArticleComponent {
  @Input() item!: IllArticleData;
}
