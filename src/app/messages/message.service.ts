import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private messages$ = new BehaviorSubject<string[]>([]);
  private messages: string[] = [];

  public subscribe(cb: (messages: string[]) => void) {
    return this.messages$.subscribe(cb);
  }

  add(message: string) {
    this.messages.push(message);
    this.messages$.next([...this.messages]);
  }
}
