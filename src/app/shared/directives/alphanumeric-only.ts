import { Directive, ElementRef, HostListener, Input, Output, EventEmitter } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: 'input[alphaOnly]'
})
export class AlphanumericOnlyDirective {

@Output() valueChange = new EventEmitter()
  constructor(private _el: ElementRef) { }

  @HostListener('input', ['$event']) onInputChange(event:any) {
    const initalValue = this._el.nativeElement.value;
    const newValue = initalValue.replace(/[^A-Za-z0-9 ]/gi,'');
       this._el.nativeElement.value = newValue;
      //  console.log(this._el.nativeElement.value);
       this.valueChange.emit(newValue);
    if ( initalValue !== this._el.nativeElement.value) {
      event.stopPropagation();
    }
  }

}