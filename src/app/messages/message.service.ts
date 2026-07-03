import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private _messages = new BehaviorSubject<string[]>([]);
  public readonly messages$ = this._messages.asObservable();

  private get messages() {
    return this._messages.value;
  }

  add(message: string) {
    this._messages.next([...this.messages, message]);
  }
}
