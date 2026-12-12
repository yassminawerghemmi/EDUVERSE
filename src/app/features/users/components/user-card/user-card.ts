import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { InitialsPipe } from '@shared/pipes/initials-pipe';
import { Tooltip } from '@shared/directives/tooltip.directive';
import { User } from '../../models/user.model';

@Component({ selector: 'app-user-card', standalone: true, imports: [DatePipe, InitialsPipe, Tooltip], templateUrl: './user-card.html', styleUrl: './user-card.css' })
export class UserCard {
  user = input.required<User>();
  details = output<User>();
  remove = output<User>();
}
