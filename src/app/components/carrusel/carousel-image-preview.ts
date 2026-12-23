import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-carousel-image-preview',
  templateUrl: './carousel-image-preview.html',
  styleUrl: './carousel-image-preview.css'
})
export class CarouselImagePreview {
  readonly image = input.required<{ src: string; alt: string }>();
  readonly closed = output<void>();

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }
}
