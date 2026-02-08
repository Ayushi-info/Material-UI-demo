import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'

@Component({
  selector: 'app-button-demo',
  standalone: true,
  templateUrl: './button-demo.component.html',
  styleUrls: ['./button-demo.component.css'],
  imports: [
    CommonModule, 
    MatButtonModule,
    MatIconModule
  ]
})
export class ButtonDemoComponent {

}
