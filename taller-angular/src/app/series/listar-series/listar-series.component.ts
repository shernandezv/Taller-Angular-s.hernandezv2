import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-listar-series',
  standalone: true,
  imports: [],
  templateUrl: './listar-series.component.html',
})
export class ListarSeriesComponent implements OnInit {
  series: Serie[] = [];
  promedio: number = 0;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe(data => {
      this.series = data;
      const total = data.reduce((acc, s) => acc + s.seasons, 0);
      this.promedio = total / data.length;
    });
  }
}