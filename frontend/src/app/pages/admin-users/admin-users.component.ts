import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthService, Usuario } from '../../services/auth.service';

@Component({
    selector: 'app-admin-users',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin-users.component.html',
    styleUrls: ['./admin-users.component.css']
})
export class AdminUsersComponent implements OnInit {

    _usuarios: Usuario[] = [];
    _message: string = '';

    constructor(
        private _authService: AuthService
    ) { }

    ngOnInit(): void {
        this.getUsuarios();
    }

    getUsuarios(): void {
        this._authService.getUsuarios()
            .subscribe({
                next: (data: Usuario[]) => {
                    this._usuarios = data;
                },
                error: (error: unknown) => {
                    console.error('Error fetching usuarios:', error);
                    this._message = 'No autoritzat o error en carregar usuaris';
                }
            });
    }
}