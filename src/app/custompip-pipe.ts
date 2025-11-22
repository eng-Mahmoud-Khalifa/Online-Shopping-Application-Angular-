import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custompip'
})
export class CustompipPipe implements PipeTransform {

  transform(value: string, args:number): string {
    return value.slice(0,args)+ "...";
  }

}
