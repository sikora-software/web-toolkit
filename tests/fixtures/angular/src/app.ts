import { Component, Directive } from '@angular/core';

@Component({ selector: 'app-card', template: '<p>Card</p>' })
export class AppCard {}

@Directive({ selector: '[appFocus]' })
export class AppFocus {}
