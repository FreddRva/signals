import { Component, computed, effect, Signal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  //signal

  variable1 : number = 25;
  variable2 = signal("Hola");
  
  //singal computed
  
  price = signal(1.50);
  quantity = signal(45);
  total = computed(()=> this.price()*this.quantity());

  incrementar(){
    this.quantity.update((val)=>val+1)
    this.count.update((val)=>val+1)
  }

  decrementar(){
    this.quantity.update((val)=>{
      return val === 0 ? 0: val - 1
    })
  }

  //efecto

  count = signal(0);
  countEffect = effect(()=>{
    console.log(`La variable aumento en ${this.count()}`)
  })

}
