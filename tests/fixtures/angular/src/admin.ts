import { Component, Directive } from '@angular/core';

@Component({ selector: 'admin-card', template: '<p>Card</p>' })
export class AdminCard {}

@Directive({ selector: '[adminFocus]' })
export class AdminFocus {}
