import { Pipe, PipeTransform } from '@angular/core';
import dayjs from 'dayjs';

@Pipe({
  name: 'dayjsDateFormat'
})
export class DayjsDatePipe implements PipeTransform {
  transform(value: dayjs.Dayjs | null | undefined, format: string = 'DD/MM/YYYY'): string {
    return value && dayjs(value).isValid() ? dayjs(value).format(format) : 'Fecha inválida';
  }
}
