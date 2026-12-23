import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cam-streams',
  templateUrl: './cam-streams.component.html',
  styleUrls: ['./cam-streams.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class CamStreamsComponent {
  @Input() colorImageUrl: string | null = null;
  @Input() irLeftImageUrl: string | null = null;
  @Input() irRightImageUrl: string | null = null;
  @Input() depthRawImageUrl: string | null = null;
  @Input() depthColorImageUrl: string | null = null;
  @Input() depthStats: {
    valid_pixels: number; valid_ratio: number;
    min_mm: number; max_mm: number; mean_mm: number; std_mm: number;
  } | null = null;
}
