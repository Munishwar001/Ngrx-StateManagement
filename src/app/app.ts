import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { decrement, increment, reset } from './counter/counter.actions';
@Component({
  selector: 'app-root',
  imports: [CommonModule ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  counts: Observable<number>;
  protected readonly title = signal('myState');

  constructor(private store: Store<{ count: number }>) {
    this.counts = this.store.select('count');
  }
   Increment(){
       this.store.dispatch(increment());
    }

     Decrement(){
       this.store.dispatch(decrement());
    }

    Reset(){
       this.store.dispatch(reset());
    }
}
