const SENSORS={temp:{name:'Ауа температурасы',unit:'°C',min:0,max:50},soil:{name:'Топырақ ылғалдылығы',unit:'%',min:0,max:100},light:{name:'Жарық деңгейі',unit:'лк',min:0,max:1000},hum:{name:'Ауа ылғалдылығы',unit:'%',min:0,max:100}};
const DEVICES={pump:['Суару сорғысы','💧'],fan:['Желдеткіш','🌀'],heater:['Жылытқыш','🔥'],lamp:['Фитошам','💡']};
const LIMITS={tempLow:['Төменгі температура, °C',18],tempHigh:['Жоғарғы температура, °C',30],soilLow:['Топырақ ылғалдылығының минимумы, %',35],lightLow:['Жарықтың минимумы, лк',300],humHigh:['Ауа ылғалдылығының максимумы, %',80]};
// Автоматтандыру ережелері: датчик мәндері бойынша құрылғы күйін есептейді
function automate(s,l){return{pump:s.soil<l.soilLow,fan:s.temp>l.tempHigh||s.hum>l.humHigh,heater:s.temp<l.tempLow,lamp:s.light<l.lightLow};}
// Қауіпті мәндер туралы ескертулер
function warnings(s,l){const w=[];if(s.temp>l.tempHigh)w.push('Температура тым жоғары');if(s.temp<l.tempLow)w.push('Температура тым төмен');if(s.soil<l.soilLow)w.push('Топырақ құрғақ');if(s.light<l.lightLow)w.push('Жарық жеткіліксіз');if(s.hum>l.humHigh)w.push('Ауа ылғалдылығы тым жоғары');return w;}
