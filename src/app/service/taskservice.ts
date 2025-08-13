import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TaskData } from '../task/model';

@Injectable({ providedIn: 'root' })
export class TaskService {
    private http = inject(HttpClient);

    tasks: TaskData[] = [];
    private loaded = false;

    loadTasksFromApiOnce(): void {
        if (this.loaded) return;
        this.loaded = true;

        this.http.get<TaskData[]>('https://jsonplaceholder.typicode.com/todos?_limit=5')
            .subscribe({
                next: data => this.tasks = data.map(d => ({ id: d.id, title: d.title })),
                error: () => { console.error() }
            });
    }

    addTask(title: string): void {
        const nextId = (this.tasks.at(-1)?.id ?? 0) + 1;
        this.tasks = [...this.tasks, { id: nextId, title }];
    }

    removeTask(id: number): void {
        this.tasks = this.tasks.filter(t => t.id !== id);
    }
}