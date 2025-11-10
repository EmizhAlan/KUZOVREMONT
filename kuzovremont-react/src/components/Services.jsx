import { useState, useEffect } from "react";

export default function Services() {
  const servicesList = [
    "Кузовной ремонт",
    "Покараска авто",
    "Электрика",
    "Ремонт передней и задней подвески",
    "Ремонт двигателя",
    "Ремонт бамперов",
    "Антикор",
    "Подбор автоэмалей",
    "Арматурные работы",
    "Детейлинг",
    "Слесарные работы",
    "Ремонт мотоциклов",
    "Проточка авто дисков (цена за диск)",
    "Покраска авто дисков (Цена за комплект)",
    "Покраска - проточка авто дисков (цена за комплект)",
  ];

  const groupedServices = {
    "Кузовные работы": [
      "Кузовной ремонт",
      "Арматурные работы",
      "Покраска авто",
      "Реставрация автомобиля",
      "Рихтовка"
    ],
    "Малярные работы и детейлинг": [
      "Малярные работы",
      "Подбор автоэмалей",
      "Антикор",
      "Детейлинг",
    ],
    "Слесарные работы и механика": [
      "Ремонт подвески",
      "Работа с подвеской",
      "Ремонт двигателя",
      "Замена деталей двигателя",
      "Ремонт бампера",
    ],
    "Электрика и диагностика": [
      "Электрика",
      "Диагностика",
      "Электрооборудование",
      "Система охлаждения",
      "Карбюраторы и системы питания",
      "Система впуска и выпуска",
      "Диагностические (общие) работы",
    ],
    "Ремонт мотоциклов": [
      "Двигатель",
      "Ходовая часть",
      "Тормозная система",
      "Сцепление",
      "Коробка передач",
      "Вилка",
      "Рама, подножки, кронштейны, лапки",
      "Ремонт пластика",
    ],
    "Диски и шиномонтаж": [
      "Проточка авто дисков (цена за диск)",
      "Покраска авто дисков (Цена за комплект)",
      "Покраска - проточка авто дисков (цена за комплект)",
    ],
  };

  const serviceImages = {
    "Кузовной ремонт": "images/services/kuzrem.jpg",
    "Рихтовка": "images/services/rih.jpg",
    "Реставрация автомобиля": "images/services/restav.jfif",
    "Арматурные работы": "images/services/armaturnye-raboty.png",
    "Малярные работы": "images/services/pokraska-avto.jpg",
    "Подбор автоэмалей": "images/services/podbor.jpg",
    "Антикор": "images/services/anticorr.jpg",
    "Детейлинг": "images/services/detailing.jpg",
    "Покраска авто": "images/services/pokraska.jpg",
    "Ремонт подвески": "images/services/remont-hodovoj.jpg",
    "Работа с подвеской": "images/services/rabota_s_pod.jpg",
    "Ремонт двигателя": "images/services/remontdvig.jpg",
    "Замена деталей двигателя": "images/services/zamenad.jpg",
    "Ремонт бампера": "images/services/remontb.jpg",
    "Электрика": "images/services/elek.jpg",
    "Диагностика": "images/services/test.jpeg",
    "Проточка авто дисков (цена за диск)": "images/services/prot.jpg",
    "Покраска авто дисков (Цена за комплект)": "images/services/protk.jpeg",
    "Покраска - проточка авто дисков (цена за комплект)": "images/services/pokprot.jpg",
    "Двигатель": "images/services/dvig.jpg",
    "Ходовая часть": "images/services/xodov.jpg",
    "Тормозная система": "images/services/tormoz.jpg",
    "Сцепление": "images/services/scep.jfif",
    "Коробка передач": "images/services/box.jpg",
    "Электрооборудование": "images/services/obor.png",
    "Система охлаждения": "images/services/sisox.png",
    "Карбюраторы и системы питания": "images/services/karb.jpg",
    "Вилка": "images/services/vil.jpg",
    "Рама, подножки, кронштейны, лапки": "images/services/rama.jpg",
    "Диагностические (общие) работы": "images/services/diag.jfif",
    "Система впуска и выпуска": "images/services/vs1.jpg",
    "Ремонт пластика": "images/services/plas.jpg",
  };

  const servicesData = {
    "Кузовной ремонт": [
      { name: "Стапельные работы-восстановление геометрии кузова", price: "4 000 руб." },
      { name: "Ремонт рамы", price: "10 000 руб." },
      { name: "Устранение перекоса проема", price: "10 000 руб." },
      { name: "Ремонт дверей авто", price: "1 500 руб." },
      { name: "Ремонт порогов автомобиля", price: "1 000 руб. за сторону" },
      { name: "Ремонт капота", price: "1 000 руб." },
      { name: "Ремонт крыла", price: "1 500 руб." },
      { name: "Ремонт крыши", price: "3 000 руб." },
      { name: "Ремонт крышки багажника", price: "2 000 руб." },
      { name: "Удаление вмятин без покраски", price: "1 000 руб." },
    ],
  };

  const servicesData01 = {
    "Реставрация автомобиля": [
      { name: "Замена лобового стекла", price: "2 000 руб." },
      { name: "Замена переднего крыла", price: "1 000 руб." },
      { name: "Замена переднего несъемного крыла", price: "5 000 руб." },
      { name: "Замена капота", price: "1 000 руб." },
      { name: "Замена переднего лонжерона", price: "9 000 руб." },
      { name: "Замена крыши", price: "15 000 руб." },
      { name: "Замена порога боковины", price: "6 000 руб." },
      { name: "Замена двери", price: "2 500 руб." },
      { name: "Замена полки багажника", price: "4 000 руб." },
      { name: "Замена телевизора (без арматурных работ) съёмного", price: "4 000 руб." },
      { name: "Замена задней арки", price: "4 500 руб." },
      { name: "Замена пола (днище) без арматурных работ", price: "15 000 руб." },
      { name: "Замена заднего несъемного крыла", price: "10 000 руб." },
      { name: "Реставрация с применением лужение кв.см.", price: "500 руб." },
    ],
  };

  const servicesData02 = {
    "Рихтовка": [
      { name: "Рихтовка переднего крыла", price: "500 руб." },
      { name: "Рихтовка передней двери", price: "1 000 руб." },
      { name: "Рихтовка задней двери", price: "1 000 руб." },
      { name: "Рихтовка заднего левого крыла", price: "1 500 руб." },
      { name: "Рихтовка заднего правого крыла", price: "1 500 руб." },
      { name: "Рихтовка крыши", price: "1 000 руб." },
      { name: "Рихтовка порога", price: "1 000 руб." },
    ],
  };

  const servicesData2 = {
    "Покраска авто": [
      { name: "Покраска крыши багажника", price: "6 000 руб." },
      { name: "Покраска диска", price: "3 000 руб." },
      { name: "Покраска зеркала", price: "800 руб." },
      { name: "Покраска капота", price: "7 000 руб." },
      { name: "Покраска переднего бампера", price: "6 000 руб." },
      { name: "Покраска переднего крыла", price: "5 000 руб." },
      { name: "Покраска ручки двери", price: "600 руб." },
      { name: "Покраска двери", price: "6 000 руб." },
      { name: "Покраска порогов", price: "4 000 руб. за сторону" },
      { name: "Покраска заднего бампера", price: "6 000 руб." },
      { name: "Покраска заднего крыла", price: "6 000 руб." },
      { name: "Покраска крыши", price: "10 000 руб." },
    ],
  };

  const servicesData03 = {
    "Малярные работы": [
      { name: "Полная покраска автомобиля", price: "60 000 руб." },
      { name: "Полная покраска автомобиля эконом вариант", price: "49 000 руб." },
      { name: "Покраска 1 элемента точки керамическим лаком PPG", price: "10 000 руб." },
      { name: "Покраска сколов, мелких деталей", price: "1 000 руб." },
      { name: "Покраска 1 элемента точки защитным покрытием U-POL RAPTOR", price: "2 000 руб." },
      { name: "Подбор и замена стекол", price: "1 500 руб." },
    ],
  };

  const servicesData3 = {
    "Электрика": [
      { name: "Диагностика двигателя дымогенератором", price: "800 руб." },
      { name: "Диагностика осциллографом", price: "1 000 руб." },
      { name: "Диагностика автомобиля", price: "800 руб." },
      { name: "Эндоскопия двигателя", price: "1 000 руб." },
      { name: "Замер компрессии", price: "800 руб." },
      { name: "Замена свечей зажигания", price: "500 руб." },
      { name: "Поиск неисправности проводки - обрыв — замыкание", price: "500 руб." },
      { name: "Замена лампочки дальнего и ближнего света", price: "200 руб." },
      { name: "Установка дополнительного оборудования", price: "1 000 руб." },
      { name: "Устранение утечки тока", price: "500 руб." },
    ],
  };

  const servicesData4 = {
    "Ремонт подвески": [
      { name: "Замена внутреннего ШРУЗ", priceDomestic: "950 руб.", priceForeign: "1 300 руб." },
      { name: "Замена пыльника внутреннего", priceDomestic: "950 руб.", priceForeign: "1 300 руб." },
      { name: "Замена верхних сайленблоков 1 шт", priceDomestic: "800 руб.", priceForeign: "1 200 руб." },
      { name: "Замена нижних сайленблоков 1 шт", priceDomestic: "800 руб.", priceForeign: "1 300 руб." },
      { name: "Замена задней балки", priceDomestic: "3 000 руб.", priceForeign: "4 000 руб." },
      { name: "Замена саленблоков задней балки", priceDomestic: "1 800 руб.", priceForeign: "2 000 руб." },
      { name: "Замена полуоси с сальником", priceDomestic: "850 руб.", priceForeign: "1 300 руб." },
      { name: "Замена подшипника ступицы 1 шт", priceDomestic: "750 руб.", priceForeign: "1 000 руб." },
      { name: "Замена рычага нижнего 1 шт", priceDomestic: "/1 000 руб.", priceForeign: "" },
      { name: "Замена рычага верхнего 1 шт", priceDomestic: "/850 руб.", priceForeign: "" },
      { name: "Замена продольной и поперечной реактивной тяги", priceDomestic: "/600 руб.", priceForeign: "" },
      { name: "Замена задней пружины 1 шт", priceDomestic: "650 руб.", priceForeign: "700 руб." },
      { name: "Замена поворотного кулака", priceDomestic: "/2 500 руб.", priceForeign: "" },
      { name: "Замена заднего амортизатора 1 шт", priceDomestic: "700 руб.", priceForeign: "900 руб." },
      { name: "Замена редуктора заднего моста", priceDomestic: "2 200 руб.", priceForeign: "3 000 руб." },
    ],
  };

  const servicesData04 = {
    "Работа с подвеской": [
      { name: "Снятие, установка защиты картера двигателя", priceDomestic: "100 руб.", priceForeign: "150 руб." },
      { name: "Замена амортизатора 1 шт", priceDomestic: "800 руб.", priceForeign: "900 руб." },
      { name: "Замена шаровой опоры верхней 1 шт", priceDomestic: "600 руб.", priceForeign: "900 руб." },
      { name: "Замена шаровой опоры нижней 1 шт", priceDomestic: "600 руб.", priceForeign: "900 руб." },
      { name: "Замена верхнего рычага 1 шт", priceDomestic: "750 руб.", priceForeign: "1 000 руб." },
      { name: "Замена нижнего рычага 1 шт", priceDomestic: "950 руб.", priceForeign: "1 000 руб." },
      { name: "Замена втулки стабилизатора", priceDomestic: "600 руб.", priceForeign: "600 руб." },
      { name: "Замена подшипника ступицы 1 шт", priceDomestic: "750 руб.", priceForeign: "1 000 руб." },
      { name: "Замена ступицы", priceDomestic: "700 руб.", priceForeign: "900 руб." },
      { name: "Замена стабилизатора", priceDomestic: "600 руб.", priceForeign: "750 руб." },
      { name: "Замена передней пружины", priceDomestic: "800 руб.", priceForeign: "1 000 руб." },
      { name: "Замена передней балки", priceDomestic: "2 800 руб.", priceForeign: "3 000 руб." },
      { name: "Замена опоры стоек", priceDomestic: "800 руб.", priceForeign: "900 руб." },
      { name: "Замена штанги стабилизатора", priceDomestic: "450 руб.", priceForeign: "500 руб." },
    ],
  };

  const servicesData5 = {
    "Ремонт двигателя": [
      { name: "Смена, установка двигателя", priceDomestic: "6 000 руб.", priceForeign: "16 000 руб." },
      { name: "Капитальный ремонт", priceDomestic: "15 000 руб.", priceForeign: "40 000 руб." },
      { name: "Замена прокладки блока", priceDomestic: "5 000 руб.", priceForeign: "5 500 руб." },
      { name: "Замена ремня ГРМ", priceDomestic: "1 200 руб.", priceForeign: "3 000 руб." },
      { name: "Замена маслосъемных колпаков", priceDomestic: "1 800 руб.", priceForeign: "3 000 руб." },
      { name: "Ремонт головки блока", priceDomestic: "6 500 руб.", priceForeign: "8 500 руб." },
      { name: "Замена цепи", priceDomestic: "2 600 руб.", priceForeign: "4 000 руб." },
    ],
  };

  const servicesData05 = {
    "Замена деталей двигателя": [
      { name: "Замена успокоителя цепи", priceDomestic: "850 руб.", priceForeign: "1 800 руб." },
      { name: "Замена переднего сальника коленвала", priceDomestic: "1 600 руб.", priceForeign: "2 500 руб." },
      { name: "Замена сальника распредвала", priceDomestic: "850 руб.", priceForeign: "600 руб." },
      { name: "Замена распредвала", priceDomestic: "1 100 руб.", priceForeign: "2 500 руб." },
      { name: "Замена водяной помпы", priceDomestic: "800 руб.", priceForeign: "1 200 руб." },
      { name: "Замена прокладки передней крышки блока цилиндров", priceDomestic: "1 100 руб.", priceForeign: "2 600 руб." },
      { name: "Замена масляного насоса", priceDomestic: "1 500 руб.", priceForeign: "2 000 руб." },
      { name: "Замена заднего сальника коленвала", priceDomestic: "1 800 руб.", priceForeign: "2 000 руб." },
      { name: "Замена коллекторных прокладок", priceDomestic: "2 000 руб.", priceForeign: "2 200 руб." },
      { name: "Замена термомуфты", priceDomestic: "/800 руб.", priceForeign: "" },
      { name: "Замена ремня генератора", priceDomestic: "500 руб.", priceForeign: "700 руб." },
      { name: "Замена поршневых колец", priceDomestic: "5 000 руб.", priceForeign: "5 500 руб." },
      { name: "Замена опоры двигателя", priceDomestic: "500 руб.", priceForeign: "600 руб." },
      { name: "Замена прокладки поддона", priceDomestic: "900 руб.", priceForeign: "1 400 руб." },
    ],
  };

  const servicesData6 = {
    "Ремонт бампера": [
      { name: "Восстановление утерянных кусков бампера", price: "2 000 руб." },
      { name: "Восстановление креплений бампера", price: "1 500 руб." },
      { name: "Восстановление креплений фар", price: "500 руб." },
      { name: "Съем установка бампера", price: "1 500 руб." },
      { name: "Ремонт бампера, склеивание трещин", price: "500 руб." },
    ],
  };

  const servicesData7 = {
    "Антикор": [
      { name: "Антикоррозийная обработка всего кузова автомобиля", price: "8 000 руб." },
      { name: "Антикоррозийная защита днища автомобиля", price: "6 000 руб." },
      { name: "Антикоррозийная обработка всего кузова автомобиля без арматурных работ", price: "10 000 руб." },
      { name: "Антикоррозийная защита днища автомобиля без арматурных работ", price: "8 000 руб." },
    ],
  };

  const servicesData8 = {
    "Подбор автоэмалей": [
      { name: "Компьютерный подбор краски", price: "500 руб." },
      { name: "Заправка маркеров краской по коду автомобиля", price: "500 руб." },
      { name: "Заправка штрих-корректоров краской по коду автомобиля", price: "350 руб." },
      { name: "Краска DEBEER база 100 мл", price: "600 руб." },
      { name: "Краска DEBEER ксералик 100 мл", price: "1 200 руб." },
    ],
  };

  const servicesData9 = {
    "Арматурные работы": [
      { name: "Снятие-установка бампера", price: "1 000 руб." },
      { name: "Разборка-сборка бампера", price: "500 руб." },
      { name: "Снятие-установка фары", price: "500 руб." },
      { name: "Снятие-установка капота", price: "1 000 руб." },
      { name: "Снятие-установка крыла", price: "1 000 руб." },
      { name: "Снятие-установка двери", price: "1 000 руб." },
      { name: "Разборка-сборка двери", price: "1 500 руб." },
      { name: "Снятие-установка крышки багажника", price: "1 000 руб." },
      { name: "Снятие-установка торпедо", price: "3 000 руб." },
      { name: "Снятие-установка переднего сидения", price: "500 руб." },
      { name: "Снятие-установка заднего", price: "1 000 руб." },
      { name: "Снятие-установка обшивки потолка", price: "3 000 руб." },
      { name: "Снятие-установка крышки багажника", price: "500 руб." },
      { name: "Разборка-сборка крышки багажника", price: "500 руб." },
    ],
  };

  const servicesData10 = {
    "Детейлинг": [
      { name: "Глубокая полировка кузова любого автомобиля", price: "8 000 руб." },
      { name: "Глубокая полировка кузова автомобиля черного цвета", price: "10 000 руб." },
      { name: "Полировка фары", price: "600 руб." },
      { name: "Полировка 1 элемента", price: "1 000 руб." },
      { name: "Покраска фар керамическим лаком", price: "2 500 руб." },
      { name: "Химчистка салона автомобиля без потолка влажная", price: "3 000 руб." },
      { name: "Химчистка салона автомобиля с потолком влажная", price: "4 000 руб." },
      { name: "Безпокрасочный ремонт вмятин", price: "1 000 руб." },
      { name: "Шумо-вибро изоляция", price: "5 000 руб." },
      { name: "Полировка", price: "1 000 руб." },
      { name: "Оклейка бронепленкой", price: "2 000 руб." },
      { name: "Монтаж виниловой аппликации", price: "5 000 руб." },
      { name: "Аэрография", price: "5 000 руб." },
    ],
  };

  const servicesData11 = {
    "Диагностика": [
      { name: "Ремонт подвески", price: "1 500 руб." },
      { name: "Снятие-установка и кап.ремонт ДВС", price: "20 000 руб." },
      { name: "Ремонт рулевых реек", price: "3 000 руб." },
      { name: "Ремонт КПП", price: "3 000 руб." },
      { name: "Замена сцепления", price: "1 500 руб." },
    ],
  };

  const servicesData001 = {
    "Двигатель": [
      { name: "Замена масла без масляного фильтра", price: "от 500 руб." },
      { name: "Замена масла в маслоблоке", price: "от 500 руб." },
      { name: "Замена масла и масляного фильтра", price: "700 руб." },
      { name: "Замена свечи зажигания 4 шт.", price: "500 руб." },
      { name: "Замер компрессии", price: "от 1 000 руб." },
      { name: "Разборка и сборка ДВС", price: "20 000 руб." },
      { name: "Снятие-установка ДВС", price: "6 000 руб." },
    ]
  };

  const servicesData002 = {
    "Ходовая часть": [
      { name: "Замена ведомой (задней) звезды", price: "от 600 руб." },
      { name: "Замена ведущей (передней) звезды", price: "от 500 руб." },
      { name: "Замена масла в редукторе", price: "от 500 руб." },
      { name: "Замена цепи главной передачи", price: "от 1 500 руб." },
      { name: "Подтяжка цепи", price: "500 руб." },
      { name: "Смазка цепи", price: "300 руб." },
      { name: "Снятие и установка заднего колеса", price: "700 руб." },
      { name: "Снятие и установка переднего колеса", price: "500 руб." },
      { name: "Чистка и смазка цепи", price: "800 руб." },
    ]
  };

  const servicesData003 = {
    "Тормозная система": [
      { name: "Замена тормозных колодок (за суппорт)", price: "от 300 руб." },
      { name: "Замена тормозной жидкости", price: "от 300 руб." },
      { name: "Установка армированного тормозного шланга", price: "от 1 000 руб." },
    ]
  };

  const servicesData004 = {
    "Сцепление": [
      { name: "Замена дисков сцепления (фрикционы)", price: "3 000 руб." },
      { name: "Замена жидкости сцепления", price: "от 300 руб." },
    ]
  };

  const servicesData005 = {
    "Коробка передач": [
      { name: "Замена масла в коробке передач", price: "500 руб." }
    ]
  };

  const servicesData006 = {
    "Электрооборудование": [
      { name: "Замена АКБ", price: "от 1 000 руб." },
      { name: "Зарядка АКБ", price: "договорная" },
      { name: "Установка ксенона", price: "от 1 500 руб." },
      { name: "Установка сигнализации", price: "от 2 000 руб." },
    ]
  };

  const servicesData007 = {
    "Система охлаждения": [
      { name: "Замена антифриза", price: "700 руб." }
    ]
  };

  const servicesData008 = {
    "Карбюраторы и системы питания": [
      { name: "Чистка и синхронизация карбюраторов", price: "от 3 500 руб." },
      { name: "Диагностика и ремонт системы впрыскивания топлива", price: "от 6 000 руб." },
      { name: "Чистка и смазка троса газа сцепления", price: "300 руб." },
    ]
  };

  const servicesData009 = {
    "Вилка": [
      { name: "Замена масла в вилке", price: "от 1 000 руб." },
      { name: "Замена колесных подшипников, со снятием-установкой колеса", price: "от 1 000 руб." },
      { name: "Замена подшипников в рулевой колонки", price: "2 800 руб." },
      { name: "Замена сальников и масла в вилке (классическая)", price: "2 000 руб." },
      { name: "Замена сальников и масла в пере вилки (перевернутая)", price: "3 000 руб." },
      { name: "Ремонт пера вилки (правка)", price: "от 1 500 руб." },
      { name: "Снятие и установка маятника", price: "от 3 000 руб." },
      { name: "Установка ветрового стекла", price: "от 1 000 руб." },
    ]
  };

  const servicesData0010 = {
    "Система впуска и выпуска": [
      { name: "Замена воздушного фильтра", price: "500 руб." },
      { name: "Чистка воздушного фильтра", price: "500 руб." },
      { name: "Замена топливного фильтра", price: "от 500 руб." },
    ]
  };

  const servicesData0011 = {
    "Рама, подножки, кронштейны, лапки": [
      { name: "Установка слайдеров, дуг", price: "от 1 000 руб." },
      { name: "Замена подножки", price: "300 руб." },
    ]
  };

  const servicesData0012 = {
    "Диагностические (общие) работы": [
      { name: "Диагностика и запуск", price: "от 1 000 руб." },
      { name: "Ремонт бензобаков (вмятины, течи и дт)", price: "договорная" },
    ]
  };

  const servicesData0013 = {
    "Ремонт пластика": [
      { name: "Ремонт трещин (за 1 см двухстороннего сварного шва)", price: "от 60 руб." },
      { name: "Восстановление поверхностей и крепежных элементов за кв.см.", price: "от 100 руб." },
    ]
  };

  const servicesData13 = {
    "Проточка авто дисков (цена за диск)": [
      { name: "18*-20* (диск)", price: "Временно отсутствует" },
      { name: "21*-22* (диск)", price: "Временно отсутствует" },
      { name: "23*-26* (диск)", price: "Временно отсутствует" },
    ]
  };

  const servicesData14 = {
    "Покраска авто дисков (Цена за комплект)": [
      { name: "15*", price: "Временно отсутствует" },
      { name: "16*", price: "Временно отсутствует" },
      { name: "17*", price: "Временно отсутствует" },
      { name: "18*", price: "Временно отсутствует" },
      { name: "19*", price: "Временно отсутствует" },
      { name: "20*", price: "Временно отсутствует" },
      { name: "21*", price: "Временно отсутствует" },
      { name: "22*", price: "Временно отсутствует" },
      { name: "23*", price: "Временно отсутствует" },
      { name: "24*", price: "Временно отсутствует" },
    ]
  };

  const servicesData15 = {
    "Покраска - проточка авто дисков (цена за комплект)": [
      { name: "18*", price: "Временно отсутствует" },
      { name: "19*", price: "Временно отсутствует" },
      { name: "20*", price: "Временно отсутствует" },
      { name: "21*", price: "Временно отсутствует" },
      { name: "22*", price: "Временно отсутствует" },
      { name: "23*", price: "Временно отсутствует" },
      { name: "24*", price: "Временно отсутствует" },
    ]
  };
  

  const [activeGroup, setActiveGroup] = useState(null);
const [selectedService, setSelectedService] = useState(() => {
  const firstGroup = Object.values(groupedServices)[0];
  return firstGroup ? firstGroup[0] : null;
});
  const [mobileOpenGroup, setMobileOpenGroup] = useState(null);
useEffect(() => {
  const handleClickOutside = () => {
    setActiveGroup(null);
  };

  if (activeGroup) {
    document.addEventListener('click', handleClickOutside);
  }

  return () => {
    document.removeEventListener('click', handleClickOutside);
  };
}, [activeGroup]);
  

  return (
    <section id="services" className="px-6 py-20 bg-black text-white">
      {/* Заголовок секции */}
      <div className="mb-8 sm:mb-12 max-w-5xl">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-left leading-snug text-orange-500 mb-2 sm:pl-8 md:pl-32">
          Наши цены
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 sm:pl-8 md:pl-32">
          Лучшие цены на кузовной ремонт в Краснодаре
        </p>
      </div>

      <div className="max-w-[1600px] mx-auto flex flex-col gap-6">
        {/* Список услуг горизонтально */}
        <div className="md:w-full bg-gray-900 shadow-md rounded p-4">
          {/* Заголовок + группы в одной строке */}
          <div className="flex flex-wrap items-center gap-4">
            <h3 className="text-xl font-bold text-orange-500 whitespace-nowrap">
              Выберите услугу:
            </h3>

            {/* Горизонтальный список групп для ДЕСКТОПА */}
            <ul className="hidden md:flex flex-row gap-4 flex-wrap">
              {Object.entries(groupedServices).map(([group, services]) => (
                <li
                  key={group}
                  className="relative"
                  onClick={(e) => {
  e.stopPropagation();
  setActiveGroup(activeGroup === group ? null : group);
}}
                >
                  <div
                    className={`cursor-pointer px-4 py-2 rounded transition-all ${
                      activeGroup === group
                        ? "bg-orange-500 text-black font-semibold"
                        : "bg-gray-800 text-gray-200 hover:bg-orange-500 hover:text-black"
                    }`}
                  >
                    {group}
                  </div>

                  {/* ВЫПАДАЮЩЕЕ МЕНЮ ДЛЯ ДЕСКТОПА */}
                  {activeGroup === group && (
                    <div onClick={(e) => e.stopPropagation()}>
                    <div
                      className="absolute top-full mt-1 bg-gray-800 text-white rounded shadow-lg p-4 z-10 flex gap-4"
                      style={{
                        left: '50%',
                        transform: 'translateX(-50%)',
                        maxWidth: '95vw',
                        width: group === "Диски и шиномонтаж" ? "400px" : "600px",
                      }}
                    >
                      {/* Для группы "Диски и шиномонтаж" - только карточки на всю ширину */}
                      {group === "Диски и шиномонтаж" ? (
                        <div className="flex gap-4 w-full">
                          {/* Левая карточка - большая */}
                          {groupedServices[group].length > 0 && (
                            <div
                              key={groupedServices[group][0]}
                              onClick={() => {setSelectedService(groupedServices[group][0]);
                                setActiveGroup(null);
                              }}
                              className="flex flex-col items-center justify-center p-4 rounded cursor-pointer hover:bg-orange-500 hover:text-black transition-colors flex-1"
                              style={{
                                height: '270px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                              }}
                            >
                              {serviceImages[groupedServices[group][0]] ? (
                                <img
                                  src={serviceImages[groupedServices[group][0]]}
                                  alt={groupedServices[group][0]}
                                  className="w-full h-[240px] object-cover mb-2 rounded"
                                  style={{ objectFit: "cover", objectPosition: "center" }}
                                />
                              ) : (
                                <div className="w-full h-[240px] bg-gray-700 flex items-center justify-center mb-2 rounded">
                                  🖼️
                                </div>
                              )}
                              <span className="text-sm text-center">{groupedServices[group][0]}</span>
                            </div>
                          )}

                          {/* Правая колонка - две маленькие карточки */}
                          <div className="flex flex-col gap-4 flex-1">
                            {groupedServices[group].length > 1 && (
                              <div
                                key={groupedServices[group][1]}
                                onClick={() => {setSelectedService(groupedServices[group][1]);
                                setActiveGroup(null);
                              }}
                                className="flex flex-col items-center justify-center p-3 rounded cursor-pointer hover:bg-orange-500 hover:text-black transition-colors flex-1"
                              >
                                {serviceImages[groupedServices[group][1]] ? (
                                  <img
                                    src={serviceImages[groupedServices[group][1]]}
                                    alt={groupedServices[group][1]}
                                    className="w-full h-20 object-cover mb-2 rounded"
                                    style={{ objectFit: "cover", objectPosition: "center" }}
                                  />
                                ) : (
                                  <div className="w-full h-20 bg-gray-700 flex items-center justify-center mb-2 rounded">
                                    🖼️
                                  </div>
                                )}
                                <span className="text-xs text-center">{groupedServices[group][1]}</span>
                              </div>
                            )}

                            {groupedServices[group].length > 2 && (
                              <div
                                key={groupedServices[group][2]}
                                onClick={() => {setSelectedService(groupedServices[group][2]);
                                setActiveGroup(null);
                              }}
                                className="flex flex-col items-center justify-center p-3 rounded cursor-pointer hover:bg-orange-500 hover:text-black transition-colors flex-1"
                              >
                                {serviceImages[groupedServices[group][2]] ? (
                                  <img
                                    src={serviceImages[groupedServices[group][2]]}
                                    alt={groupedServices[group][2]}
                                    className="w-full h-20 object-cover mb-2 rounded"
                                    style={{ objectFit: "cover", objectPosition: "center" }}
                                  />
                                ) : (
                                  <div className="w-full h-20 bg-gray-700 flex items-center justify-center mb-2 rounded">
                                    🖼️
                                  </div>
                                )}
                                <span className="text-xs text-center">{groupedServices[group][2]}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        /* Для остальных групп - оригинальный layout */
                        <>
                          {/* Левая колонка: большая карточка */}
                          <div className="flex flex-col gap-4 w-1/3">
                            {groupedServices[group].length > 0 && (
                              <div
                                key={groupedServices[group][0]}
                                onClick={() => {setSelectedService(groupedServices[group][0]);
                                setActiveGroup(null);
                              }}
                                className="flex flex-col items-center justify-center p-4 rounded cursor-pointer hover:bg-orange-500 hover:text-black transition-colors"
                                style={{
                                  height: '270px',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}
                              >
                                {serviceImages[groupedServices[group][0]] ? (
                                  <img
                                    src={serviceImages[groupedServices[group][0]]}
                                    alt={groupedServices[group][0]}
                                    className="w-full h-[240px] object-cover mb-2 rounded"
                                    style={{ objectFit: "cover", objectPosition: "center" }}
                                  />
                                ) : (
                                  <div className="w-full h-[240px] bg-gray-700 flex items-center justify-center mb-2 rounded">
                                    🖼️
                                  </div>
                                )}
                                <span className="text-sm text-center">{groupedServices[group][0]}</span>
                              </div>
                            )}
                          </div>

                          {/* Средняя колонка: две маленькие карточки */}
                          <div className="flex flex-col gap-4 w-1/3">
                            {groupedServices[group].length > 1 && (
                              <div
                                key={groupedServices[group][1]}
                                onClick={() => {setSelectedService(groupedServices[group][1]);
                                setActiveGroup(null);
                              }}
                                className="flex flex-col items-center justify-center p-3 rounded cursor-pointer hover:bg-orange-500 hover:text-black transition-colors"
                              >
                                {serviceImages[groupedServices[group][1]] ? (
                                  <img
                                    src={serviceImages[groupedServices[group][1]]}
                                    alt={groupedServices[group][1]}
                                    className="w-full h-20 object-cover mb-2 rounded"
                                    style={{ objectFit: "cover", objectPosition: "center" }}
                                  />
                                ) : (
                                  <div className="w-full h-20 bg-gray-700 flex items-center justify-center mb-2 rounded">
                                    🖼️
                                  </div>
                                )}
                                <span className="text-xs text-center">{groupedServices[group][1]}</span>
                              </div>
                            )}

                            {groupedServices[group].length > 2 && (
                              <div
                                key={groupedServices[group][2]}
                                onClick={() => {setSelectedService(groupedServices[group][2]);
                                setActiveGroup(null);
                              }}
                                className="flex flex-col items-center justify-center p-3 rounded cursor-pointer hover:bg-orange-500 hover:text-black transition-colors"
                              >
                                {serviceImages[groupedServices[group][2]] ? (
                                  <img
                                    src={serviceImages[groupedServices[group][2]]}
                                    alt={groupedServices[group][2]}
                                    className="w-full h-20 object-cover mb-2 rounded"
                                    style={{ objectFit: "cover", objectPosition: "center" }}
                                  />
                                ) : (
                                  <div className="w-full h-20 bg-gray-700 flex items-center justify-center mb-2 rounded">
                                    🖼️
                                  </div>
                                )}
                                <span className="text-xs text-center">{groupedServices[group][2]}</span>
                              </div>
                            )}
                          </div>

                          {/* Правая колонка: компактный список услуг без фона */}
                          {group !== "Диски и шиномонтаж" && groupedServices[group].length > 3 && (
                            <div className="w-1/3 rounded p-3 flex flex-col">
                              <ul className="space-y-1">
                                {groupedServices[group].slice(3).map((service) => (
                                  <li
                                    key={service}
                                    onClick={() => {setSelectedService(service);
                                      setActiveGroup(null);
                                    }}
                                    className="px-3 py-2 hover:bg-orange-500 hover:text-black cursor-pointer rounded text-sm transition-colors"
                                  >
                                    {service}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* ВЕРТИКАЛЬНЫЙ СПИСОК ДЛЯ МОБИЛЬНЫХ */}
            <div className="block md:hidden w-full">
              <div className="space-y-2">
                {Object.entries(groupedServices).map(([group, services]) => (
                  <div key={group} className="border-b border-gray-700 pb-2">
                    {/* Заголовок группы */}
                    <div
                      className="flex justify-between items-center p-3 bg-gray-800 rounded cursor-pointer hover:bg-orange-500 hover:text-black transition-colors"
                      onClick={() => setMobileOpenGroup(mobileOpenGroup === group ? null : group)}
                    >
                      <span className="font-semibold">{group}</span>
                      <span>{mobileOpenGroup === group ? '▲' : '▼'}</span>
                    </div>

                    {/* Список услуг группы */}
                    {mobileOpenGroup === group && (
                      <div className="mt-2 bg-gray-800 rounded p-3">
                        <ul className="space-y-2">
                          {services.map((service) => (
                            <li
                              key={service}
                              onClick={() => {
                                setSelectedService(service);
                                setMobileOpenGroup(null);
                              }}
                              className="p-2 hover:bg-orange-500 hover:text-black cursor-pointer rounded transition-colors text-sm"
                            >
                              {service}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Контент выбранной услуги */}
        <div className="bg-gray-900 shadow-md rounded p-4 flex flex-col md:flex-row gap-6 min-h-[300px]">
          {/* Левая часть: фото */}
          <div className="md:w-1/2 flex items-center justify-center bg-gray-800 rounded overflow-hidden">
            {selectedService ? (
              serviceImages[selectedService] ? (
                <img
                  src={serviceImages[selectedService]}
                  alt={selectedService}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="text-gray-400 text-center p-4">
                  Фото для «{selectedService}» пока нет
                </div>
              )
            ) : (
              <div className="text-gray-400 text-center p-4">
                Выберите услугу для просмотра
              </div>
            )}
          </div>

          {/* Правая часть: таблица */}
          <div className="md:w-1/2 overflow-x-auto">
            {selectedService && (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-800 text-gray-200">
                    <th className="px-4 py-2 border-b border-gray-700">Услуга</th>
                    {["Ремонт двигателя", "Ремонт передней и задней подвески", "Ремонт подвески", "Работа с подвеской", "Замена деталей двигателя"].includes(selectedService) ? (
                      <>
                        <th className="px-4 py-2 border-b border-gray-700">Отечественные авто / цена от</th>
                        <th className="px-4 py-2 border-b border-gray-700">Иномарки / цена от</th>
                      </>
                    ) : (
                      <th className="px-4 py-2 border-b border-gray-700">Цена от</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {/* ... ваш существующий код таблицы с servicesData... */}
                  {servicesData[selectedService]?.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-700 transition-colors">
                      <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
                      <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
                    </tr>
                  ))}
                  {servicesData2[selectedService]?.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-700 transition-colors">
                      <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
                      <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
                    </tr>
                  ))}
                  {/* ... остальные servicesData... */}
                  {servicesData3[selectedService]?.map((item, idx) => (
    <tr key={idx} className="hover:bg-gray-700 transition-colors">
      <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
    </tr>
  ))}
  {servicesData4[selectedService]?.map((item, idx) => (
    <tr key={idx} className="hover:bg-gray-700 transition-colors">
      <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.priceDomestic}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.priceForeign}</td>
    </tr>
  ))}
  {servicesData04[selectedService]?.map((item, idx) => (
    <tr key={idx} className="hover:bg-gray-700 transition-colors">
      <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.priceDomestic}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.priceForeign}</td>
    </tr>
  ))}
  {servicesData05[selectedService]?.map((item, idx) => (
    <tr key={idx} className="hover:bg-gray-700 transition-colors">
      <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.priceDomestic}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.priceForeign}</td>
    </tr>
  ))}
  {servicesData5[selectedService]?.map((item, idx) => (
    <tr key={idx} className="hover:bg-gray-700 transition-colors">
      <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.priceDomestic}</td>
      <td className="px-4 py-2 border-b border-gray-700">{item.priceForeign}</td>
    </tr>
  ))}
  {servicesData6[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
))}
{servicesData7[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
))}
{servicesData8[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
))}
{servicesData9[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
))}
{servicesData10[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
))}
{servicesData11[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
))}

{servicesData13[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
))}
{servicesData14[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
))}
{servicesData15[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData001[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData002[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData003[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData004[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData005[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData006[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData007[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData008[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData009[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData0010[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData0011[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData0012[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData0013[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData01[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
  {servicesData02[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
    {servicesData03[selectedService]?.map((item, idx) => (
  <tr key={idx} className="hover:bg-gray-700 transition-colors">
    <td className="px-4 py-2 border-b border-gray-700">{item.name}</td>
    <td className="px-4 py-2 border-b border-gray-700">{item.price}</td>
  </tr>
  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
  
}