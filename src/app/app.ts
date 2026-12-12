import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { LoadingService } from '@core/services/loading.service';
import { Navbar } from '@shared/components/navbar/navbar';
import { Chatbot } from '@features/chatbot/components/chatbot/chatbot';

@Component({ selector: 'app-root', standalone: true, imports: [RouterOutlet, Navbar, Chatbot], templateUrl: './app.html', styleUrl: './app.css' })
export class App {
  auth = inject(AuthService);
  loading = inject(LoadingService);
}
