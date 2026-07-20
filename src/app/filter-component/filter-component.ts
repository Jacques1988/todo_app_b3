import { Component } from '@angular/core';
import { Teaser } from '../components/teaser/teaser';
import { Button } from '../components/button/button';

@Component({
  selector: 'app-filter-component',
  imports: [Teaser, Button],
  templateUrl: './filter-component.html',
  styleUrl: './filter-component.css',
})
export class FilterComponent {}
