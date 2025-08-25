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

// Task 2.4 - Function to get all service prices
const getAllServicePrices = function () {
    return priceService1 + priceService2
}

getAllServicePrices();
console.log(getAllServicePrices(), 'евро за все доп. сервисы');

let allServicePrices = getAllServicePrices();
console.log(allServicePrices, 'евро за все доп. сервисы');

function getFullPrice() {
    return screenPrice + allServicePrices
}

fullPrice = getFullPrice();
console.log(fullPrice, 'евро за весь проект');

const getTitleProject = function () {
    return titleProject[0].toUpperCase() + titleProject.slice(1).toLowerCase();
}
let formattedTitleProject = getTitleProject();
console.log(formattedTitleProject, 'Название проекта с заглавной буквы');

const getServicePercentPrice = function () {
    return fullPrice - percentResult
}
console.log(getServicePercentPrice(), 'Итоговая цена за вычетом % подрядчика');


function getRollbackMessage(price) {
    let message = '';
    let discount = 0;

    if (price > 500) {
        discount = 10;
        message = `Скидка клиента: ${discount}% (скидка 10%)`;
    } else if (price > 200 && price < 500) {
        discount = 5;
        message = `Скидка клиента: ${discount}% (скидка 5%)`;
    } else if (price < 200 && price > 0) {
        discount = 0;
        message = 'К сожалению, скидка не предусмотрена';
    } else if (price < 0) {
        message = 'Что-то пошло не так';
    } else if (price === 0 || price === 200 || price === 500) {
        message = 'Уточнить % скидки у менеджера';
    }
    console.log(message);
    return discount;
}

// Выводим все результаты
console.log('--- Итоги расчёта ---');
console.log('Название проекта:', getTitleProject());
console.log('Стоимость всех услуг:', getAllServicePrices(), 'евро');
console.log('Стоимость всего проекта:', getFullPrice(), 'евро');
console.log('Стоимость проекта с учётом % подрядчика:', getServicePercentPrice(), 'евро');
getRollbackMessage(getFullPrice());
