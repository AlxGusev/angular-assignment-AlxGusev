import { Component, input, output } from '@angular/core';
import { Task } from '../task/task';
import { TaskData } from '../task/model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-tasklist',
    templateUrl: `./tasklist.html`,
    imports: [CommonModule, FormsModule, Task],
    styleUrl: `./tasklist.css`,
})
export class Tasklist {
    tasks = input<TaskData[]>();
    remove = output<number>();
}