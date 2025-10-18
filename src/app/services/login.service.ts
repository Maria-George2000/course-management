import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
     key ='storage-key';
        token:string ='';
  private _isLoggedIn = new BehaviorSubject<boolean>(false);
   
  isLoggedIn$ = this._isLoggedIn.asObservable();
  constructor() { }
  login(){
    localStorage.setItem(this.key,this.token);
    this._isLoggedIn.next(true);
  }
  logout(){
    this._isLoggedIn.next(false);
     localStorage.removeItem(this.key);
  }
}
