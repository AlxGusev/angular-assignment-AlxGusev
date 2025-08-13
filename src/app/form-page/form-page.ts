import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../service/taskservice';

@Component({
    selector: 'app-form-page',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './form-page.html',
    styleUrl: './form-page.css'
})
export class FormPage {
    private fb = inject(FormBuilder);
    private router = inject(Router);
    private taskService = inject(TaskService);

    taskForm = this.fb.group({
        title: ['', [Validators.required, Validators.minLength(2)]],
    });

    onSubmit() {
        const title = (this.taskForm.value.title || '').trim();
        if (!title) return;
        this.taskService.addTask(title);
        this.router.navigate(['/tasks']);
    }
}
