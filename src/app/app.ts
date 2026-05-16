import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  tasks = signal([{
    id: 0,
    title: "Make  today's Todo list",
    completed: false
  }])

  title = signal('');
  
  addTask(){
    if(this.title()){
      this.tasks.update((item) => ([
        ...item, {
          id: this.tasks().length,
          title: this.title(),
          completed: false
        }
      ]))
      this.title.set('');
    }
  }

  deleteTask(id: number){
    this.tasks.update((tasks) => tasks.filter(tasks => tasks.id != id))
  }
}
