Instalirati sledece module:

npm install @angular/material@18 @angular/cdk@18 --legacy-peer-deps
npm install @danielmoncada/angular-datetime-picker@18
npm install ng2-charts@^4.0.0
npm install maplibre-gl
npm install @fullcalendar/angular
npm install @fullcalendar/core 
npm install @fullcalendar/daygrid 
npm install @fullcalendar/interaction
npm install @fullcalendar/list
npm install @fullcalendar/timegrid

6. U angular.json dodati stilove

 "styles": [
              "@angular/material/prebuilt-themes/azure-blue.css",
              "src/styles.css"
            ]

npm install        // instalira sve module specificirane u package.json ukoliko nijesu instalirani
npm start