import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload-modal.html',
  styleUrls: ['./upload-modal.scss']
})
export class UploadModalComponent {
removeFile(_t17: number) {
throw new Error('Method not implemented.');
}
files: any;
onFileSelect($event: Event) {
throw new Error('Method not implemented.');
}

  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }
}
