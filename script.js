const bounds = L.latLngBounds([41, 19], [82, 190]);

const map = L.map('map', {
    center: [62, 100],
    zoom: 3,
    minZoom: 3,
    maxBounds: bounds,
    maxBoundsViscosity: 1.0
});

L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(map);

// Те же 101 объект из твоего списка
const points = [
    { name: "Азовское море", coords: [46.0, 36.5] },
    { name: "Алдан (река)", coords: [60.2, 130.1] },
    { name: "Алданское нагорье", coords: [58.5, 125.0] },
    { name: "Алтай", coords: [50.0, 86.0] },
    { name: "Амур (река)", coords: [50.0, 137.5] },
    { name: "Анабарское плато", coords: [71.0, 107.0] },
    { name: "Ангара (река)", coords: [56.2, 102.0] },
    { name: "Ангарский кряж", coords: [57.5, 103.5] },
    { name: "Баренцево море", coords: [75.0, 40.0] },
    { name: "Байкал (озеро)", coords: [53.5, 108.0] },
    { name: "Байдарацкая губа", coords: [69.1, 67.6] },
    { name: "Барабинская низм.", coords: [55.3, 78.5] },
    { name: "Белое море", coords: [65.5, 39.0] },
    { name: "Белуха (гора)", coords: [49.8, 86.6] },
    { name: "Берингово море", coords: [60.0, 175.0] },
    { name: "Бырранга (горы)", coords: [75.0, 95.0] },
    { name: "Валдайская возв.", coords: [58.0, 33.5] },
    { name: "Верхоянский хребет", coords: [67.0, 129.0] },
    { name: "Вилюй (река)", coords: [63.5, 115.0] },
    { name: "Вилюйское плато", coords: [66.5, 110.0] },
    { name: "Витимское плоскогорье", coords: [54.0, 113.5] },
    { name: "Волга (река)", coords: [50.0, 46.0] },
    { name: "Русская равнина", coords: [55.0, 40.0] },
    { name: "Восточно-Сибирское море", coords: [72.0, 163.0] },
    { name: "Восточный Саян", coords: [53.0, 99.0] },
    { name: "Джугджур (хребет)", coords: [58.0, 136.0] },
    { name: "Дон (река)", coords: [48.0, 41.0] },
    { name: "Енисей (река)", coords: [65.0, 89.0] },
    { name: "Енисейский залив", coords: [72.5, 80.5] },
    { name: "Западная Сибирь", coords: [60.0, 75.0] },
    { name: "Западный Саян", coords: [52.0, 93.0] },
    { name: "Зея (река)", coords: [53.5, 128.0] },
    { name: "Идигирка (река)", coords: [68.0, 146.0] },
    { name: "Иртыш (река)", coords: [58.0, 70.0] },
    { name: "Кавказ", coords: [43.0, 43.0] },
    { name: "Кама (река)", coords: [56.5, 53.5] },
    { name: "Каспийское море", coords: [44.0, 51.0] },
    { name: "Колыма (река)", coords: [66.0, 155.0] },
    { name: "Колымская низм.", coords: [68.5, 158.0] },
    { name: "Колымское нагорье", coords: [63.0, 153.0] },
    { name: "Корякское нагорье", coords: [62.0, 171.0] },
    { name: "Курильские острова", coords: [47.0, 152.0] },
    { name: "Ладожское озеро", coords: [61.0, 31.5] },
    { name: "Лаптевых море", coords: [76.0, 125.0] },
    { name: "Лена (река)", coords: [66.0, 123.0] },
    { name: "Надым (река)", coords: [65.5, 73.0] },
    { name: "Народная (гора)", coords: [65.2, 60.1] },
    { name: "Нижняя Тунгуска (река)", coords: [64.0, 100.0] },
    { name: "Обская губа", coords: [69.1, 73.1] },
    { name: "Общий Сырт", coords: [52.0, 52.0] },
    { name: "Обь (река)", coords: [61.0, 69.0] },
    { name: "Ока (река)", coords: [55.0, 40.0] },
    { name: "Онежское озеро", coords: [61.8, 35.5] },
    { name: "Охотское море", coords: [55.0, 150.0] },
    { name: "Печора (река)", coords: [65.1, 54.1] },
    { name: "Победа (гора)", coords: [65.1, 147.0] },
    { name: "Подкаменная Тунгуска", coords: [61.5, 96.0] },
    { name: "Приволжская возв.", coords: [53.0, 47.0] },
    { name: "Прикаспийская низм.", coords: [47.0, 48.0] },
    { name: "Приленское плато", coords: [61.0, 115.0] },
    { name: "Пур (река)", coords: [66.1, 78.1] },
    { name: "Путорана (плато)", coords: [69.0, 93.0] },
    { name: "Рыбинское в-ще", coords: [58.5, 38.5] },
    { name: "Сахалин (остров)", coords: [51.0, 143.0] },
    { name: "Северная Двина (река)", coords: [63.0, 44.0] },
    { name: "Северные Увалы", coords: [60.0, 48.0] },
    { name: "Северо-Сибирская низм.", coords: [72.0, 95.0] },
    { name: "Селемджа (река)", coords: [52.5, 131.0] },
    { name: "Сибирские Увалы", coords: [63.0, 75.0] },
    { name: "Сихотэ-Алинь", coords: [45.0, 136.0] },
    { name: "Смоленско-Московская возв.", coords: [55.5, 35.0] },
    { name: "Среднерусская возв.", coords: [52.5, 37.0] },
    { name: "Среднесибирское плоскогорье", coords: [64.0, 100.0] },
    { name: "Срединный хребет", coords: [56.0, 158.5] },
    { name: "Становое нагорье", coords: [56.1, 115.1] },
    { name: "Становой хребет", coords: [56.0, 125.0] },
    { name: "Сунтар-Хаята (хребет)", coords: [62.5, 141.0] },
    { name: "Таз (река)", coords: [66.2, 80.2] },
    { name: "Таймыр (озеро)", coords: [74.5, 103.0] },
    { name: "Тиманский кряж", coords: [65.0, 50.0] },
    { name: "Тобол (река)", coords: [56.5, 66.5] },
    { name: "Уральские горы", coords: [60.0, 60.0] },
    { name: "Уссури (река)", coords: [46.0, 134.0] },
    { name: "Ханка (озеро)", coords: [45.0, 132.5] },
    { name: "Хатангский залив", coords: [73.8, 107.0] },
    { name: "Цимлянское в-ще", coords: [47.8, 43.0] },
    { name: "Центральноякутская равнина", coords: [63.0, 127.0] },
    { name: "Чаны (озеро)", coords: [54.8, 77.5] },
    { name: "Хребет Черского", coords: [65.5, 144.0] },
    { name: "Черное море", coords: [43.5, 34.0] },
    { name: "Чешская губа", coords: [67.0, 47.5] },
    { name: "Чукотское море", coords: [70.0, -175.0] },
    { name: "Чукотское нагорье", coords: [67.5, 177.0] },
    { name: "Шивелуч (вулкан)", coords: [56.6, 161.3] },
    { name: "Эльбрус (гора)", coords: [43.3, 42.4] },
    { name: "Юкагирское плоскогорье", coords: [66.0, 151.0] },
    { name: "Якутское плато", coords: [61.0, 128.0] },
    { name: "Яна (река)", coords: [69.5, 135.0] },
    { name: "Яно-Индигирская низм.", coords: [71.0, 140.0] },
    { name: "Янское плоскогорье", coords: [68.0, 133.0] },
    { name: "Японское море", coords: [40.0, 135.0] }
];

