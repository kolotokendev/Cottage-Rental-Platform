import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChartOptions, ChartData } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { ReservationService } from '../services/reservation.service';
import { SharedService } from '../services/shared.service';
@Component({
  selector: 'app-statistika',
  standalone: true,
  imports: [NgChartsModule, FormsModule, CommonModule],
  templateUrl: './statistic.component.html',
  styleUrl: './statistic.component.css'
})
export class StatisticComponent implements OnInit {

  monthToInt: Record<string, number> = {
  Januar: 0,
  Februar: 1,
  Mart: 2,
  April: 3,
  Maj: 4,
  Jun: 5,
  Jul: 6,
  Avgust: 7,
  Septembar: 8,
  Oktobar: 9,
  Novembar: 10,
  Decembar: 11
};

  constructor(private reservationService : ReservationService, private shared: SharedService) {}

  ngOnInit(): void {
      setTimeout(() => { this.shared.showAdminMenu(false); });
      setTimeout(() => { this.shared.showOwnerMenu(true); });
      setTimeout(() => { this.shared.showTouristMenu(false); });
      setTimeout(() => { this.shared.showGuestMenu(false); });
      this.getStatisticBar(JSON.parse(localStorage.getItem('currentUser')!).id);
      this.getStatisticPie(JSON.parse(localStorage.getItem('currentUser')!).id);
  }

//#region Methodes
getStatisticBar(id:number){
      this.reservationService.getStatisticBar(id).subscribe(data1 => {
            this.loadChartData(data1);
      });
}

getStatisticPie(id:number){
      this.reservationService.getStatisticPie(id).subscribe(data2 => {
            this.loadPieData(data2);
      });
}

loadChartData(rawData: any[]) {
  const mjeseciSet = new Set<string>([
  'Januar',
  'Februar',
  'Mart',
  'April',
  'Maj',
  'Jun',
  'Jul',
  'Avgust',
  'Septembar',
  'Oktobar',
  'Novembar',
  'Decembar'
]);

  const vikendiceMap = new Map<string, number[]>();

  const mjeseci = Array.from(mjeseciSet);
  this.barChartData.labels = mjeseci;

  rawData.forEach(item => {
    if (!vikendiceMap.has(item.name)) {
      vikendiceMap.set(item.name, []);
    }
  });


  vikendiceMap.forEach((_, name) => {
    const data: number[] = mjeseci.map(mj => {
      const found = rawData.find(d => d.name == name && d.month == this.convertMonthNameToInt(mj));
      return found ? found.total : 0;
    });

    this.barChartData.datasets.push({
      label: name,
      data: data,
      backgroundColor: this.getRandomColor()
    });
  });
}




loadPieData(rawData: any[]) {
  const deyOfWeek = new Set<string>([
  'Weekend',
  'Work days'
]);

  const vikendiceMap = new Map<string, number[]>();

  const day = Array.from(deyOfWeek);
  this.pieChartData.labels = day;

  rawData.forEach(item => {
    if (!vikendiceMap.has(item.name)) {
      vikendiceMap.set(item.name, []);
    }
  });


  vikendiceMap.forEach((_, name) => {
    const data: number[] = day.map(m => {
      const found = rawData.find(d => d.name == name && d.dayOfWeek == m);
      return found ? found.total : 0;
    });

    this.pieChartData.datasets.push({
      label: name,
      data: data,
      //backgroundColor: this.getRandomColor()
    });
  });
}


getRandomColor(): string {
  const r = Math.floor(Math.random() * 255);
  const g = Math.floor(Math.random() * 255);
  const b = Math.floor(Math.random() * 255);
  return `rgba(${r}, ${g}, ${b}, 0.6)`;
}

convertMonthNameToInt(monthName: string): number | undefined {
  return this.monthToInt[monthName];
}


//#endregion

//#region Bar & Pie
barChartLabels: string[] = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

pieChartLabels: string[] = [
    'Weekend', 'Work days'
  ];

barChartData: ChartData<'bar'>  = {
  labels: [],
  datasets: []
};

pieChartData: ChartData<'pie'>  = {
  labels: [],
  datasets: []
};

barChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Number of reservations by month for each cottage'
      },
      legend: {
        position: 'top'
      }
    },
    scales: {
      x: {},
      y: {
        beginAtZero: true
      }
    }
  };


pieChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Ratio of reservations on weekends and weekdays'
      },
      legend: {
        position: 'top'
      }
    },
    scales: {
      x: {},
      y: {
        beginAtZero: true
      }
    }
  };

//#endregion


}










