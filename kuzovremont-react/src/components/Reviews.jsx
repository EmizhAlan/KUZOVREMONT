import { useRef } from "react";
import { FaStar, FaChevronLeft, FaChevronRight, FaPaperPlane } from "react-icons/fa";

export default function ReviewsCarousel() {
  const scrollContainerRef = useRef(null);

  const reviews = [
  { id: 1, name: "Алексей", lastName: "П.", patronymic: "И.", text: "Делал кузовной ремонт после ДТП — всё отлично! Краска подобрана идеально, никаких следов повреждений. Машина как новая.", rating: 5 },
  { id: 2, name: "Марина", lastName: "К.", patronymic: "Н.", text: "Обратилась на СТО по совету знакомых. Очень довольна! Всё объяснили, показали, сделали быстро и недорого.", rating: 5 },
  { id: 3, name: "Владимир", lastName: "С.", patronymic: "А.", text: "Меняли масло и фильтры — всё чётко, без лишних разговоров. Цены приемлемые, персонал вежливый.", rating: 5 },
  { id: 4, name: "Ольга", lastName: "Т.", patronymic: "Р.", text: "Красила бампер и крыло — идеально по цвету, без разводов и бликов. Работой осталась очень довольна!", rating: 5 },
  { id: 5, name: "Сергей", lastName: "М.", patronymic: "В.", text: "Ремонт подвески сделали быстро и качественно. Машина едет как новая. Спасибо мастерам!", rating: 5 },
  { id: 6, name: "Игорь", lastName: "К.", patronymic: "А.", text: "Делал сход-развал и диагностику. Всё чётко, по времени не задержали. Приятно удивила цена.", rating: 5 },
  { id: 7, name: "Екатерина", lastName: "Л.", patronymic: "В.", text: "После ремонта кузова машина выглядит лучше, чем до аварии! Отличный сервис.", rating: 5 },
  { id: 8, name: "Дмитрий", lastName: "Р.", patronymic: "Н.", text: "Приезжал на замену сцепления. Работу сделали в срок, всё работает идеально.", rating: 5 },
  { id: 9, name: "Николай", lastName: "Ч.", patronymic: "В.", text: "Очень порадовало отношение к клиентам. Объяснили, что нужно менять, без навязывания лишнего.", rating: 5 },
  { id: 10, name: "Анна", lastName: "Ф.", patronymic: "О.", text: "Шиномонтаж и балансировка прошли быстро, ребята работают слаженно. Всем рекомендую!", rating: 5 },
  { id: 11, name: "Михаил", lastName: "Е.", patronymic: "А.", text: "Полная покраска авто — идеально! Ни шагрени, ни перепадов. Очень доволен результатом.", rating: 5 },
  { id: 12, name: "Виктория", lastName: "Д.", patronymic: "С.", text: "Делала химчистку салона — запах ушёл, всё чисто и аккуратно. Благодарю за качественную работу!", rating: 5 },
  { id: 13, name: "Геннадий", lastName: "П.", patronymic: "Р.", text: "Меняли тормозные колодки и диски — всё четко, быстро и аккуратно. Мастера знают своё дело.", rating: 5 },
  { id: 14, name: "Татьяна", lastName: "Ц.", patronymic: "Е.", text: "Понравилось, что всё по записи и без очередей. СТО современное, с чистой зоной ожидания.", rating: 5 },
  { id: 15, name: "Денис", lastName: "В.", patronymic: "О.", text: "Обслуживаюсь уже второй год. Всегда приятные цены и качественная работа.", rating: 5 },
  { id: 16, name: "Артём", lastName: "С.", patronymic: "Ю.", text: "Ремонтировал АКПП — всё отлично, коробка теперь работает мягко, без рывков.", rating: 5 },
  { id: 17, name: "Станислав", lastName: "Л.", patronymic: "Р.", text: "Покраска крыла и двери — отлично! Машина выглядит как с завода. Спасибо мастеру Ивану!", rating: 5 },
  { id: 18, name: "Юлия", lastName: "Б.", patronymic: "И.", text: "Сервис на уровне! Сделали диагностику, всё объяснили, показали фото до и после.", rating: 5 },
  { id: 19, name: "Григорий", lastName: "Ш.", patronymic: "Т.", text: "Ремонт ходовой части — быстро, чётко и без лишних разговоров. Отличная команда!", rating: 5 },
  { id: 20, name: "Павел", lastName: "Г.", patronymic: "А.", text: "Мойка двигателя и полировка кузова — авто блестит как новое. Спасибо за внимание к деталям!", rating: 5 },
  { id: 21, name: "Олег", lastName: "Ф.", patronymic: "Е.", text: "Диагностика показала больше проблем, чем ожидал, но сделали всё грамотно и без переплаты.", rating: 4 },
  { id: 22, name: "Лилия", lastName: "Ц.", patronymic: "Н.", text: "Хорошее обслуживание, но пришлось подождать, пока освободится мастер.", rating: 4 },
  { id: 23, name: "Роман", lastName: "Б.", patronymic: "Г.", text: "Сделали всё, как договаривались, но могли бы помыть машину после ремонта.", rating: 4 },
  { id: 24, name: "Илья", lastName: "К.", patronymic: "А.", text: "Отличная работа! Быстро устранили течь масла и заменили фильтры.", rating: 5 },
  { id: 25, name: "Евгений", lastName: "Ж.", patronymic: "И.", text: "Делал кузовной ремонт — всё чётко. Немного задержали выдачу, но результат отличный.", rating: 4 },
  { id: 26, name: "Светлана", lastName: "П.", patronymic: "С.", text: "Красила крышу и двери — всё ровно, цвет в цвет. Рекомендую!", rating: 5 },
  { id: 27, name: "Наталья", lastName: "Р.", patronymic: "О.", text: "Сервис современный, персонал вежливый, но ожидала чуть быстрее замену.", rating: 4 },
  { id: 28, name: "Василий", lastName: "Д.", patronymic: "П.", text: "Ремонтировал подвеску — всё супер! Машина поехала как новая.", rating: 5 },
  { id: 29, name: "Инна", lastName: "Е.", patronymic: "М.", text: "Замена ремня ГРМ прошла быстро и аккуратно. Дали гарантию на работу.", rating: 5 },
  { id: 30, name: "Максим", lastName: "Х.", patronymic: "А.", text: "Проверяли кондиционер — сделали за 20 минут! Работает идеально.", rating: 5 },
  { id: 31, name: "Карина", lastName: "О.", patronymic: "С.", text: "Всё сделали качественно, но не сразу нашли причину стука.", rating: 4 },
  { id: 32, name: "Рустам", lastName: "Л.", patronymic: "З.", text: "Отличная работа по кузову, всё ровно, без дефектов. Благодарю мастеров!", rating: 5 },
  { id: 33, name: "Семён", lastName: "Н.", patronymic: "В.", text: "Меняли стартер, сделали быстро, дали гарантию. Всем доволен.", rating: 5 },
  { id: 34, name: "Елизавета", lastName: "Д.", patronymic: "Т.", text: "Диагностика прошла оперативно, мастера вежливые. Немного дороговато, но качество отличное.", rating: 4 },
  { id: 35, name: "Виталий", lastName: "М.", patronymic: "П.", text: "Уже не первый раз обращаюсь. Как всегда, всё на высоте!", rating: 5 },
  { id: 36, name: "Полина", lastName: "И.", patronymic: "Р.", text: "Заменили тормозные колодки за полчаса. Отличная работа!", rating: 5 },
  { id: 37, name: "Андрей", lastName: "С.", patronymic: "П.", text: "Хорошо сделали кузовной ремонт, но записали не с первого раза.", rating: 4 },
  { id: 38, name: "Валерий", lastName: "Т.", patronymic: "К.", text: "Делал полную полировку — машина блестит! Работают профессионалы.", rating: 5 },
  { id: 39, name: "Диана", lastName: "Ч.", patronymic: "О.", text: "Всё понравилось, но ожидала чуть быстрее по срокам.", rating: 4 },
  { id: 40, name: "Михаил", lastName: "Ю.", patronymic: "Г.", text: "Отличный шиномонтаж! Всё сделали за 15 минут, кофе в зоне ожидания — приятный бонус.", rating: 5 },
  { id: 41, name: "Вероника", lastName: "Ж.", patronymic: "И.", text: "Отличный сервис! После покраски вообще не видно, где было повреждение.", rating: 5 },
  { id: 42, name: "Георгий", lastName: "О.", patronymic: "Н.", text: "Меняли радиатор — всё аккуратно, без подтёков. Спасибо мастерам!", rating: 5 },
  { id: 43, name: "Никита", lastName: "Ц.", patronymic: "Ф.", text: "Хорошо сделали, но не перезвонили, когда обещали.", rating: 4 },
  { id: 44, name: "Александр", lastName: "Р.", patronymic: "М.", text: "Всё сделали отлично — теперь езжу спокойно. СТО однозначно рекомендую!", rating: 5 },
  { id: 45, name: "Людмила", lastName: "Б.", patronymic: "Е.", text: "Замена масла, фильтров, проверка тормозов — всё быстро и качественно!", rating: 5 },
  { id: 46, name: "Юрий", lastName: "П.", patronymic: "О.", text: "Немного задержали выдачу машины, но работа выполнена отлично.", rating: 4 },
  { id: 47, name: "Вячеслав", lastName: "К.", patronymic: "Н.", text: "Понравилось, что всё объяснили, показали старые детали. Приятно работать с честными людьми.", rating: 5 },
  { id: 48, name: "Алина", lastName: "Щ.", patronymic: "Т.", text: "Хороший сервис, сделали быстро, но парковка маловата.", rating: 4 },
  { id: 49, name: "Глеб", lastName: "М.", patronymic: "Е.", text: "После ремонта рулевая стала как новая! Спасибо за внимание и аккуратность.", rating: 5 },
  { id: 50, name: "Егор", lastName: "Х.", patronymic: "И.", text: "Всё супер, но хотелось бы чуть меньше ждать диагностику.", rating: 4 },
  { id: 51, name: "София", lastName: "Г.", patronymic: "К.", text: "Обслуживание на высшем уровне! Всё в срок, без сюрпризов.", rating: 5 },
  { id: 52, name: "Лев", lastName: "Д.", patronymic: "М.", text: "Хороший сервис, только парковка тесная.", rating: 4 },
  { id: 53, name: "Арсен", lastName: "Т.", patronymic: "П.", text: "Сделали химчистку и полировку — салон как новый. Спасибо!", rating: 5 },
  { id: 54, name: "Дарья", lastName: "Е.", patronymic: "В.", text: "Очень внимательные мастера! Всё объяснили, показали, дали рекомендации.", rating: 5 },
  { id: 55, name: "Кирилл", lastName: "Н.", patronymic: "З.", text: "Работа отличная, но позвонили с опозданием на день.", rating: 4 },
  { id: 56, name: "Алёна", lastName: "С.", patronymic: "П.", text: "Меняли стекло — всё аккуратно, быстро и с гарантией. Спасибо!", rating: 5 },
  { id: 57, name: "Иван", lastName: "В.", patronymic: "Е.", text: "Делали ремонт ходовой — всё отлично, как всегда!", rating: 5 },
  { id: 58, name: "Тимофей", lastName: "Ц.", patronymic: "Ю.", text: "Работа нормальная, но пришлось напомнить про мойку после ремонта.", rating: 4 },
  { id: 59, name: "Елена", lastName: "О.", patronymic: "И.", text: "Очень довольна! Всё чётко, вежливо и качественно. Мастера — профессионалы!", rating: 5 },
  { id: 60, name: "Константин", lastName: "Ф.", patronymic: "А.", text: "Всё сделали хорошо, но хотелось бы чуть быстрее.", rating: 4 },
];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 384; // w-96 = 384px
      scrollContainerRef.current.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 384; // w-96 = 384px
      scrollContainerRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  };

  return (
    <section id="reviews" className="py-12 md:py-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-orange-500 mb-3 md:mb-4">
            Отзывы наших клиентов
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-4">
            Мы ценим обратную связь и всегда рады делиться впечатлениями клиентов.
          </p>
        </div>

        {/* Карусель с стрелками */}
        <div className="relative mb-12 md:mb-16">
          {/* Кнопка влево - скрыта на мобильных */}
          <button
            onClick={scrollLeft}
            className="hidden sm:flex absolute left-0 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white p-3 md:p-4 rounded-full z-10 transition-all duration-300 shadow-lg -translate-x-1/2"
          >
            <FaChevronLeft className="text-lg md:text-xl" />
          </button>

          {/* Кнопка вправо - скрыта на мобильных */}
          <button
            onClick={scrollRight}
            className="hidden sm:flex absolute right-0 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white p-3 md:p-4 rounded-full z-10 transition-all duration-300 shadow-lg translate-x-1/2"
          >
            <FaChevronRight className="text-lg md:text-xl" />
          </button>

          {/* Контейнер с отзывами */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 md:gap-6 lg:gap-8 overflow-x-auto scrollbar-hide py-4 md:py-6 px-2 sm:px-4 md:px-8 lg:px-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex-shrink-0 w-80 sm:w-96 bg-gray-800/30 border border-gray-700 rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 hover:border-orange-500/30 transition-all duration-300 hover:shadow-lg md:hover:shadow-xl flex flex-col min-h-[200px] sm:min-h-[250px] md:min-h-[280px] lg:min-h-[320px]"
              >
                {/* Текст отзыва */}
                <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 md:mb-8 italic line-clamp-4 sm:line-clamp-5 flex-grow">
                  "{review.text}"
                </p>

                {/* Нижняя часть с именем и рейтингом */}
                <div className="flex items-center justify-between mt-auto">
                  {/* Имя клиента слева */}
                  <div className="text-white font-semibold text-base sm:text-lg md:text-xl">
                    — {review.name} {review.lastName}{review.patronymic}
                  </div>
                  
                  {/* Звёзды рейтинга справа */}
                  <div className="flex">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <FaStar key={idx} className="text-orange-500 mx-0.5 sm:mx-1 text-sm sm:text-base md:text-lg" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Индикаторы для мобильных - точки прокрутки */}
          <div className="flex justify-center gap-2 mt-4 sm:hidden">
            {reviews.slice(0, 3).map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 bg-gray-600 rounded-full"
              />
            ))}
          </div>
        </div>

        {/* Кнопка отправки отзыва */}
        <div className="text-center">
          <a
            href="https://web.telegram.org/a/#987073868"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold text-sm sm:text-base md:text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <FaPaperPlane className="text-base sm:text-xl" />
            Оставить отзыв
          </a>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-4 {
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-5 {
          display: -webkit-box;
          -webkit-line-clamp: 5;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}