import { Component, Input, Output, SimpleChanges, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { MessageDialogComponent } from '../message-dialog/message-dialog.component';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
galleryImages: string[] = [];

@Input() pictures!: string[];
@Output() galleryChanged = new EventEmitter<string[]>();
@ViewChild('fileInput') fileInput!: ElementRef;
constructor(private dialog: MatDialog, private shared: SharedService){}

ngOnChanges(changes: SimpleChanges): void {

    if (changes['pictures'] && this.pictures) this.galleryImages=this.pictures
    if (changes['pictures'] && this.galleryImages.length === 0) this.fileInput.nativeElement.value = '';
}

arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}


onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    Array.from(input.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
              const arrayBuffer = reader.result as ArrayBuffer;
              const base64 = this.arrayBufferToBase64(arrayBuffer);
              this.galleryImages.push('data:image/jpeg;base64,' + base64);
        };
        reader.readAsArrayBuffer(file);
    });
      this.galleryChanged.emit(this.galleryImages);
}

detetePicture(imageSrc: string): void {
this.shared.messageBox("<br/>Do you want to delete the selected picture?<br/>", true).subscribe(result => {
    if (result?.action === 'YES') {
      const index = this.galleryImages.findIndex(picture => picture === imageSrc);
    if (index !== -1) {
        this.galleryImages.splice(index, 1);
        this.galleryChanged.emit(this.galleryImages);
    }
    }
  });
}

}
