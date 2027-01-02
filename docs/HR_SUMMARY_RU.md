# Кратко для HR

[VM One 0.1.84](VM-ONE.md) открывает справку на четырёх языках до входа. FlipClock вышел на iPhone и iPad в версии 1.1.0, на Mac доступна 1.2.0. В [закрытом пилоте VM Life](VM-LIFE.md) отдельно показаны локальные сборки 40 и 41 со сканированием счетов, семейными задачами и виджетами.

Это одностраничное описание для русскоязычных рекрутеров и hiring-менеджеров. Полное описание продукта, результаты проверок и скриншоты находятся в основном [README](../README.md).

## Что это за проект

VMNorth.com — production-oriented full-stack платформа, а не макет лендинга. В ней объединены мультиязычный публичный сайт, проектный бриф, realtime-чат, публикация портфолио, устанавливаемая Admin PWA и защищённые операционные разделы.

Проект показывает полный цикл владения продуктом: структура и UX, frontend, backend, авторизация, хранение данных, локализация, deployment-модель, проверки и техническая документация.

## Что посмотреть

| Что нужно оценить | Ссылка |
| --- | --- |
| Возможности продукта и измеримые результаты | [README и Verified Results](../README.md#verified-results) |
| Приложения для iPhone, iPad и Mac | [VM One и FlipClock Display](../README.md#app-and-trust-surfaces) |
| Предварительный обзор Mac 1.4.0 | [Бесплатная синхронизация](../screenshots/flipclock-support-sync.png) настроек через iCloud и [расширенный прогноз Pro](../screenshots/flipclock-prototype.png) с демонстрационными данными |
| Реальные экраны админки и connected sites | [Admin Operations](../README.md#admin-operations) |
| Потоки данных, безопасность и архитектурные компромиссы | [Architecture Overview](./ARCHITECTURE_OVERVIEW.md) |
| Безопасная схема production deployment | [Deployment Overview](./DEPLOYMENT_OVERVIEW.md) |
| Короткий сценарий демонстрации | [Demo Script](./DEMO_SCRIPT.md) |
| Работающий продукт | [vmnorth.com](https://vmnorth.com) |

Для VM One есть отдельные ссылки на [загрузку для iPhone и iPad](https://apps.apple.com/ca/app/vm-one/id6840408615) и [вход в студию](https://booking.vmnorth.com/login) по коду из письма или ключу доступа.

## Короткая формулировка для интервью

> Я разработал мультиязычную full-stack платформу на React, TypeScript и Node.js с PostgreSQL, realtime-чатом, структурированными лидами, passkey-first Admin PWA, управлением подключёнными сайтами, аналитикой и production-проверками.

Полезные темы для технического разговора:

- почему для live-обновлений выбран SSE;
- почему PostgreSQL и JSON-хранилища отвечают за разные типы данных;
- как публичный сайт и Admin PWA обращаются к общему API со своих хостов;
- как публичные материалы отделены от приватного кода и production-конфигурации.

## Доступ к исходникам

Исходный код и приватные CI workflow намеренно не опубликованы. Для серьёзного найма можно провести закрытый технический walkthrough без передачи credentials, пользовательских данных или production-доступа.

[LinkedIn](https://www.linkedin.com/in/viacheslav-murakhin) · [Email](mailto:hello@vmnorth.com) · [Portfolio](https://viacheslavmurakhin.com)
