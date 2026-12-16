import { Component,input } from '@angular/core';
  import * as L from 'leaflet';


@Component({
  imports: [],
  selector: 'app-zone-map',
  styleUrl: './zone-map.css',
  templateUrl: './zone-map.html',
})
export class ZoneMap {

    height = input('400px');

ngAfterViewInit() {

  const map = L.map('map').setView([50.396, 3.285],11);

  L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
      attribution: '&copy; OpenStreetMap'
    }
  ).addTo(map);

  L.marker([50.396, 3.285])
    .addTo(map)
    .bindPopup('Céline EquiTech Services');

    L.circle([50.396, 3.285], {
  radius: 5000,
  color: '#2a802d',
  fillOpacity: 0.2
}).addTo(map);

L.circle([50.396, 3.285], {
  radius: 15000,
  color: '#c7902b',
  fillOpacity: 0.2
}).addTo(map);

L.circle([50.396, 3.285], {
  radius: 30000,
  color: '#FF5722',
  fillOpacity: 0.1
}).addTo(map);


}

}
