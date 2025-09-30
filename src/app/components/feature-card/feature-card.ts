import { Component, input } from '@angular/core';
export interface Feature {
title: string;
desc: string;
icon?: string;
}
@Component({
  selector: 'app-feature-card',
  imports: [],
  templateUrl: './feature-card.html',
  styleUrl: './feature-card.css'
})
export class FeatureCard {
feature = input<Feature>();
}
