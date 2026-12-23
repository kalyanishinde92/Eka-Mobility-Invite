import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  private visiCateStatusSource = new BehaviorSubject<string>('');
  visiCateStatus$ = this.visiCateStatusSource.asObservable();

  updateVisiCateStatus(status: string): void {
    this.visiCateStatusSource.next(status);
  }
}