let currentTarget = null;

// Функция для выбора нового случайного вопроса
function nextQuestion() {
    const randomIndex = Math.floor(Math.random() * points.length);
    currentTarget = points[randomIndex];
    document.getElementById('question-text').innerText = `Где находится: ${currentTarget.name}?`;
    document.getElementById('status-text').innerText = "Нажми на правильную точку";
    document.getElementById('status-text').style.color = "#7f8c8d";
}

// Отрисовка точек
points.forEach(p => {
    const marker = L.circleMarker(p.coords, {
        radius: 12,
        fillColor: "#3498db",
        color: "#fff",
        weight: 2,
        fillOpacity: 0.8
    }).addTo(map);

    // Логика клика
    marker.on('click', () => {
        if (p.name === currentTarget.name) {
            // ПРАВИЛЬНО
            document.getElementById('status-text').innerText = "Правильно! 🎉";
            document.getElementById('status-text').style.color = "#27ae60";
            
            // Временно подсвечиваем зеленым
            marker.setStyle({ fillColor: "#2ecc71", fillOpacity: 1 });
            
            setTimeout(() => {
                marker.setStyle({ fillColor: "#3498db", fillOpacity: 0.8 });
                nextQuestion(); // Следующий вопрос через секунду
            }, 1000);
            
        } else {
            // НЕПРАВИЛЬНО
            document.getElementById('status-text').innerText = "Неправильно! Попробуй еще раз. ❌";
            document.getElementById('status-text').style.color = "#e74c3c";
            
            // Временно подсвечиваем красным
            marker.setStyle({ fillColor: "#e74c3c", fillOpacity: 1 });
            setTimeout(() => {
                marker.setStyle({ fillColor: "#3498db", fillOpacity: 0.8 });
            }, 500);
        }
    });
});

// Запуск первого вопроса
nextQuestion();
