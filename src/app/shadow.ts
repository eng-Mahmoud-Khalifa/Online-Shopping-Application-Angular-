
import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appShadow]',
  host:{'(mouseover)':'onMouseEnter()','(mouseout)':'onMouseLeave()'}
})
export class Shadow {

  constructor(private el: ElementRef) {}

  onMouseEnter() {
    const parent = this.el.nativeElement.parentElement.parentElement;
    if (parent) {
      parent.classList.add('shadow-lg', 'transition-shadow'); 
    }
  }

  onMouseLeave() {
       const parent = this.el.nativeElement.parentElement.parentElement;

    if (parent) {
      parent.classList.remove('shadow-lg');
    }
  }
}
