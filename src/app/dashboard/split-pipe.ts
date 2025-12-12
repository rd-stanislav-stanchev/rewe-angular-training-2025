import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'split'
})
export class SplitPipe implements PipeTransform {

  transform(value: string, delimiter: string): string[] {
    if (value.indexOf(delimiter) === -1) {
      return [value];
    }
    return value.split(delimiter);
  }

}
