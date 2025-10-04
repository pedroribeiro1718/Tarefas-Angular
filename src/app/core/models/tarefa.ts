export interface Tarefa {
    id: number,
    nome: string,
    data : string,
    hora_inicio: string,
    hora_fim: string,
    prioridade: 'Alta' | 'Média' | 'Baixa',
    finalizada: boolean
}