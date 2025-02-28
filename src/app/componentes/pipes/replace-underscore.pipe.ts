import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'replaceUnderscore'
})
export class ReplaceUnderscorePipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    return value ? value.replace(/_/g, ' ') : '';
  }

}
