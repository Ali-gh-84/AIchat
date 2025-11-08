import { Pipe, PipeTransform } from '@angular/core';
import {DomSanitizer, SafeHtml} from '@angular/platform-browser';

@Pipe({
  name: 'newLine',
  standalone: true
})
export class NewLinePipe implements PipeTransform {

  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string): SafeHtml {
    if (!value) return '';
    const html = value
      .replace(/\./g, '.<br>')
      .replace(/\?/g, '?<br>')
      .replace(/\!/g, '!<br>')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/\#/g, '')
      .replace(/\-/g, '')

    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
