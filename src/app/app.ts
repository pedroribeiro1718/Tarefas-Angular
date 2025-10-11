import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TarefaService } from './core/services/tarefa';
import { Navbar } from './components/shared/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  private tarefaService = inject(TarefaService);

  ngOnInit() {
    this.tarefaService.getAll().subscribe({
      next: (data) => {
        // console.table(data);
        for(const tarefa of data) {
          console.log(`Id da tarefa........: ${tarefa.id}`);
          console.log(`Nome................: ${tarefa.nome}`);
          console.log(`Data................: ${tarefa.data}`);
          console.log(`Hora de início......: ${tarefa.hora_inicio}`);
          console.log(`Hora de fim.........: ${tarefa.hora_fim}`);
          console.log(`Prioridade..........: ${tarefa.prioridade}`);
          console.log(`Finalizado..........: ${tarefa.finalizada}`);
          console.log(`...`);
        }
      },
      error: (e) => {
        console.log(e.error);
      }
    })
  }

}
