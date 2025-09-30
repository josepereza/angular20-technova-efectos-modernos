import { Component, signal } from '@angular/core';
import { Feature, FeatureCard } from '../feature-card/feature-card';

@Component({
  selector: 'app-features',
  imports: [FeatureCard],
  templateUrl: './features.html',
  styleUrl: './features.css'
})
export class Features {
 features = signal<Feature[]>([
    { title: 'High Performance', desc: 'Tiny bundles and next-gen optimizations for unmatched speed.', icon: '⚡' },
    { title: 'Accessibility', desc: 'Fully inclusive designs for all users and devices.', icon: '♿' },
    { title: 'SEO & Indexing', desc: 'Server rendering, structured data and instant indexing.', icon: '🔎' },
    { title: 'Progressive Web Apps', desc: 'Offline-first, installable, blazing-fast web apps.', icon: '📱' },
    { title: 'Modern UI/UX', desc: 'Sleek design systems that scale with your product.', icon: '🎨' },
    { title: 'Security & Stability', desc: 'Best practices, HTTPS and scalable deployment.', icon: '🛡️' },
  ]);
}
