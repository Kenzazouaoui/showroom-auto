import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { Auto } from '../../interfaces/auto';
import { CurrencyPipe, NgClass, NgStyle } from '@angular/common';


@Component({
  selector: 'app-search-bar',
  imports: [CurrencyPipe, NgClass, NgStyle],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar implements OnInit {
  @Input() autos: Auto[] = []

  @Output() onSelectAuto = new EventEmitter<Auto>()

  selectedAutos: Auto[] = []

  ngOnInit() {
    // Initialize with all cars on component load
    this.selectedAutos = this.autos;
  }

  selectAutoList(brand: string) {
    if (brand.trim() === '') {
      // If search is empty, show all cars
      this.selectedAutos = this.autos;
    } else {
      // Filter by brand
      this.selectedAutos = this.autos.filter(x =>
        x.brand.toLowerCase().startsWith(brand.toLowerCase()))
    }
  }

  showDetails(auto: Auto) {
    this.onSelectAuto.emit(auto)
  }

  autoTitleStyle(auto: Auto) {
    if (auto.power >= 10)
      return { 'color': 'red' }
    else
      return { 'color': 'black' }
  }
}
