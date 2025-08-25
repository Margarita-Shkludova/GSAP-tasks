let screenPrice = 20;
console.log(screenPrice, 'евро за экран');
let percentage = 10;
console.log(percentage, '% подрядчику');

let titleProject;
let screensValue;
let responsive;

let service1;
let service2;

const checkIsNumber = function (value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
}


const asking = function () {
    titleProject = prompt("Название проекта?");
    console.log(titleProject);
    screensValue = prompt("Тип экранов: шаблонные, с уникальным дизайном, с анимациями?");
    console.log(screensValue);
    responsive = prompt("Нужна адаптивная версия? (да/нет)");
    console.log('Адаптивность:', responsive);
}
asking();

const getTitleProject = function () {
    return titleProject[0].toUpperCase() + titleProject.slice(1).toLowerCase();
}
let formattedTitleProject = getTitleProject();
console.log(formattedTitleProject, 'Название проекта с заглавной буквы');

const getAllServicePrices = function () {
    let total = 0;

    for (let i = 0; i < 2; i++) {
        if (i === 0) {
            service1 = prompt("Какой сервис нужен?");
            console.log(service1);
        } else if (i === 1) {
            service2 = prompt("Какой ещё сервис нужен?");
            console.log(service2);
        }
        let textFromPrompt = '';
        while (!checkIsNumber(textFromPrompt) || textFromPrompt.trim() === '' || textFromPrompt === null) {
            textFromPrompt = prompt("Сколько стоит этот сервис?");
        }
        total += Number(textFromPrompt);
    }
    return total;
}

let allServicePrices = getAllServicePrices();
console.log(allServicePrices, 'евро за все доп. сервисы');

function getFullPrice() {
    return screenPrice + allServicePrices
}

fullPrice = getFullPrice();
console.log(fullPrice, 'евро за весь проект');


let percentResult = +(fullPrice * (percentage / 100));
console.log('Процент подрядчику', percentResult, 'евро');


const getServicePercentPrice = function () {
    return fullPrice - percentResult
}
let servicePercentPrice = getServicePercentPrice();
console.log(servicePercentPrice, 'Итоговая цена за вычетом % подрядчика');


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
console.log('Стоимость всех услуг:', allServicePrices, 'евро');
console.log('Стоимость всего проекта:', fullPrice, 'евро');
console.log('Стоимость проекта с учётом % подрядчика:', servicePercentPrice, 'евро');
getRollbackMessage(fullPrice);
