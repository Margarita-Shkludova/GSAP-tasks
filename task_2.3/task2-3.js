let screenPrice = 20;
console.log(screenPrice, 'евро за экран');
let percentage = 10;
console.log(percentage, '% подрядчику');

let titleProject = prompt("Название проекта?");
console.log(titleProject);
let screensValue = prompt("Тип экранов: шаблонные, с уникальным дизайном, с анимациями?");
console.log(screensValue);
let responsive = prompt("Нужна адаптивная версия? (да/нет)");
console.log(responsive);
let service1 = prompt("Какой сервис нужен?");
console.log(service1);
let priceService1 = +prompt("Сколько стоит этот сервис?");
console.log(priceService1, 'евро');
let service2 = prompt("Какой ещё сервис нужен?");
console.log(service2);
let priceService2 = +prompt("Сколько стоит этот сервис?");
console.log(priceService2, 'евро');

let fullPrice = screenPrice + priceService1 + priceService2;
console.log(fullPrice, 'евро');
let percentResult = +(fullPrice * (percentage / 100));
console.log('Процент подрядчику', percentResult, 'евро');
let servicePercentPrice = fullPrice - percentResult;
console.log('Итоговая цена за вычетом % подрядчика', Math.ceil(servicePercentPrice), 'евро');

if (fullPrice > 500) {
    console.log('Скидка 10%');
} else if (fullPrice > 200 && fullPrice < 500) {
    console.log('Скидка 5%');
} else if (fullPrice < 200 && fullPrice > 0) {
    console.log('К сожалению, скидка не предусмотрена');
}
else if (fullPrice < 0) {
    console.log('Что-то пошло не так');
}
else if (fullPrice === 0 || fullPrice === 200 || fullPrice === 500) {
    console.log('Уточнить % скидки у менеджера');
}