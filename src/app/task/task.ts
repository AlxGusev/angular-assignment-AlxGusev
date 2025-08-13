import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskData } from '../task/model';

@Component({
    selector: 'app-task',
    standalone: true,
    imports: [CommonModule],
    templateUrl: `./task.html`,
    styleUrl: `./task.css`
})
export class Task {
    task = input<TaskData>();
    delete = output<number>();

    onDelete() {
        const task = this.task();
        if (task) {
            this.delete.emit(task.id);
        }
    }
}