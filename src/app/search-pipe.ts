import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(items: any[], searchText: string, properties: string[]): any[] {
    if (!items) return [];
    if (!searchText) return items;

    searchText = searchText.toLowerCase();

    return items.filter(item => {
      return properties.some(prop => {
        const value = this.getPropertyValue(item, prop);
        if (typeof value === 'string' || typeof value === 'number') {
          return value.toString().toLowerCase().includes(searchText);
        }
        return false;
      });
    });
  }

  private getPropertyValue(obj: any, path: string): any {
    return path.split('.').reduce((prev, curr) => {
      return prev ? prev[curr] : null;
    }, obj);
  }

}
