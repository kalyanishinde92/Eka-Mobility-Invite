import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NumbersOnlyInputDirective } from './directives/numbersonly';
import { AlphanumericOnlyDirective } from './directives/alphanumeric-only';
import { AlphabetOnlyDirective } from './directives/alphabet-only.directive';
import { NumericDirective } from './directives/only-number.directive';

@NgModule({
  declarations: [NumbersOnlyInputDirective,AlphanumericOnlyDirective,AlphabetOnlyDirective,NumericDirective],
  imports: [
    CommonModule
  ],
  exports:[
    NumbersOnlyInputDirective,
    AlphanumericOnlyDirective,
    AlphabetOnlyDirective,
    NumericDirective
  ]
})
export class SharedModule { }
