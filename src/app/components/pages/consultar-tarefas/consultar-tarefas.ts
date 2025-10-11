import { Component, inject, signal } from '@angular/core';
import { TarefaService } from '../../../core/services/tarefa';
import { Tarefa } from '../../../core/models/tarefa';


@Component({
  selector: 'app-consultar-tarefas',
  imports: [],
  templateUrl: './consultar-tarefas.html',
  styleUrl: './consultar-tarefas.css'
})
export class ConsultarTarefas {

  tarefas = signal<Tarefa[]>([]);

  private tarefaService = inject(TarefaService);

  ngOnInit() {
    this.tarefaService.getAll().subscribe({
      next: (data) => {
        this.tarefas.set(data);
      },
      error: (e) => {
        console.log(e.error);
      }
    })
  }
}
