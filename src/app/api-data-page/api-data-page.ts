import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../service/taskservice';
import { Tasklist } from '../tasklist/tasklist';

@Component({
    selector: 'app-api-data-page',
    imports: [CommonModule, Tasklist],
    templateUrl: './api-data-page.html',
    styleUrl: './api-data-page.css'
})
export class ApiDataPage implements OnInit {
    taskService = inject(TaskService);

    ngOnInit(): void {
        this.taskService.loadTasksFromApiOnce();
    }

    onRemove(id: number) {
        this.taskService.removeTask(id);
    }
}
