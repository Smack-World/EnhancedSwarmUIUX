// Hand-written EN -> RU dictionary for SwarmUI (Enhanced SwarmUI UX bilingual module).
// Format: one entry per line "English<TAB>Русский". Lines starting with # are comments.
window.EUX_BI_DICT_TSV = (window.EUX_BI_DICT_TSV || '') + String.raw`
# ===== Top tabs / main layout =====
Generate	Генерация
Simple	Простой режим
User	Пользователь
Utilities	Утилиты
Server	Сервер
Quick Tools Space	Место для быстрых инструментов
Quick Tools ⮟	Быстрые инструменты ⮟
Tools	Инструменты
Generate Previews	Генерировать превью
Generate Forever	Генерировать бесконечно
Interrupt	Прервать
Interrupt Current Session	Прервать текущую сессию
Interrupt All Sessions	Прервать все сессии
Interrupt And Generate	Прервать и сгенерировать
Alt+Click the Generate button to do this	Для этого нажмите кнопку Generate с зажатым Alt
Inputs	Параметры (ввод)
Batch	Пакет (текущие генерации)
History	История
Presets	Пресеты
Models	Модели
LoRAs	LoRA
Embeddings	Эмбеддинги
Wildcards	Вайлдкарды
ControlNets	ControlNet
VAEs	VAE
Current LoRAs	Текущие LoRA
Current presets	Текущие пресеты
Model	Модель
Video	Видео
Audio	Аудио
Filter parameters...	Фильтр параметров...
Hide Unaltered Parameters	Скрыть неизменённые параметры
Reload Parameter Values	Перезагрузить значения параметров
Reset Params to Default	Сбросить параметры по умолчанию
Reset Page Layout	Сбросить расположение страницы
Reshow Welcome Message	Снова показать приветствие
Display Advanced Options?	Расширенные параметры?
Display Normally-Hidden Options?	Показывать обычно скрытые параметры?
Type your prompt here... (or, drag/paste an image in to use Image Prompting)	Введите промпт... (или перетащите/вставьте сюда изображение для Image Prompting)
Optionally, type a negative prompt here...	Необязательно: введите негативный промпт...
Type any notes here...	Введите любые заметки...
This is an open text box where you can type any notes you need to keep track of. They will be temporarily persisted in browser session.	Свободное поле для любых заметок, которые нужно не забыть. Они хранятся временно, пока открыта вкладка браузера.
Negative Prompt is not available when CFG Scale is 1	Негативный промпт недоступен, когда CFG Scale равен 1
Prompt's Text-Encoder token count / chunk-size	Число токенов текстового энкодера в промпте / размер блока
Negative prompt's Text-Encoder token count / chunk-size	Число токенов текстового энкодера в негативном промпте / размер блока
Text-Encoder token count / chunk-size	Число токенов текстового энкодера / размер блока
Clear Attachments	Убрать вложения
Clear Selected Tool	Сбросить выбранный инструмент
Open Empty Image Editor	Открыть пустой редактор изображений
Show Prompt Tokenization	Показать токенизацию промпта
Your password was set by an admin, and you haven't yet changed it! Please go to the User Tab, then click "Change Password".	Ваш пароль задал администратор, и вы его ещё не меняли! Откройте вкладку User и нажмите «Change Password».
Cancel	Отмена
Save	Сохранить
Add	Добавить
Remove	Удалить
Delete	Удалить
Apply	Применить
Import	Импорт
Download	Скачать
Install	Установить
Update	Обновить
Enable	Включить
Disable	Отключить
Refresh	Обновить
Reset	Сбросить
Confirm	Подтвердить
Copy	Копировать
Submit	Отправить
Next	Далее
Previous	Назад
Retry	Повторить
Back	Назад
All	Все
all	все
Loading...	Загрузка...
(Loading...)	(Загрузка...)
(None)	(Нет)
(Unknown)	(Неизвестно)
(Not available)	(Недоступно)
(Disabled)	(Отключено)
Copied!	Скопировано!
Click to copy	Нажмите, чтобы скопировать
Done!	Готово!
Error:	Ошибка:
Name	Имя
Title	Название
Description	Описание
Author	Автор
License	Лицензия
Version	Версия
Date	Дата
Type	Тип
Path	Путь
Status	Статус
Actions	Действия
Actions...	Действия...
Filter	Фильтр
Filter:	Фильтр:
Filter...	Фильтр...
Sort:	Сортировка:
Reverse	Обратный порядок
Random	Случайно
Created	Создан
Modified	Изменён
DateCreated	Дата создания
DateModified	Дата изменения
Hash	Хеш
Default	По умолчанию
Toggle	Переключить
Select	Выбрать
Upload	Загрузить
Frames	Кадры
Seconds	Секунды
Random (Set to -1)	Случайно (поставить -1)
Reuse (from currently selected image)	Повторно (из выбранного изображения)
Ctrl+V: Paste Image	Ctrl+V: вставить изображение
Ctrl+V: Paste Video	Ctrl+V: вставить видео
Ctrl+V: Paste Audio	Ctrl+V: вставить аудио
Go back up 1 folder	Подняться на папку выше
Depth	Глубина
Depth of subfolders to show	Глубина отображаемых подпапок
Text filter, only show items that contain this text.	Текстовый фильтр: показывать только элементы, содержащие этот текст.
New Folder	Новая папка
# ===== Generate tab: batch / view options =====
Clear Batch	Очистить пакет
Clears the batch view.	Очищает область текущих генераций.
Auto Clear Batch	Автоочистка пакета
If enabled, automatically clears out the image batch when generating a new one. If disabled, leaves history to grow until you refresh the page.	Если включено, при новой генерации область текущих генераций очищается автоматически. Если выключено, она растёт, пока вы не обновите страницу.
Auto Swap To Images	Автопереключение на готовые изображения
If enabled, automatically swaps to new images the moment they're done generating.	Если включено, автоматически показывает новые изображения, как только они готовы.
Auto Swap To Previews	Автопереключение на превью
If enabled, automatically swaps to previews of new images the moment they're available, before the image itself is done generating.	Если включено, автоматически показывает превью новых изображений, как только они появляются, ещё до окончания генерации.
Separate Batches	Разделять пакеты
If enabled, images in generation batches will be in sections together (ie if you generate multiple batches at once, the separate batches won't mix).	Если включено, изображения каждого запуска группируются вместе (если запустить несколько пакетов сразу, они не перемешаются).
Show Load Spinners	Показывать индикаторы загрузки
If enabled, display loading spinners and failed generation crosses.	Если включено, показываются индикаторы загрузки и крестики на неудавшихся генерациях.
Play Videos	Воспроизводить видео
If enabled, video outputs in the batch view will play (silently). If disabled, they will be paused.	Если включено, видео в области текущих генераций воспроизводятся (без звука). Если выключено — стоят на паузе.
Single View	Одиночный вид
Side by Side	Рядом
Horizontal Slide	Горизонтальный слайдер
Vertical Slide	Вертикальный слайдер
Switch Image	Переключить изображение
Toggle Metadata	Показать/скрыть метаданные
Overlay Opacity	Прозрачность наложения
Transparency Overlay	Подложка прозрачности
Left Sidebar	Левая панель
Right Sidebar	Правая панель
Bottom Bar	Нижняя панель
Center Area	Центральная область
# ===== Image view / metadata panel =====
Reuse Parameters	Использовать эти параметры
Copies the parameters used to generate this image to the current generation settings	Переносит параметры, с которыми создано это изображение, в текущие настройки генерации
No parameters to copy!	Нет параметров для копирования!
Parameter	Параметр
Star	В избранное
Starred	Избранное
Unstar	Убрать из избранного
Enable Starred	Отметить избранным
Disable Starred	Убрать из избранного
Marks all selected images as starred if they are not already	Отмечает все выбранные изображения как избранные, если они ещё не отмечены
Marks all selected images as NOT starred if they are currently starred	Снимает отметку «избранное» со всех выбранных изображений, где она стоит
Star or unstar this image - starred images get moved to a separate folder and highlighted.	Добавить изображение в избранное или убрать из него. Избранные изображения переносятся в отдельную папку и выделяются.
Copy Raw Metadata	Копировать исходные метаданные
Copy Path	Копировать путь
Copies the relative file path of this image to your clipboard.	Копирует относительный путь к файлу этого изображения в буфер обмена.
Open In Folder	Открыть в папке
Opens the folder containing this image in your local PC file explorer.	Открывает папку с этим изображением в проводнике вашего компьютера.
Downloads this image to your PC.	Скачивает это изображение на ваш компьютер.
Deletes this image from the server.	Удаляет это изображение с сервера.
Are you sure you want to delete this image?\nHold shift to bypass.	Точно удалить это изображение?\nУдерживайте Shift, чтобы удалять без подтверждения.
Compare	Сравнить
Compare 2 images or 2 videos	Сравнить 2 изображения или 2 видео
Image 1	Изображение 1
Image 2	Изображение 2
Edit Video	Редактировать видео
Edit Audio	Редактировать аудио
Opens a Timeline Media Editor to edit this video	Открывает редактор с таймлайном для монтажа этого видео
Opens a Timeline Media Editor to edit this audio	Открывает редактор с таймлайном для монтажа этого аудио
Allow Animation	Разрешить анимацию
(click outside image to close)	(щёлкните вне изображения, чтобы закрыть)
Run SeedVR	Запустить SeedVR
Runs SeedVR on this image or video with the current SeedVR settings	Запускает SeedVR для этого изображения или видео с текущими настройками SeedVR
Select a SeedVR Model before using SeedVR.	Перед использованием SeedVR выберите модель SeedVR.
Total generation time:	Общее время генерации:
Refine Image	Доработать изображение
Use As Init	Использовать как исходное
Use Image	Использовать изображение
Vary	Вариация
Upscale	Увеличить
Original Prompt	Исходный промпт
Interpreted Prompt	Промпт после подстановки
# ===== Parameter groups (names) =====
Core Parameters	Основные параметры
Resolution	Разрешение
Res	Разреш.
Sampling	Сэмплинг
Init Image	Исходное изображение
Refine / Upscale	Доработка / апскейл
Refiner	Доработчик (Refiner)
Variation Seed	Сид вариации
Image Prompting	Промпт по изображению
Image To Video	Изображение в видео
Text To Video	Текст в видео
Text To Audio	Текст в аудио
Advanced Video	Расширенные настройки видео
Video Obscure Options	Редкие настройки видео
Video Extend	Продление видео
Video Context Window	Контекстное окно видео
Advanced Model Addons	Дополнительные модули модели
Swarm Internal	Служебные параметры Swarm
Regional Prompting	Региональные промпты
Segment Refining	Доработка сегментов
Segment Param Overrides	Переопределения для сегментов
Refiner Param Overrides	Переопределения для доработки
Advanced Sampling	Расширенный сэмплинг
Alternate Guidance	Альтернативное управление (guidance)
FreeU	FreeU
Other Fixes	Прочие исправления
User Group One	Пользовательская группа 1
User Group Two	Пользовательская группа 2
User Group Three	Пользовательская группа 3
-ungrouped-	-без группы-
Examples	Примеры
Examples:	Примеры:
Preview	Превью
Generate Preview Preset	Пресет для превью генерации
Install Controlnet Preprocessors	Установить препроцессоры ControlNet
Install Frame Interpolation	Установить интерполяцию кадров
Install IP Adapter	Установить IP-Adapter
Save to Server	Сохранить на сервер
Sets the Aspect Ratio to Custom, and resolution to a perfectly matched aspect ratio for this image (rounded to x32 pixels)	Ставит Aspect Ratio в Custom и подбирает разрешение точно под пропорции этого изображения (с округлением до 32 пикселей)
Cannot generate, no model selected.	Невозможно генерировать: не выбрана модель.
# ===== Parameter names =====
Prompt	Промпт
Negative Prompt	Негативный промпт
Prompt Images	Изображения для промпта
Prompt Audios	Аудио для промпта
Prompt Videos	Видео для промпта
ReVision Zero Prompt	Обнулить промпт для ReVision
Use Reference Only	Использовать Reference Only
Smart Image Prompt Resizing	Умное изменение размера изображений-подсказок
Images	Количество
Seed	Сид (зерно)
Steps	Шаги
CFG Scale	CFG Scale (сила следования промпту)
Variation Seed Strength	Сила вариации сида
Aspect Ratio	Соотношение сторон
Width	Ширина
Height	Высота
Side Length	Длина стороны
Cascade Latent Compression	Сжатие латента Cascade
SD3 TextEncs	Текстовые энкодеры SD3
Flux Guidance Scale	Flux Guidance Scale (встроенное управление)
Flux Disable Guidance	Отключить Flux Guidance
Zero Negative	Обнулять пустой негатив
Seamless Tileable	Бесшовная плитка
Init Image Creativity	Креативность (степень изменения исходника)
Creativity	Креативность
Init Image Reset To Norm	Сдвиг исходника к норме латента
Init Image Noise	Шум на исходном изображении
Mask Image	Маска
Mask Shrink Grow	Обрезка по маске с отступом
Mask Blur	Размытие маски
Mask Grow	Расширение маски
Init Image Recomposite Mask	Пересборка по маске на исходник
Use Inpainting Encode	Кодирование для инпейнтинга
Unsampler Prompt	Промпт для ансэмплинга
Refiner Control Percentage	Доля контроля доработчика
Refiner Method	Метод доработки
Refiner Upscale	Увеличение перед доработкой
Refiner Upscale Method	Метод увеличения перед доработкой
Refiner Do Tiling	Тайлинг при доработке
Refiner Model	Модель доработки
Refiner VAE	VAE доработчика
Refiner Steps	Шаги доработчика
Refiner CFG Scale	CFG Scale доработчика
Refiner HyperTile	HyperTile при доработке
ControlNet Preview Only	Только превью ControlNet
Video Model	Видеомодель
Video Swap Model	Вторая видеомодель (swap)
Video Swap Percent	Доля шагов второй видеомодели
Video Steps	Шаги видео
Video CFG	CFG видео
Video Resolution	Разрешение видео
Video2Video Creativity	Креативность видео-в-видео
Video End Image	Конечный кадр видео
Video FPS	FPS видео
Video Boomerang	Видео «бумеранг»
Video Format	Формат видео
Video Audio Input	Аудио на вход видео
Video Min CFG	Минимальный CFG видео
Video Motion Bucket	Motion Bucket (сила движения)
Video Augmentation Level	Уровень аугментации видео
Trim Video Start Frames	Обрезать кадры в начале видео
Trim Video End Frames	Обрезать кадры в конце видео
Video Extend Frame Overlap	Перекрытие кадров при продлении
Video Extend Model	Модель для продления видео
Video Extend Swap Model	Вторая модель для продления видео
Video Extend Swap Percent	Доля шагов второй модели продления
Video Extend Format	Формат продлённого видео
Video Preview Type	Тип превью видео
Video Frame Interpolation Multiplier	Множитель интерполяции кадров
Video Frame Interpolation Method	Метод интерполяции кадров
Video Context Length	Длина контекстного окна
Video Context Overlap	Перекрытие контекстных окон
VAE	VAE
Automatic VAE	Автоматический VAE
LoRA Weights	Веса LoRA
LoRA Tenc Weights	Веса LoRA для текстовых энкодеров
LoRA Section Confinement	Ограничение LoRA по секциям
CLIP-L Model	Модель CLIP-L
CLIP-G Model	Модель CLIP-G
CLIP-Vision Model	Модель CLIP-Vision
T5-XXL Model	Модель T5-XXL
LLaVA Model	Модель LLaVA
LLaMA Model	Модель LLaMA
Qwen Model	Модель Qwen
Ling Model	Модель Ling
Mistral Model	Модель Mistral
Gemma Model	Модель Gemma
GPT-OSS Model	Модель GPT-OSS
Torch Compile	Torch Compile (компиляция)
Override Prediction Type	Переопределить тип предсказания
Negative Model	Негативная модель
Negative Model Include LoRAs	LoRA в негативной модели
Batch Size	Размер пачки (batch)
Alt Resolution Height Multiplier	Множитель высоты от ширины
Raw Resolution	Разрешение в явном виде
Output Intermediate Images	Выводить промежуточные изображения
Do Not Save	Не сохранять
Do Not Save Intermediates	Не сохранять промежуточные
No Previews	Без превью
No Load Models	Не загружать модели
Just Load Model	Только загрузить модель
No Internal Special Handling	Без внутренней спецобработки
Continue After Errors	Продолжать после ошибок
Forward Raw Backend Data	Пересылать сырые данные бэкенда
Forward Swarm Data	Пересылать служебные данные Swarm
Webhooks	Вебхуки
[Internal] Backend Type	[Служебное] Тип бэкенда
Exact Backend ID	Точный ID бэкенда
Wildcard Seed	Сид вайлдкардов
Wildcard Seed Behavior	Поведение сида вайлдкардов
No Seed Increment	Не увеличивать сид
Personal Note	Личная заметка
Image Format	Формат изображения
Color Depth	Глубина цвета
Model Specific Enhancements	Улучшения под конкретную модель
Global Region Factor	Влияние общего промпта на регионы
Regional Object Cleanup Factor	Сила очистки объекта региона
Regional Object Inpainting Model	Модель инпейнтинга объектов региона
Debug Regional Prompting	Отладка региональных промптов
Mask Composite Unthresholded	Сборка по маске без порога
Save Segment Mask	Сохранять маску сегмента
Segment Mask Blur	Размытие маски сегмента
Segment Mask Grow	Расширение маски сегмента
Segment Mask Oversize	Запас размера маски сегмента
Segment Threshold Max	Максимальный порог сегмента
Segment Sort Order	Порядок сортировки сегментов
Segment Apply After	Когда применять сегменты
Segment Target Resolution	Целевое разрешение сегмента
Segment Model	Модель сегмента
Segment Steps	Шаги сегмента
Segment CFG Scale	CFG Scale сегмента
Sampler	Сэмплер
Scheduler	Планировщик (Scheduler)
Sampler Sigma Min	Минимальная сигма сэмплера
Sampler Sigma Max	Максимальная сигма сэмплера
Sigma Shift	Сдвиг сигмы (Sigma Shift)
Sampler Rho	Rho сэмплера
IP2P CFG 2	CFG 2 для IP2P
CLIP Stop At Layer	CLIP Stop At Layer (CLIP Skip)
VAE Tile Size	Размер тайла VAE
VAE Tile Overlap	Перекрытие тайлов VAE
VAE Temporal Tile Size	Размер временного тайла VAE
VAE Temporal Tile Overlap	Перекрытие временных тайлов VAE
Color Correction Behavior	Коррекция цвета
Remove Background	Удалить фон
Conditioning Multiplier	Множитель кондиционирования
Negative Conditioning Multiplier	Множитель негативного кондиционирования
End Steps Early	Завершить шаги раньше
Mask Behavior	Обработка маски
[FreeU] Apply To	[FreeU] Применять к
[FreeU] Version	[FreeU] Версия
[FreeU] Block One	[FreeU] Block 1
[FreeU] Block Two	[FreeU] Block 2
[FreeU] Skip One	[FreeU] Skip 1
[FreeU] Skip Two	[FreeU] Skip 2
Audio Silent Prefix Duration	Тишина в начале аудио
Audio Silent Suffix Duration	Тишина в конце аудио
Text2Audio Duration	Длительность аудио
Text2Audio Style	Стиль аудио
Text2Audio BPM	Темп (BPM)
Text2Audio Time Signature	Музыкальный размер
Text2Audio Language	Язык вокала
Text2Audio Key Scale	Тональность
Audio Format	Формат аудио
IP-Adapter Weight	Вес IP-Adapter
IP-Adapter Start	Начало IP-Adapter
IP-Adapter End	Конец IP-Adapter
IP-Adapter Weight Type	Тип распределения веса IP-Adapter
Enable Reference Latents	Reference Latents (референсные латенты)
Text Encoded Image	Изображение через текстовый энкодер
Style Model Merge Strength	Сила слияния со style-моделью
Style Model Multiply Strength	Сила умножения style-модели
Style Model Apply Start	Начало применения style-модели
ComfyUI Custom Workflow	Пользовательский воркфлоу ComfyUI
Enable AITemplate	Включить AITemplate
Preferred DType	Предпочтительный тип данных (DType)
Self-Attention Guidance Scale	Сила Self-Attention Guidance (SAG)
Self-Attention Guidance Sigma Blur	Сигма размытия SAG
Perturbed-Attention Guidance Scale	Сила Perturbed-Attention Guidance (PAG)
Rescale CFG Multiplier	Множитель Rescale CFG
Renorm CFG	Renorm CFG
Use CFG Zero Star	Использовать CFG-Zero*
Use TCFG	Использовать TCFG
Normalized Attention Guidance Scale	Сила Normalized Attention Guidance (NAG)
Normalized Attention Guidance Alpha	Альфа NAG (смешивание)
Normalized Attention Guidance Tau	Tau NAG
Pixel Decoder Model	Модель пиксельного декодера
GLIGEN Model	Модель GLIGEN
Shifted Latent Average Init	Средний латент вместо нулевого
YOLO Model Internal	[Служебное] Модель YOLO
EasyCache Mode	Режим EasyCache
EasyCache Threshold	Порог EasyCache
EasyCache Start	Начало EasyCache
EasyCache End	Конец EasyCache
TeaCache Mode	Режим TeaCache
TeaCache Threshold	Порог TeaCache
TeaCache Start	Начало TeaCache
Nunchaku Cache Threshold	Порог кэша Nunchaku
Model Attention Backend	Реализация attention модели
Use Sparse Attention	Разреженное внимание (Sparse Attention)
Set CLIP Device	Устройство для текстовых энкодеров
SeedVR Only	Только SeedVR
SeedVR Model	Модель SeedVR
SeedVR Pre-Downscale	Предварительное уменьшение для SeedVR
SeedVR Upscale	Увеличение перед SeedVR
SeedVR Upscale Method	Метод увеличения перед SeedVR
SeedVR Color Correction Behavior	Коррекция цвета SeedVR
SeedVR Split Latent	Разбивка латента SeedVR
SeedVR Temporal Video Overlap	Перекрытие фрагментов видео SeedVR
SAM2 Positive Points	[Служебное] Положительные точки SAM2
SAM2 Negative Points	[Служебное] Отрицательные точки SAM2
SAM2 BBox	[Служебное] Рамка SAM2
[AutoWebUI] Sampler	[AutoWebUI] Сэмплер
[Grid Gen] Prompt Replace	[Grid Gen] Замена в промпте
[Grid Gen] Prompt Add	[Grid Gen] Добавление к промпту
[Grid Gen] Presets	[Grid Gen] Пресеты
[DT] Mimic Scale	[DT] Mimic Scale
[DT] Threshold Percentile	[DT] Процентиль порога
[DT] CFG Scale Mode	[DT] Режим CFG Scale
[DT] CFG Scale Minimum	[DT] Минимум CFG Scale
[DT] Mimic Scale Mode	[DT] Режим Mimic Scale
[DT] Mimic Scale Minimum	[DT] Минимум Mimic Scale
[DT] Scheduler Value	[DT] Значение планировщика
[DT] Separate Feature Channels	[DT] Разделять каналы признаков
[DT] Scaling Startpoint	[DT] Точка отсчёта масштабирования
[DT] Variability Measure	[DT] Мера разброса
[DT] Interpolate Phi	[DT] Интерполяция phi
Placeholder Param - Group Starred	[Служебное] Группа «Избранное»
Placeholder Param - Group User One	[Служебное] Пользовательская группа 1
Placeholder Param - Group User Two	[Служебное] Пользовательская группа 2
Placeholder Param - Group User Three	[Служебное] Пользовательская группа 3
Denoising Strength	Сила шумоподавления (Denoising)
Clip Stop At Layer	CLIP Stop At Layer (CLIP Skip)
Text Encoders	Текстовые энкодеры
# ===== Group descriptions (popovers) =====
Using Context Windows lets you generate longer videos with less memory, at the cost of increased generation time and quality side effects. Context Windows split the frames of the video into chunks and generate the chunks separately with some overlap. Only some video models support context windows.	Контекстные окна позволяют генерировать более длинные видео с меньшим расходом памяти, но дольше и с возможными побочными эффектами для качества. Кадры видео делятся на фрагменты, которые генерируются отдельно с небольшим перекрытием. Поддерживается только некоторыми видеомоделями.
Image prompting with ReVision, IP-Adapter, etc. See more docs here.	Промпт по изображению: ReVision, IP-Adapter и т. п. Подробнее — в документации по ссылке.
These are the most fundamental parameters for AI media generation. 'Steps' and 'CFG Scale' are generally set according to model specific guidance, check the Model Support Doc for detailed recommendations for your model.	Самые основные параметры генерации. 'Steps' и 'CFG Scale' обычно выставляют по рекомендациям для конкретной модели — подробности смотрите в документации Model Support.
Support for Text2Video models, this group contains the basic parameters specific to video generation.	Поддержка моделей «текст в видео»: здесь основные параметры, относящиеся именно к генерации видео.
Support for Text2Audio models, this group contains the basic parameters specific to audio generation.	Поддержка моделей «текст в аудио»: здесь основные параметры, относящиеся именно к генерации звука.
Variation Seeds let you reuse a single seed, but slightly vary it according to a second seed and a weight value. This technique results in creating images that are almost the same, but with small variations. Using two static seeds and adjusting the strength can produce a smooth transition between two seeds.	Сид вариации позволяет взять один и тот же сид, но слегка изменить его с помощью второго сида и силы влияния. Так получаются почти одинаковые изображения с небольшими отличиями. Если зафиксировать оба сида и менять силу, можно получить плавный переход между двумя вариантами.
This parameter group controls the size and shape of the final image. You can set an aspect ratio to use a stable resolution automatically, or you can change that to 'Custom' to define your own exact resolution. New users should start by trying aspect ratios of '1:1' (square, general purpose), '16:9' (wide, landscapes), and '9:16' (tall, people).	Эта группа задаёт размер и форму итогового изображения. Можно выбрать соотношение сторон — тогда подходящее разрешение подставится само, — или переключить на 'Custom' и указать точные размеры вручную. Новичкам стоит начать с '1:1' (квадрат, универсально), '16:9' (широкий кадр, пейзажи) и '9:16' (вертикальный кадр, люди).
These are parameters that control details of generative AI sampling behavior. These are the in-between of advanced and not - beginners should leave untouched, but experienced users might often fiddle with these.	Параметры, управляющие деталями сэмплинга. Это нечто среднее между обычными и расширенными настройками: новичкам лучше их не трогать, а опытные пользователи часто их подбирают.
Init-image, to edit an image using diffusion. This process is sometimes called 'img2img' or 'Image To Image'. Modern models preference reference editing (drag an image into the prompt box and prompt a change), but older models require this initialization technique.	Исходное изображение для редактирования через диффузию. Этот процесс ещё называют 'img2img' или 'Image To Image'. Современные модели предпочитают редактирование по референсу (перетащить картинку в поле промпта и описать изменение), а старым моделям нужен именно этот способ.
This group contains everything related to two-stage image generation. Notably this includes post-refinement, step-swap refinement, and upscaled refinement. Upscaling an image and refining with the same model has been referred to as 'hires fix' in other UIs.	Всё, что связано с двухэтапной генерацией: доработка после основной генерации, смена модели на определённом шаге и доработка с увеличением. Увеличение изображения с последующей доработкой той же моделью в других интерфейсах называют 'hires fix'.
This sub-group of the Refine/Upscale group contains core-parameter overrides, such as replacing the base Step count or CFG Scale, unique to the refine/upscale generation stage.	Подгруппа Refine/Upscale: переопределение основных параметров (например, числа шагов или CFG Scale) только для этапа доработки/апскейла.
Generate videos using models that take an image as their primary input, usually that image becomes the first frame. You can either generate the image using a base model, OR you can set an image as Init Image (and set Creativity to 0) to force a premade starting image. See more docs here.	Генерация видео моделями, которые принимают на вход изображение — обычно оно становится первым кадром. Можно сначала сгенерировать картинку основной моделью ИЛИ задать готовое изображение как Init Image (и поставить Creativity = 0), чтобы стартовать именно с него. Подробнее — в документации по ссылке.
Advanced/special Video model features. You can use this group to configure some stable defaults, some specialty behaviors, or obscure model-specific options.	Расширенные и специальные возможности видеомоделей: стабильные значения по умолчанию, особое поведение или редкие опции конкретных моделей.
You almost never need these.	Эти параметры почти никогда не нужны.
This sub-group of the Segmentation group contains core-parameter overrides, such as replacing the base Step count or CFG Scale, unique to the segment generation stage.	Подгруппа сегментации: переопределение основных параметров (например, числа шагов или CFG Scale) только для этапа обработки сегментов.
Alternative guidance methods. These replace CFG or sampling with alternative systems that claim to yield better results. These are often highly contextual (eg work on some models but not others), and can be known to add more trouble than they're worth. These generally cannot stack: pick one to use, not multiple, unless documented otherwise.	Альтернативные методы управления генерацией (guidance). Они заменяют CFG или обычный сэмплинг другими подходами, которые обещают лучший результат. Эффект сильно зависит от модели (на одних работает, на других нет) и нередко приносит больше проблем, чем пользы. Обычно их нельзя совмещать: выбирайте один, если в документации не сказано иное.
Implements 'FreeU: Free Lunch in Diffusion U-Net' This is a minor adjustment to legacy Unet models (eg SDv1, SDXL). It does not apply to newer DiT models, and even for Unet models it's not recommended.	Реализация 'FreeU: Free Lunch in Diffusion U-Net'. Небольшая корректировка для старых UNet-моделей (например, SDv1, SDXL). На новые DiT-модели не действует, и даже для UNet её не рекомендуют.
User-selectable starred parameters, brought to the top of the parameter list for convenient access.	Параметры, которые вы отметили звёздочкой: они поднимаются в начало списка для быстрого доступа.
User-defined custom group.	Пользовательская группа, настраиваемая вами.
# ===== Parameter descriptions =====
Replace text in the prompt (or negative prompt) with some other text.	Заменяет текст в промпте (или негативном промпте) другим текстом.
Add text to the end of the prompt in a stackable way. Only compatible with the base 'prompt' parameter.	Добавляет текст в конец промпта, причём добавления можно складывать. Работает только с основным параметром 'prompt'.
Apply parameter presets to the image. Can use a comma-separated list to apply multiple per-cell, eg 'a, b || a, c || b, c'	Применяет пресеты параметров к изображению. Через запятую можно указать несколько пресетов на ячейку, например 'a, b || a, c || b, c'.
Internal: JSON list of positive point coordinates for SAM2 point masking.	Служебное: JSON-список координат положительных точек для маски SAM2 по точкам.
Internal: JSON list of negative point coordinates for SAM2 point masking.	Служебное: JSON-список координат отрицательных точек для маски SAM2 по точкам.
Internal: JSON bounding box [x1,y1,x2,y2] for SAM2 bbox masking.	Служебное: JSON-рамка [x1,y1,x2,y2] для маски SAM2 по рамке.
Weight to use with IP-Adapter (if enabled).	Вес (сила) IP-Adapter, если он включён.
When to start applying IP-Adapter, as a fraction of steps (if enabled). For example, 0.25 starts applying a quarter (25%) of the way through. Must be less than IP-Adapter End.	С какого момента применять IP-Adapter, в долях от общего числа шагов (если включён). Например, 0.25 — начать после четверти (25%) шагов. Должно быть меньше IP-Adapter End.
When to stop applying IP-Adapter, as a fraction of steps (if enabled). For example, 0.5 stops applying halfway (50%) through. Must be greater than IP-Adapter Start.	Когда прекратить применять IP-Adapter, в долях от общего числа шагов (если включён). Например, 0.5 — остановить на середине (50%). Должно быть больше IP-Adapter Start.
How to shift the weighting of the IP-Adapter. This can produce subtle but useful different effects.	Как распределяется вес IP-Adapter по ходу генерации. Даёт тонкие, но полезные различия в результате.
How to feed prompt images as Reference Latents to the model. None leaves images on the text encoder only (correct for the Krea 2 base model). Index Timestep Zero is for Ostris-style edit LoRAs. Index is for Identity Edit LoRAs.	Как передавать изображения из промпта модели в виде Reference Latents. None — изображения идут только через текстовый энкодер (правильно для базовой модели Krea 2). Index Timestep Zero — для edit-LoRA в стиле Ostris. Index — для LoRA Identity Edit.
How to feed prompt images into the text encoder. Automatic uses the model's default (usually this is large or exact-size-as-input). None skips text-encoder images (reference latents can still apply). Small targets 384px, Large targets 1024px.	Как подавать изображения из промпта в текстовый энкодер. Automatic — по умолчанию для модели (обычно крупный размер или размер исходника). None — не подавать изображения в текстовый энкодер (reference latents при этом могут работать). Small — около 384px, Large — около 1024px.
How strongly to merge in the effects of the style model. At 1, the style model is fully used. At 0, the style model is ignored. For Flux Redux, very low values (eg 0.1) are recommended.	Насколько сильно подмешивать влияние style-модели. 1 — style-модель используется полностью, 0 — игнорируется. Для Flux Redux рекомендуются очень малые значения (например, 0.1).
How strongly to multiply the effects of the style model. At 1, the style model is fully used. At 0, the style model is ignored. For Flux Redux, very low values (eg 0.1) are recommended.	Насколько сильно усиливать влияние style-модели умножением. 1 — style-модель используется полностью, 0 — игнорируется. Для Flux Redux рекомендуются очень малые значения (например, 0.1).
When to start applying the Style Model, as a fraction of steps (if enabled). For example, 0.25 starts applying a quarter (25%) of the way through. This is probably off-scale due to scheduler behavior in ComfyUI internals. Very low values are recommend for practical usage.	С какого момента применять style-модель, в долях от числа шагов (если включена). Например, 0.25 — после четверти (25%) шагов. Из-за особенностей планировщика внутри ComfyUI шкала, вероятно, смещена, поэтому на практике рекомендуются очень малые значения.
What custom workflow to use in ComfyUI (built in the Comfy Workflow Editor tab). Generally, do not use this directly.	Какой пользовательский воркфлоу ComfyUI использовать (создаётся во вкладке Comfy Workflow Editor). Обычно напрямую этот параметр не трогают.
Sampler type (for ComfyUI backends). Generally, 'Euler' is fine, but for SD1 and SDXL 'DPM++ 2M' is popular when paired with the 'Karras' scheduler. 'Ancestral' and 'SDE' samplers only work with non-rectified models (eg SD1/SDXL) and randomly move over time. Some special model variants require specific Samplers or Schedulers. 'CFG++' samplers have a different CFG range than normal (between 0 to 2, depending).	Тип сэмплера (для бэкендов ComfyUI). Обычно подходит 'Euler', но для SD1 и SDXL популярен 'DPM++ 2M' в паре с планировщиком 'Karras'. Сэмплеры 'Ancestral' и 'SDE' работают только с моделями без rectified flow (например, SD1/SDXL) и добавляют случайность на каждом шаге. Некоторым особым вариантам моделей нужны конкретные сэмплеры или планировщики. У сэмплеров 'CFG++' другой диапазон CFG (примерно от 0 до 2).
Scheduler type (for ComfyUI backends). Goes with the Sampler parameter above.	Тип планировщика (для бэкендов ComfyUI). Работает в паре с параметром Sampler выше.
If checked, enables AITemplate for ComfyUI generations (UNet only). Only compatible with some GPUs.	Если включено, генерация через ComfyUI использует AITemplate (только для UNet). Совместимо не со всеми видеокартами.
Preferred data type for models, when a choice is available. (Notably primarily affects Flux.1 models currently). If disabled, will automatically decide. 'fp8_e43fn' is recommended for large models. 'Default' uses global default type, usually fp16 or bf16.	Предпочтительный тип данных модели, если есть выбор (сейчас в основном влияет на модели Flux.1). Если выключено, выбирается автоматически. Для больших моделей рекомендуется 'fp8_e43fn'. 'Default' — общий тип по умолчанию, обычно fp16 или bf16.
Scale for Self-Attention Guidance. ''Self-Attention Guidance (SAG) uses the intermediate self-attention maps of diffusion models to enhance their stability and efficacy. Specifically, SAG adversarially blurs only the regions that diffusion models attend to at each iteration and guides them accordingly.'' Defaults to 0.5. This is only expected to work on older unet-based models (eg SDXL) and not on newer models.	Сила Self-Attention Guidance. SAG использует промежуточные карты self-attention диффузионной модели, чтобы повысить стабильность и качество: на каждом шаге размываются только те области, на которые модель обращает внимание, и генерация направляется с их учётом. По умолчанию 0.5. Ожидаемо работает только на старых UNet-моделях (например, SDXL), но не на новых.
Blur-sigma for Self-Attention Guidance. Defaults to 2.0.	Сигма размытия для Self-Attention Guidance. По умолчанию 2.0.
Scale for Perturbed-Attention Guidance (PAG). ''PAG is designed to progressively enhance the structure of synthesized samples throughout the denoising process by considering the self-attention mechanisms' ability to capture structural information. It involves generating intermediate samples with degraded structure by substituting selected self-attention maps in diffusion U-Net with an identity matrix, and guiding the denoising process away from these degraded samples.'' Defaults to 3. This is only expected to work on older unet-based models (eg SDXL) and not on newer models.	Сила Perturbed-Attention Guidance (PAG). PAG постепенно улучшает структуру изображения в ходе удаления шума, опираясь на то, что self-attention хранит информацию о структуре. Для этого создаются промежуточные варианты с испорченной структурой (часть карт self-attention заменяется единичной матрицей), и генерация уводится от них. По умолчанию 3. Ожидаемо работает только на старых UNet-моделях (например, SDXL), но не на новых.
If enabled, use Comfy's native version of RescaleCFG. This is only expected to work on certain vpred models. This is, generally, pointless. The value specified is the multiplier rate.	Если включено, используется встроенный в Comfy вариант RescaleCFG. Ожидаемо работает только на некоторых vpred-моделях. В целом пользы почти нет. Значение — коэффициент множителя.
If enabled, use 'Renorm CFG', a technique developed for use with Lumina 2. At 0, this does nothing. Lumina 2 reference code sets this to 1. This parameter only works on some models, and will corrupt others.	Если включено, используется 'Renorm CFG' — приём, разработанный для Lumina 2. При 0 ничего не делает. В эталонном коде Lumina 2 стоит 1. Работает только на некоторых моделях, на других портит результат.
If enabled, use 'CFG Zero Star' (CFG-Zero*, defined in this paper). This may slightly improve quality on modern 'Flow' models when using CFG.	Если включено, используется 'CFG Zero Star' (CFG-Zero*, описан в статье по ссылке). Может немного улучшить качество современных Flow-моделей при использовании CFG.
If enabled, use 'TCFG' (Tangential Damping Classifier-Free Guidance, defined in this paper). This may reduce CFG artifacts. Compatible with modern 'Flow' models.	Если включено, используется 'TCFG' (Tangential Damping Classifier-Free Guidance, описан в статье по ссылке). Может уменьшить артефакты от CFG. Совместим с современными Flow-моделями.
Scale for Normalized Attention Guidance, defined in this paper). Designed to when CFG Scale is set to 1 (CFG disabled), and gives back some negative prompting support. 5 is a reasonable starter value for using this. Defaults to 0 (disabled).	Сила Normalized Attention Guidance (NAG, описан в статье по ссылке). Рассчитан на случай, когда CFG Scale = 1 (CFG выключен), и частично возвращает поддержку негативного промпта. Для начала разумно попробовать 5. По умолчанию 0 (выключено).
Alpha value for Normalized Attention Guidance, aka blending scale. In other words, how strongly to mix NAG with the base generation. 1 means fully NAG, 0 means fully base, 0.5 means half-n-half. 0.5 is a safe default.	Альфа для Normalized Attention Guidance — степень смешивания. То есть насколько сильно смешивать NAG с обычной генерацией: 1 — только NAG, 0 — только обычная генерация, 0.5 — поровну. 0.5 — безопасное значение по умолчанию.
Tau value for Normalized Attention Guidance. This is a more internal value which modifies the guidance scaling.	Tau для Normalized Attention Guidance. Более внутренний параметр, влияющий на масштаб guidance.
How to upscale the image, if upscaling is used.	Каким методом увеличивать изображение, если используется увеличение.
Optionally use a PiD (Pixel Diffusion Decoder) model.	Необязательно: использовать модель PiD (Pixel Diffusion Decoder).
If checked, outputs masks from regional prompting for debug reasons.	Если включено, для отладки выводятся маски региональных промптов.
The size of hypertiles to use for the refining stage. HyperTile is a technique to speed up sampling of large images by tiling the image and batching the tiles. This is useful when using SDv1 models as the refiner. SDXL-Base models do not benefit as much.	Размер гипертайлов на этапе доработки. HyperTile ускоряет сэмплинг больших изображений: картинка делится на тайлы, которые обрабатываются пачкой. Полезно, когда доработчиком служит модель SDv1. Для SDXL-Base выигрыш меньше.
How to display previews for generating videos. 'Animate' shows a low-res animated video preview. 'iterate' shows one frame at a time while it goes. 'one' displays just the first frame. 'none' disables previews.	Как показывать превью при генерации видео. 'Animate' — анимированное превью низкого разрешения. 'iterate' — по одному кадру по мере готовности. 'one' — только первый кадр. 'none' — без превью.
How many frames to interpolate between each frame in the video. Higher values are smoother, but make take significant time to save the output, and may have quality artifacts.	Сколько промежуточных кадров дорисовывать между кадрами видео. Чем больше, тем плавнее, но сохранение может занять заметно больше времени, и возможны артефакты.
How to interpolate frames in the video. 'RIFE' or 'FILM' are two different decent interpolation model options.	Каким методом интерполировать кадры видео. 'RIFE' и 'FILM' — две разные неплохие модели интерполяции.
The length of the sections to generate at one time. For example on a 15 second video, you might use 5 second chunks.	Длина фрагментов, генерируемых за один раз. Например, для 15-секундного видео можно взять фрагменты по 5 секунд.
The length of the overlap between context windows, ie how much of the next and previous chunk the current one can see. Should always be less than half the length. Higher values allow better consistency between chunks.	Длина перекрытия между контекстными окнами, то есть какую часть соседних фрагментов видит текущий. Всегда должно быть меньше половины длины. Большее перекрытие даёт лучшую согласованность между фрагментами.
Optionally use a GLIGEN model. GLIGEN is only compatible with SDv1 at time of writing.	Необязательно: использовать модель GLIGEN. На момент написания GLIGEN совместим только с SDv1.
If checked, shifts the empty latent to use a mean-average per-channel latent value (as calculated by Birchlabs). If unchecked, default behavior of zero-init latents are used. This can potentially improve the color range or even general quality on SDv1, SDv2, and SDXL models. Note that the effect is very minor.	Если включено, пустой латент заполняется средним значением по каждому каналу (по расчётам Birchlabs) вместо обычных нулей. Может немного улучшить цветовой диапазон или общее качество на SDv1, SDv2 и SDXL. Эффект очень слабый.
Parameter for internally tracking YOLOv8 models. This is not for real usage, it is just to expose the list to the UI handler.	Служебный параметр для отслеживания моделей YOLOv8. Для обычной работы не предназначен — нужен лишь чтобы передать список в интерфейс.
When to use EasyCache. EasyCache is a trick to accelerate diffusion models, especially video models. That is: generation runs faster, but loses some quality. You can leave this disabled, enabled for all model sampling stages, or only enabled for certain model sampling stages. (This separation is so eg you can accelerate your video generation, without losing quality of an initial image).	Когда использовать EasyCache. EasyCache — приём для ускорения диффузионных моделей, особенно видео. Генерация идёт быстрее, но немного теряет в качестве. Можно выключить, включить для всех этапов сэмплинга или только для отдельных (например, ускорить генерацию видео, не теряя качества исходного изображения).
What threshold to use with EasyCache. Set to 0 to disable. Higher values skip more steps.	Порог для EasyCache. 0 — выключено. Чем выше значение, тем больше шагов пропускается.
When to start applying EasyCache, as a fraction of steps (if enabled). 0 or 0.15 is the recommended default for most models.	С какого момента применять EasyCache, в долях от числа шагов (если включён). Для большинства моделей рекомендуется 0 или 0.15.
When to stop applying EasyCache, as a fraction of steps (if enabled). 1 or 0.95 is the recommended default for most models.	Когда прекратить применять EasyCache, в долях от числа шагов (если включён). Для большинства моделей рекомендуется 1 или 0.95.
When to use TeaCache. TeaCache is a trick to accelerate diffusion models, especially video models. That is: generation runs faster, but loses some quality. See here for more info. You can leave this disabled, enabled for all model sampling stages, or only enabled for certain model sampling stages. (This separation is so eg you can accelerate your video generation, without losing quality of an initial image).	Когда использовать TeaCache. TeaCache — приём для ускорения диффузионных моделей, особенно видео. Генерация идёт быстрее, но немного теряет в качестве. Подробнее — по ссылке. Можно выключить, включить для всех этапов сэмплинга или только для отдельных (например, ускорить генерацию видео, не теряя качества исходного изображения).
What threshold to use with TeaCache. See 'TeaCache Mode' parameter above. 0.4 might work well with Flux image generation, and 0.15 might work well with video generation. 0.25 is a good stable default for most purposes - decent acceleration but little visual change.	Порог для TeaCache. См. параметр 'TeaCache Mode' выше. 0.4 может хорошо подойти для генерации изображений Flux, 0.15 — для видео. 0.25 — стабильное значение для большинства случаев: заметное ускорение при почти незаметных изменениях.
When to start applying TeaCache, as a fraction of steps (if enabled). 0 is the recommended default for most models. Comfy-TeaCache node pack author recommends a slightly higher setting for some models (eg 0.1 for some Wan variants and HiDream Full, never above 0.2).	С какого момента применять TeaCache, в долях от числа шагов (если включён). Для большинства моделей рекомендуется 0. Автор набора нод Comfy-TeaCache советует для некоторых моделей чуть выше (например, 0.1 для некоторых вариантов Wan и HiDream Full, но не выше 0.2).
What threshold to use with Nunchaku block caching. This makes Nunchaku gens faster at the cost of quality. Only applicable to Nunchaku models. Generally 0 to 0.2 is the reasonable range, above that you can start noticing quality drop.	Порог кэширования блоков Nunchaku. Ускоряет генерацию Nunchaku ценой качества. Работает только с моделями Nunchaku. Разумный диапазон — от 0 до 0.2, выше уже может быть заметна потеря качества.
Override which attention implementation the model uses. 'pytorch attention' is the standard default. 'comfy kitchen attention' is a new sage-like attention impl from Comfy directly that has better performance, but may not work on all machines.	Переопределяет, какую реализацию attention использует модель. 'pytorch attention' — стандартный вариант. 'comfy kitchen attention' — новая реализация от самих разработчиков Comfy, похожая на sage attention: быстрее, но работает не на всех компьютерах.
Apply block-sparse attention to speed up generation with large inputs (especially video model such as H3). Sol-Attn (adaptive tau) (TODO: Explain this) a training-free adaptive threshold (good general default). 'Top-K (SLA)' (TODO: Explain this) 'VSA' is Video Sparse Attention, (TODO: Explain this) only for VSA trained models.	Блочно-разреженное внимание (block-sparse attention) для ускорения генерации с большими входными данными (особенно видеомодели вроде H3). Sol-Attn (adaptive tau) — адаптивный порог без дообучения (хороший вариант по умолчанию). 'Top-K (SLA)' — отбор Top-K. 'VSA' — Video Sparse Attention, только для моделей, обученных с VSA.
Override the hardware device that text encoders run on.	Переопределяет устройство, на котором работают текстовые энкодеры.
If true, explicitly only run SeedVR and nothing else.	Если включено, выполняется только SeedVR и больше ничего.
Which SeedVR2 model to restore with.	Какой моделью SeedVR2 восстанавливать изображение.
Optional downscale of the image immediately before upscaling it back. Setting to '1' disables this behavior. Pre-downscaling to degrade the image can help improve quality (reduces oversharpening).	Необязательное уменьшение изображения прямо перед обратным увеличением. '1' — отключено. Предварительное уменьшение ухудшает картинку, но может улучшить итоговое качество (меньше перешарпа).
Optional upscale of the image before SeedVR2 runs over it. Setting to '1' disables the upscale, and just restores at the current size.	Необязательное увеличение изображения перед обработкой SeedVR2. '1' — без увеличения, восстановление в текущем размере.
How to upscale the image before SeedVR2 runs over it, if upscaling is used.	Каким методом увеличивать изображение перед обработкой SeedVR2, если увеличение используется.
How to match the colors of a SeedVR2 restore back to the image it was given. 'None' = Do not attempt color correction, only align the geometry. 'CIELAB' = Transfer the color in CIELAB space, preserving detail. 'Wavelet' = Transfer the low-frequency color, keeping the upscaled high-frequency detail. 'AdaIN' = Match the per-channel mean and standard deviation.	Как подогнать цвета результата SeedVR2 под исходное изображение. 'None' — без коррекции цвета, только выравнивание геометрии. 'CIELAB' — перенос цвета в пространстве CIELAB с сохранением деталей. 'Wavelet' — перенос низкочастотного цвета с сохранением мелких деталей увеличенного изображения. 'AdaIN' — подгонка среднего и стандартного отклонения по каналам.
If enabled, samples a SeedVR2 video restore as chunks of frames instead of all at once, sized to fit in free VRAM. Chunking reduces VRAM consumption. Does nothing to a single image, or to a video that already fits.	Если включено, SeedVR2 обрабатывает видео фрагментами кадров, а не целиком, подбирая размер под свободную видеопамять. Это снижает расход VRAM. На одиночное изображение или видео, которое и так помещается, не влияет.
How many latent frames of overlap to keep between 'SeedVR Split Latent' chunks. Higher overlap hides the chunk seams better but takes longer.	Сколько латентных кадров перекрытия оставлять между фрагментами 'SeedVR Split Latent'. Большее перекрытие лучше скрывает стыки, но работает дольше.
Sampler type (for AutoWebUI)	Тип сэмплера (для AutoWebUI).
[Dynamic Thresholding] Mimic Scale value (target for the CFG Scale recentering).	[Dynamic Thresholding] Значение Mimic Scale (цель, к которой перецентрируется CFG Scale).
[Dynamic Thresholding] thresholding percentile. '1' disables, '0.95' is decent value for enabled.	[Dynamic Thresholding] Процентиль порога. '1' — выключено, '0.95' — хорошее значение для включения.
[Dynamic Thresholding] Mode for the CFG Scale scheduler.	[Dynamic Thresholding] Режим изменения CFG Scale по шагам.
[Dynamic Thresholding] CFG Scale minimum value (for non-constant CFG mode).	[Dynamic Thresholding] Минимальное значение CFG Scale (для режимов, где CFG не постоянный).
[Dynamic Thresholding] Mode for the Mimic Scale scheduler.	[Dynamic Thresholding] Режим изменения Mimic Scale по шагам.
[Dynamic Thresholding] Mimic Scale minimum value (for non-constant mimic mode).	[Dynamic Thresholding] Минимальное значение Mimic Scale (для режимов, где mimic не постоянный).
[Dynamic Thresholding] If either scale scheduler is 'Power', this is the power factor. If using 'repeating', this is the number of repeats per image. Otherwise, it does nothing.	[Dynamic Thresholding] Если какой-либо из режимов изменения — 'Power', это показатель степени. Для 'repeating' — число повторов на изображение. В остальных случаях не используется.
[Dynamic Thresholding] Whether to separate the feature channels. Normally leave this on. I think it should be off for RCFG?	[Dynamic Thresholding] Разделять ли каналы признаков. Обычно оставляют включённым. Для RCFG, похоже, нужно выключать.
[Dynamic Thresholding] Whether to scale relative to the mean value or to zero. Use 'MEAN' normally. If you want RCFG logic, use 'ZERO'.	[Dynamic Thresholding] Масштабировать относительно среднего значения или относительно нуля. Обычно 'MEAN'. Для логики RCFG — 'ZERO'.
[Dynamic Thresholding] Whether to use standard deviation ('STD') or thresholded absolute values ('AD'). Normally use 'AD'. Use 'STD' if wanting RCFG logic.	[Dynamic Thresholding] Использовать стандартное отклонение ('STD') или пороговые абсолютные значения ('AD'). Обычно 'AD'. Для логики RCFG — 'STD'.
[Dynamic Thresholding] 'phi' interpolation factor. Interpolates between original value and DT value, such that 0.0 = use original, and 1.0 = use DT. (This exists because RCFG is bad and so half-removing it un-breaks it - better to just not do RCFG).	[Dynamic Thresholding] Коэффициент интерполяции 'phi' между исходным значением и значением DT: 0.0 — исходное, 1.0 — полностью DT. (Появился потому, что RCFG работает плохо, и частичное его ослабление исправляет результат; лучше просто не использовать RCFG.)
# ===== Core parameter descriptions =====
The input prompt text that describes the image you want to generate. Tell the AI what you want to see. Different models have different preferences for how to prompt them, check the Model Support Doc for detailed recommendations for your model.	Текст промпта, описывающий изображение, которое вы хотите получить. Опишите, что должна показать модель. Разные модели по-разному реагируют на формулировки — рекомендации для вашей модели есть в документации Model Support.
Images to include with the prompt, for models that support direct image reference input. If this parameter is visible, you've done something wrong - this parameter is tracked internally.	Изображения, передаваемые вместе с промптом, для моделей с прямой подачей изображений-референсов. Если этот параметр виден, что-то пошло не так — он отслеживается внутри системы.
Audio files to include with the prompt, for models that support direct audio reference input. If this parameter is visible, you've done something wrong - this parameter is tracked internally.	Аудиофайлы, передаваемые вместе с промптом, для моделей с прямой подачей аудио-референсов. Если этот параметр виден, что-то пошло не так — он отслеживается внутри системы.
Videos to include with the prompt, for models that support direct video reference input. If this parameter is visible, you've done something wrong - this parameter is tracked internally.	Видео, передаваемые вместе с промптом, для моделей с прямой подачей видео-референсов. Если этот параметр виден, что-то пошло не так — он отслеживается внутри системы.
Like the input prompt text, but describe what NOT to generate. Tell the AI things you don't want to see. Some models don't support negative prompts (primarily any time CFG Scale must be set to 1, or steps has to be a low number).	Как обычный промпт, но описывает, чего НЕ должно быть на изображении. Некоторые модели не поддерживают негативный промпт (в основном когда CFG Scale должен быть равен 1 или шагов очень мало).
Zeroes the prompt and negative prompt for ReVision inputs. Applies only to the base, the refiner will still get prompts. If you want zeros on both, just delete your prompt text. If not checked, empty prompts will be zeroed regardless.	Обнуляет промпт и негативный промпт для входов ReVision. Действует только на основную модель, доработчик всё равно получит промпты. Если нужно обнулить оба, просто удалите текст промпта. Если не отмечено, пустые промпты всё равно обнуляются.
Use the 'Reference-Only' technique to guide the generation towards the input image. This currently has side effects that notably prevent Batch from being used properly.	Использует технику 'Reference-Only', чтобы направить генерацию в сторону входного изображения. Сейчас есть побочные эффекты, из-за которых, в частности, некорректно работает Batch Size.
When enabled, input images for the image prompt will be intelligently resized to a scale appropriate to the model. If disabled, images will be either unscaled, or scaled to the current generation parameter size. It is almost always best to leave this on.	Если включено, изображения для промпта по изображению разумно масштабируются под модель. Если выключено, они остаются без изменений или подгоняются под текущий размер генерации. Почти всегда лучше оставить включённым.
How many results to generate at once. Each click of the 'Generate' button will instantly queue this many generation requests with automatic incremental changes to the Seed value. Setting this to a value like 4 is helpful when you've almost got what you want, to let the model produce slight variations quickly for you to pick a final option from. (This is named 'Images' because Swarm used to be exclusively for image generation, this parameter still applies for number of requests of videos or audio files or anything else.)	Сколько результатов генерировать за раз. Каждое нажатие 'Generate' сразу ставит в очередь столько запросов, причём сид у каждого следующего увеличивается на 1. Значение вроде 4 удобно, когда результат почти устраивает: модель быстро сделает несколько небольших вариаций, из которых можно выбрать лучшую. (Параметр называется 'Images', потому что раньше Swarm генерировал только изображения; он так же задаёт число видео, аудио и любых других результатов.)
Generation randomization seed, a simple number input that changes the randomness that starts off every generation run. -1 = random (different seed every time you click Generate). Different seeds produce different results for the same prompt. If your 'Images' parameter is above 1, each request will get +1 to the seed (for example if Seed is 5, and you request 4 images, you will get seeds 5, 6, 7, and 8.)	Сид (зерно) генерации — число, задающее случайность, с которой начинается каждый запуск. -1 = случайный сид (новый при каждом нажатии Generate). Разные сиды дают разные результаты при одном и том же промпте. Если 'Images' больше 1, каждый следующий результат получает сид +1 (например, при Seed = 5 и 4 изображениях будут сиды 5, 6, 7 и 8).
Diffusion works by running a model repeatedly to slowly build and then refine an image. This parameter is how many times to run the model. More steps = better quality, but more time. 20 is a good baseline for speed, 40 is good for maximizing quality. Some models, such as Turbo models, are intended for low step counts like 4 or 8. You can go much higher, but it quickly becomes pointless above 70 or so. Note that steps is a core parameter used for defining diffusion schedules and other advanced internals, and merely running the model over top of an existing image is not the same as increasing the steps. Note that the number of steps actually ran can be influenced by other parameters such as Init Image Creativity when applied.	Диффузия работает так: модель запускается много раз подряд, постепенно формируя и уточняя изображение. Этот параметр задаёт, сколько раз её запустить. Больше шагов — выше качество, но дольше генерация. 20 — хороший баланс скорости, 40 — для максимального качества. Некоторым моделям, например Turbo, нужно мало шагов — 4 или 8. Можно ставить и намного больше, но выше примерно 70 это быстро теряет смысл. Шаги — базовый параметр, от которого строятся расписания диффузии и другая внутренняя логика, поэтому просто повторный прогон модели по готовому изображению — не то же самое, что увеличение шагов. Реальное число выполненных шагов могут менять другие параметры, например Init Image Creativity.
How strongly to scale prompt input - 'Classifier-Free Guidance Scale'. Higher CFG scales tend to produce more contrast, and lower CFG scales produce less contrast.	Насколько сильно модель следует промпту — 'Classifier-Free Guidance Scale'. Более высокий CFG обычно даёт более контрастную и «жёсткую» картинку, более низкий — мягче и свободнее.
How long the generated audio clip should be, in seconds. For some models this is interpreted as a *max* duration, if the lyrics are short the song will be short. For some models, this is a *target* duration and it may try to stretch to fit.	Длительность генерируемого аудио в секундах. Для одних моделей это максимальная длительность: если текст короткий, песня будет короткой. Для других — целевая длительность, и модель может растягивать звук под неё.
The style or genre of the generated audio. This value only applies to models that use a separate style control, which is most but not all of them.	Стиль или жанр генерируемого аудио. Действует только для моделей с отдельным управлением стилем — таких большинство, но не все.
The tempo of the generated music, in Beats Per Minute (BPM). This value only applies to compatible music models, such as ACE-Step.	Темп генерируемой музыки в ударах в минуту (BPM). Действует только для совместимых музыкальных моделей, например ACE-Step.
The time signature of the generated music, in beats per measure. This value is specific to ACE-Step.	Музыкальный размер генерируемой музыки (число долей в такте). Параметр специфичен для ACE-Step.
The language of the generated audio. This value is specific to models that support general vocals in targetable languages, such as ACE-Step.	Язык вокала в генерируемом аудио. Параметр специфичен для моделей, умеющих петь на заданном языке, например ACE-Step.
The musical key scale of the generated audio. This value is specific to models that support targeting specific keys, such as ACE-Step.	Тональность генерируемой музыки. Параметр специфичен для моделей, поддерживающих выбор тональности, например ACE-Step.
What format to save generated audio in. MP3 is small and widely compatible. Wav is uncompressed. FLAC is lossless and compressed. Ogg uses the efficient and open source Opus codec.	В каком формате сохранять аудио. MP3 — компактный и совместим почти везде. Wav — без сжатия. FLAC — сжатие без потерь. Ogg использует эффективный открытый кодек Opus.
Image-variation seed. Combined partially with the original seed to create a similar-but-different image for the same seed. -1 = random.	Сид вариации. Частично смешивается с основным сидом, чтобы при том же сиде получить похожее, но немного другое изображение. -1 = случайный.
How strongly to apply the variation seed. 0 = don't use, 1 = replace the base seed entirely. 0.5 is a good value.	Насколько сильно влияет сид вариации. 0 — не используется, 1 — полностью заменяет основной сид. Хорошее значение — 0.5.
Image aspect ratio - that is, the shape of the image (wide vs square vs tall). Set to 'Custom' to define a manual width/height instead. Some models can stretch better than others, modern models tend to be good at any arbitrary aspect ratio. Be aware model biases may come into play, eg vertical images may produce better people while wide images may produce better landscapes.	Соотношение сторон — форма изображения (широкое, квадратное или вертикальное). Выберите 'Custom', чтобы задать ширину и высоту вручную. Одни модели лучше переносят нестандартные пропорции, другие хуже; современные модели обычно хорошо работают с любым соотношением. Учитывайте особенности моделей: например, вертикальные кадры могут лучше получаться с людьми, а широкие — с пейзажами.
Image width, in pixels. Only applied when 'Aspect Ratio' is set to 'Custom'. The first Stable Diffusion model preferred a value close to 512, later models prefer approximately 1024. Modern models generally support a wide range. Most models prefer the value be a multiple of 64.	Ширина изображения в пикселях. Используется, только если 'Aspect Ratio' = 'Custom'. Первая модель Stable Diffusion предпочитала около 512, более поздние — примерно 1024. Современные модели обычно поддерживают широкий диапазон. Большинство моделей предпочитают значения, кратные 64.
Image height, in pixels. Only applied when 'Aspect Ratio' is set to 'Custom'. The first Stable Diffusion model preferred a value close to 512, later models prefer approximately 1024. Modern models generally support a wide range. Most models prefer the value be a multiple of 64.	Высота изображения в пикселях. Используется, только если 'Aspect Ratio' = 'Custom'. Первая модель Stable Diffusion предпочитала около 512, более поздние — примерно 1024. Современные модели обычно поддерживают широкий диапазон. Большинство моделей предпочитают значения, кратные 64.
Image Side Length, in pixels. If unchecked, the model native size is used. Older models require a strict side length, eg exactly 1024. Newer models usually allow variation within a range (eg 512 to 2048) but almost always want a multiple of 64. When Aspect Ratio is 1:1, this value is the exact length of both sides (eg SideLength=1024 at 1:1 yields 1024x1024). When Aspect Ratio is not 1:1, resolution will be calculated to match the same total pixel area at the different aspect ratio (eg SideLength=1024 is 1megapixel, so 16:9 will be 1344x768). If Aspect Ratio is set to 'Custom', side length is ignored.	Длина стороны изображения в пикселях. Если не отмечено, используется родной размер модели. Старые модели требуют строго определённой стороны, например ровно 1024. Новые обычно допускают диапазон (например, от 512 до 2048), но почти всегда требуют кратности 64. При соотношении 1:1 это точная длина обеих сторон (SideLength=1024 при 1:1 даёт 1024x1024). При другом соотношении разрешение рассчитывается так, чтобы сохранить ту же общую площадь в пикселях (SideLength=1024 — это 1 мегапиксель, поэтому 16:9 даст 1344x768). Если Aspect Ratio = 'Custom', длина стороны игнорируется.
How deeply to compress latents when using Stable Cascade. Default is 32, you can get slightly faster but lower quality results by using 42.	Насколько сильно сжимать латенты при использовании Stable Cascade. По умолчанию 32; при 42 будет немного быстрее, но хуже качество.
Which text encoders to use for Stable Diffusion 3 (SD3) models. Can use CLIP pairs, or T5, or both. Both is the standard way to run SD3, but CLIP only uses fewer system resources.	Какие текстовые энкодеры использовать для моделей Stable Diffusion 3 (SD3): пару CLIP, T5 или оба. Оба — стандартный способ запуска SD3, но только CLIP расходует меньше ресурсов.
What guidance scale to use for Flux-Dev or related models. Does not apply to Flux-Schnell. For Flux-Dev, this is a distilled embedded value the model was trained on, this is based on an alternative guidance methodology, and is not CFG. 3.5 is default, but closer to 2.0 may allow for more stylistic flexibility. For Hunyuan Video, this is distilled from CFG Scale, and prefers values closer to 6.	Какой guidance использовать для Flux-Dev и родственных моделей. На Flux-Schnell не влияет. Для Flux-Dev это встроенное дистиллированное значение, на котором обучалась модель; оно основано на другом методе управления и не является CFG. По умолчанию 3.5, но ближе к 2.0 может дать больше свободы в стиле. Для Hunyuan Video это значение получено дистилляцией из CFG Scale, и лучше подходят значения около 6.
Disables Flux Guidance Scale. Some models prefer this. Usually you don't need this.	Отключает Flux Guidance Scale. Некоторым моделям так лучше. Обычно это не нужно.
Zeroes the negative prompt if it's empty. Does nothing if the negative prompt is not empty. This may yield better quality on SD3.	Обнуляет негативный промпт, если он пустой. Если негативный промпт заполнен, ничего не делает. Может улучшить качество на SD3.
Makes the generated image seamlessly tileable (like a 3D texture would be). Optionally, can be tileable on only the X axis (horizontal) or Y axis (vertical). Only compatible with UNet models (such as SDXL), and not with DiT models (such as Flux).	Делает изображение бесшовно повторяемым (как текстура в 3D). Можно сделать бесшовным только по оси X (горизонтально) или Y (вертикально). Работает только с UNet-моделями (например, SDXL), но не с DiT-моделями (например, Flux).
Init-image, to edit an image using diffusion. This process is sometimes called 'img2img' or 'Image To Image'. This input is the image to initialize generation with. The input will be automatically resized to the selected Resolution settings. This input also supports videos for video models.	Исходное изображение для редактирования через диффузию (img2img, 'Image To Image'). С этого изображения начинается генерация. Оно автоматически подгоняется под выбранное разрешение. Для видеомоделей сюда можно подать и видео.
Higher values make the generation more creative, lower values follow the init image closer. Sometimes referred to as 'Denoising Strength' for 'img2img'. In simple terms: this is the fraction of steps to actually run, vs steps to pretend already ran. (Pretending that some steps already ran means the model will act as though it created the image, and only needs to refine the details. This is how init images function on the inside.) For example, at Steps=20 and Creativity=0.6, the model will skip the first 8 steps and run the next 12. If you find your quality is low at low creativity values, it may be beneficial to make your Steps value higher to compensate for this fractional cut.	Чем выше значение, тем сильнее модель меняет исходное изображение; чем ниже — тем точнее его сохраняет. В img2img это иногда называют 'Denoising Strength'. Проще говоря, это доля шагов, которые реально выполняются (остальные считаются уже пройденными). Если часть шагов считается пройденной, модель ведёт себя так, будто сама создала это изображение и ей осталось лишь уточнить детали — так исходное изображение и работает внутри. Например, при Steps=20 и Creativity=0.6 модель пропустит первые 8 шагов и выполнит следующие 12. Если при низкой креативности качество низкое, стоит увеличить Steps, чтобы компенсировать пропущенную часть.
Merges the init image towards the latent norm. This essentially lets you boost 'init image creativity' past 1.0. Set to 0 to disable. This works well on some older models but may corrupt the image on other models, test with care on your specific model before putting to real use.	Смешивает исходное изображение с нормой латента. По сути позволяет поднять креативность исходника выше 1.0. 0 — выключено. Хорошо работает на некоторых старых моделях, но на других может испортить изображение — сначала осторожно проверьте на своей модели.
Adds non-latent image noise to the Init Image. This is simple Gaussian noise directly on top of the image. This tends to encourage more complex/creative generations from diffusion models. Especially helpful when the init is a flat color reference. At 0, no noise is added. At 1, heavy noise is added. You can overload up to 10 to more fully hide the source image if needed. This works well on some older models but may corrupt the image on other models, test with care on your specific model before putting to real use.	Добавляет на исходное изображение обычный гауссов шум (не в латентном пространстве). Это побуждает диффузионную модель генерировать более сложные и творческие варианты. Особенно полезно, когда исходник — однотонная заливка. 0 — без шума, 1 — сильный шум. При необходимости можно поднять до 10, чтобы почти полностью скрыть исходник. Хорошо работает на некоторых старых моделях, но на других может испортить изображение — сначала осторожно проверьте на своей модели.
Mask-image, white pixels are changed, black pixels are not changed, gray pixels are half-changed. The Edit Image interface is helpful for drawing masks properly.	Маска: белые пиксели изменяются, чёрные остаются как есть, серые изменяются частично. Для аккуратной отрисовки маски удобен редактор изображений (Edit Image).
If enabled, the image will be shrunk to just the mask, and then grow by this value many pixels. After that, the generation process will run in full, and the image will be composited back into the original image at the end. This allows for refining small details of an image more effectively. This is also known as 'Inpaint Only Masked'. Larger values increase the surrounding context the generation receives, lower values contain it tighter and allow the AI to create more detail. Set to -1 to explicitly disable.	Если включено, изображение обрезается до области маски с отступом в указанное число пикселей. Затем генерация выполняется полностью, а результат в конце вставляется обратно в исходное изображение. Так удобнее дорабатывать мелкие детали. Также известно как 'Inpaint Only Masked'. Большие значения дают модели больше окружающего контекста, меньшие — плотнее ограничивают область и позволяют прорисовать больше деталей. -1 — явно выключено.
If enabled, the mask will be blurred by this blur factor. This makes the transition for the new image smoother. Set to 0 to disable.	Если включено, маска размывается с указанной силой. Переход к новому содержимому становится плавнее. 0 — выключено.
If enabled, the mask will be grown by this size (approx equivalent to length in pixels). This helps improve overlap with generated masks. Set to 0 to disable.	Если включено, маска расширяется на указанную величину (примерно в пикселях). Это улучшает перекрытие с автоматически созданными масками. 0 — выключено.
If enabled and a mask is in use, this will recomposite the masked generated onto the original image for a cleaner result. If disabled, VAE artifacts may build up across repeated inpaint operations. Defaults enabled.	Если включено и используется маска, сгенерированная область заново накладывается на исходное изображение — результат получается чище. Если выключено, при повторных инпейнтах могут накапливаться артефакты VAE. По умолчанию включено.
Uses VAE Encode logic specifically designed for certain inpainting models. Notably this includes the RunwayML Stable-Diffusion-v1 Inpainting model. This covers the masked area with gray.	Использует кодирование VAE, специально рассчитанное на некоторые модели инпейнтинга, в частности RunwayML Stable-Diffusion-v1 Inpainting. Область маски при этом заливается серым.
If enabled, feeds this prompt to an unsampler before resampling with your main prompt. This is powerful for controlled image editing. For example, use unsampler prompt 'a photo of a man wearing a black hat', and give main prompt 'a photo of a man wearing a sombrero', to change what type of hat a person is wearing.	Если включено, этот промпт подаётся в ансэмплер (обратный проход), после чего изображение заново генерируется с основным промптом. Мощный инструмент для управляемого редактирования. Например, промпт ансэмплинга 'a photo of a man wearing a black hat' и основной промпт 'a photo of a man wearing a sombrero' заменят человеку шляпу.
Higher values give the refiner more control, lower values give the base more control. This is similar to 'Init Image Creativity', but for the refiner. This controls how many steps the refiner takes. In simple terms: this is the fraction of total steps to let the refiner run For example, at Steps=20 with ControlPercentage=0.2 and Method=PostApply, the base will run 20 steps, then the refiner will run 20*0.2=just 4 steps. If you find your quality is low at low control percentage values, it may be beneficial to set the advanced Refiner Steps parameter to a very high value let the refine logic run more actual steps. For example, set RefinerSteps=60 so that 60*0.2=12 steps actually ran in the refiner.	Чем выше значение, тем больше влияния у доработчика, чем ниже — тем больше у основной модели. Похоже на 'Init Image Creativity', но для доработчика: определяет, сколько шагов он выполнит. Проще говоря, это доля от общего числа шагов, отдаваемая доработчику. Например, при Steps=20, ControlPercentage=0.2 и Method=PostApply основная модель выполнит 20 шагов, а доработчик — 20*0.2 = всего 4 шага. Если при малой доле качество низкое, можно задать расширенный параметр Refiner Steps очень большим, чтобы доработчик выполнил больше реальных шагов. Например, RefinerSteps=60: 60*0.2 = 12 шагов доработки.
How to apply the refiner. Different methods create different results. 'PostApply' runs the base in full, then runs the refiner with an Init Image. 'StepSwap' swaps the model after x steps during generation. 'StepSwapNoisy' is StepSwap but with first-stage noise only.	Как применять доработчик. Разные методы дают разный результат. 'PostApply' — основная модель отрабатывает полностью, затем доработчик продолжает с её результатом как с исходным изображением. 'StepSwap' — модель меняется после x шагов прямо во время генерации. 'StepSwapNoisy' — то же, что StepSwap, но с шумом только первого этапа.
Optional upscale of the image between the base and refiner stage. Sometimes referred to as 'high-res fix'. Setting to '1' disables the upscale.	Необязательное увеличение изображения между основной генерацией и доработкой. Иногда называют 'high-res fix'. '1' — без увеличения.
If enabled, do generation tiling in the refiner stage. This can fix some visual artifacts from scaling, but also introduce others (eg seams). This may take a while to run. Recommended for SD3 if upscaling.	Если включено, на этапе доработки генерация идёт тайлами. Это может убрать часть артефактов масштабирования, но добавить другие (например, швы). Может работать долго. Рекомендуется для SD3 при увеличении.
The model to use for refinement. This should be a model that's good at small-details, and use a structural model as your base model. 'Use Base' will use your base model rather than switching. SDXL 1.0 released with an official refiner model.	Модель для доработки. Лучше брать модель, хорошо прорисовывающую мелкие детали, а в качестве основной — модель, хорошо строящую композицию. 'Use Base' — использовать основную модель без переключения. У SDXL 1.0 был официальный доработчик.
Optional VAE replacement for the refiner stage.	Необязательно: другой VAE для этапа доработки.
Alternate Steps value for when calculating the refiner stage. This replaces the 'Steps' total count before calculating the Refiner Control Percentage. For example, with Control=0.2, set RefinerSteps=60 so that 60*0.2=12 steps actually ran in the refiner.	Другое значение Steps для расчёта этапа доработки. Заменяет общее число 'Steps' перед расчётом Refiner Control Percentage. Например, при Control=0.2 поставьте RefinerSteps=60, чтобы доработчик выполнил 60*0.2 = 12 шагов.
For the refiner model independently of the base model, how strongly to scale prompt input. Higher CFG scales tend to produce more contrast, and lower CFG scales produce less contrast.	Насколько сильно доработчик следует промпту, независимо от основной модели. Более высокий CFG обычно даёт более контрастную картинку, более низкий — мягче.
(For API usage) If enabled, requests preview output from ControlNet and no image generation at all.	(Для работы через API) Если включено, запрашивается только превью ControlNet, без генерации изображения.
# ===== Video / model / internal parameter descriptions =====
The model to use for video generation. Select an image-to-video conversion model, note that text-to-video models do not work.	Модель для генерации видео. Выберите модель «изображение в видео»: модели «текст в видео» здесь не работают.
If using a video model pair (eg Wan 2.2) for Image-To-Video, this is the second model to use.	Если для «изображение в видео» используется пара видеомоделей (например, Wan 2.2), здесь выбирается вторая модель.
If using a video model pair (eg Wan 2.2), For Image-To-Video, this is the percentage of steps given to the Swap model. For example, at Steps=20 Swap=0.75, the base will run 5 steps then the swap model will run 15. Wan 2.2 generally uses 50% or higher.	Если для «изображение в видео» используется пара видеомоделей (например, Wan 2.2), это доля шагов, отдаваемая второй модели. Например, при Steps=20 и Swap=0.75 первая модель выполнит 5 шагов, вторая — 15. Для Wan 2.2 обычно ставят 50% или больше.
How many steps to use for the video model. Higher step counts yield better quality, but much longer generation time. 20 is sufficient as a basis, but some video models need higher steps to achieve coherence. Some models are 'Turbo', running at 4 or 8 steps. Check the Video Model Support Doc for detailed recommendations for your model.	Сколько шагов использовать для видеомодели. Больше шагов — выше качество, но заметно дольше генерация. 20 — достаточная отправная точка, но некоторым видеомоделям нужно больше шагов для связности. Turbo-модели работают за 4 или 8 шагов. Рекомендации для вашей модели — в документации Video Model Support.
The CFG Scale to use for video generation. When unchecked, this will automatically be set to an ideal for the model. Check the Video Model Support Doc for detailed recommendations for your model.	CFG Scale для генерации видео. Если не отмечено, автоматически подставляется оптимальное для модели значение. Рекомендации для вашей модели — в документации Video Model Support.
What resolution/aspect the video should use. 'Image Aspect, Model Res' uses the aspect-ratio of the image (the Resolution parameters), but the pixel-count size of the model standard resolution. 'Model Preferred' means use the model's exact resolution (eg 1024x576). 'Image' means your input image resolution (ie the standard Resolution parameters control this, usually).	Какое разрешение и соотношение сторон использовать для видео. 'Image Aspect, Model Res' — пропорции изображения (из параметров Resolution), но общее число пикселей как у стандартного разрешения модели. 'Model Preferred' — точное разрешение модели (например, 1024x576). 'Image' — разрешение входного изображения (обычно им управляют обычные параметры Resolution).
Optional advanced method to start the video diffusion late. This is equivalent to Init Image Creativity. Set below 1 to skip some fraction of steps. This only makes sense if the base input is a video. 'Video Frame's param must have same frame length as the input video. If set to 1, video2video logic is not applied, and the input is treated as a single image.	Необязательный расширенный способ начать диффузию видео позже. Аналог Init Image Creativity. Значение меньше 1 пропускает часть шагов. Имеет смысл, только если на входе видео. Число кадров видео должно совпадать с входным видео. При 1 логика «видео в видео» не применяется, и вход считается одиночным изображением.
An image to use as the 'end frame' of a video. Only some models support end frames (eg Wan FLF2V, LTX-V), others don't.	Изображение для последнего кадра видео. Поддерживается только некоторыми моделями (например, Wan FLF2V, LTX-V).
The FPS (frames per second) to use for video generation. This configures the target FPS the video will try to generate for, or will output as. Most models are locked to a specific framerate, so altering this is a bad idea. SVD prefers 6, LTXV prefers 24.	Частота кадров (FPS) для генерации видео: целевая частота, под которую генерируется видео или с которой оно сохраняется. Большинство моделей привязаны к своей частоте, поэтому менять её обычно не стоит. SVD предпочитает 6, LTXV — 24.
Whether to boomerang (aka pingpong) the video. If true, the video will play and then play again in reverse to enable smooth looping.	Делать ли видео «бумерангом» (пинг-понг). Если включено, видео проигрывается, а затем ещё раз в обратную сторону — получается плавный цикл.
What format to save videos in. Webp video is simple and efficient, but has compatibility issues. Gif is simple and compatible, while gif-hd is higher quality via ffmpeg. h264-mp4 is a standard video file that works anywhere, but doesn't get treated like an image file. h265-mp4 is a smaller file size but may not work for all devices. prores is a specialty format.	В каком формате сохранять видео. Webp-видео — простое и компактное, но не везде поддерживается. Gif — простой и совместимый, а gif-hd — качественнее, через ffmpeg. h264-mp4 — стандартный видеофайл, открывается везде, но не обрабатывается как изображение. h265-mp4 — меньший размер, но поддерживается не всеми устройствами. prores — специальный формат.
If generating a video with a model that supports audio input, this is the audio input.	Если видео генерируется моделью с поддержкой аудио на входе, здесь задаётся это аудио.
The minimum CFG to use for video generation. Videos start with max CFG on first frame, and then reduce to this CFG. Set to -1 to disable. Only used for SVD.	Минимальный CFG для генерации видео. Видео начинается с максимального CFG на первом кадре и постепенно снижает его до этого значения. -1 — выключено. Используется только для SVD.
Which trained 'motion bucket' to use for the video model. Higher values induce more motion. Most values should stay in the 100-200 range. 127 is a good baseline, as it is the most common value in SVD's training set. Only used for SVD.	Какой 'motion bucket' использовать для видеомодели. Чем выше значение, тем больше движения. Обычно держат в диапазоне 100–200. 127 — хорошая отправная точка, это самое частое значение в обучающей выборке SVD. Используется только для SVD.
How much noise to add to the init image for Image2Video. Higher values yield more motion. For SVD, default is 0. For LTX, default is 0.15. Other models do not use this.	Сколько шума добавлять к исходному изображению для «изображение в видео». Чем больше, тем больше движения. Для SVD по умолчанию 0, для LTX — 0.15. Другие модели это не используют.
Trim this many frames from the start of a video output. This will shorten a video, and is just a fix for video models that corrupt start frames (such as early Wan versions).	Сколько кадров обрезать в начале видео. Видео станет короче; это исправление для видеомоделей, которые портят первые кадры (например, ранние версии Wan).
Trim this many frames from the end of a video output. This will shorten a video, and is just a fix for video models that corrupt end frames (such as early Wan versions).	Сколько кадров обрезать в конце видео. Видео станет короче; это исправление для видеомоделей, которые портят последние кадры (например, ранние версии Wan).
How many frames at the end of the video should be repeated into the start of next video. This is a balancing act, more frames gets better motion clarity, but also wastes more performance on redundant calculations. Make sure this is a valid frame count for your video model, eg a multiple of 4 plus 1 for Wan (5, 9, 13, 17, ...). Should be no more than 1/3rd the frame count of your shortest extend window. For models not trained on extend behavior, '1' may be optimal.	Сколько последних кадров видео повторять в начале следующего фрагмента при продлении. Компромисс: больше кадров — чётче движение, но больше лишних вычислений. Число должно подходить вашей видеомодели, например для Wan — кратное 4 плюс 1 (5, 9, 13, 17, ...). Не больше трети кадров самого короткого окна продления. Для моделей, не обученных продлению, оптимальным может быть '1'.
The model to use for video extending. Select an image-to-video model, note that text-to-video models do not work.	Модель для продления видео. Выберите модель «изображение в видео»: модели «текст в видео» здесь не работают.
What format to save extended videos in. Webp video is simple and efficient, but has compatibility issues. Gif is simple and compatible, while gif-hd is higher quality via ffmpeg. h264-mp4 is a standard video file that works anywhere, but doesn't get treated like an image file. h265-mp4 is a smaller file size but may not work for all devices. prores is a specialty format.	В каком формате сохранять продлённые видео. Webp-видео — простое и компактное, но не везде поддерживается. Gif — простой и совместимый, а gif-hd — качественнее, через ffmpeg. h264-mp4 — стандартный видеофайл, открывается везде, но не обрабатывается как изображение. h265-mp4 — меньший размер, но поддерживается не всеми устройствами. prores — специальный формат.
What main checkpoint model should be used.	Какую основную модель (чекпоинт) использовать.
The VAE (Variational Auto-Encoder) controls the translation between images and latent space. If your images look faded out, or glitched, you may have the wrong VAE. All models have a VAE baked in by default, this option lets you swap to a different one if you want to.	VAE (вариационный автоэнкодер) переводит изображение между обычным видом и латентным пространством. Если картинки выглядят блёклыми или с артефактами, возможно, выбран неподходящий VAE. У всех моделей есть встроенный VAE, а эта опция позволяет заменить его другим.
Whether to automatically select the VAE based on the main model and your user settings. Only applied if a VAE is not specified.	Автоматически ли выбирать VAE по основной модели и вашим пользовательским настройкам. Применяется, только если VAE не указан явно.
LoRAs (Low-Rank-Adaptation Models) are a way to customize the content of a model without totally replacing it. You can enable one or several LoRAs over top of one model.	LoRA (Low-Rank Adaptation) — способ дополнить модель новым содержимым, не заменяя её целиком. Поверх одной модели можно включить одну или несколько LoRA.
Weight values for the LoRA model list. Comma separated list of weight numbers. Must match the length of the LoRAs input.	Веса (сила) для списка LoRA. Числа через запятую. Количество должно совпадать с числом LoRA.
Distinct weight values for the text encoders of LoRA model list. Comma separated list of weight numbers. Must match the length of the LoRAs input.	Отдельные веса LoRA для текстовых энкодеров. Числа через запятую. Количество должно совпадать с числом LoRA.
Optional internal parameter used to confine LoRAs to certain sections of generation (eg a 'segment' block). Comma separated list of section IDs (0 to mean global). Must match the length of the LoRAs input.	Необязательный служебный параметр, ограничивающий действие LoRA определёнными этапами генерации (например, блоком 'segment'). ID этапов через запятую (0 — везде). Количество должно совпадать с числом LoRA.
Which CLIP-L model to use as a text encoder, for SD3/Flux style 'diffusion_models' folder models.	Какую модель CLIP-L использовать как текстовый энкодер для моделей в стиле SD3/Flux из папки 'diffusion_models'.
Which CLIP-G model to use as a text encoder, for SD3 style 'diffusion_models' folder models.	Какую модель CLIP-G использовать как текстовый энкодер для моделей в стиле SD3 из папки 'diffusion_models'.
Which CLIP-Vision model to use as an image encoder, for certain image-input tasks.	Какую модель CLIP-Vision использовать как энкодер изображений для некоторых задач с картинкой на входе.
Which T5-XXL model to use as a text encoder, for SD3/Flux style 'diffusion_models' folder models. Also used for Wan's umt5, and Hunyuan Image's ByT5 small glyph XL.	Какую модель T5-XXL использовать как текстовый энкодер для моделей в стиле SD3/Flux из папки 'diffusion_models'. Также используется для umt5 у Wan и ByT5 small glyph XL у Hunyuan Image.
Which LLaVA model to use as a text encoder, for Hunyuan Video 'diffusion_models' folder models.	Какую модель LLaVA использовать как текстовый энкодер для Hunyuan Video из папки 'diffusion_models'.
Which LLaMA model to use as a text encoder, for HiDream-style 'diffusion_models' folder models.	Какую модель LLaMA использовать как текстовый энкодер для моделей в стиле HiDream из папки 'diffusion_models'.
Which Qwen LLM to use as a text encoder, for OmniGen/QwenImage-style 'diffusion_models' folder models.	Какую LLM Qwen использовать как текстовый энкодер для моделей в стиле OmniGen/QwenImage из папки 'diffusion_models'.
Which Ling LLM to use as a text encoder, for MingImage-style 'diffusion_models' folder models.	Какую LLM Ling использовать как текстовый энкодер для моделей в стиле MingImage из папки 'diffusion_models'.
Which Mistral LLM to use as a text encoder, for Flux.2-style 'diffusion_models' folder models.	Какую LLM Mistral использовать как текстовый энкодер для моделей в стиле Flux.2 из папки 'diffusion_models'.
Which Gemma LLM to use as a text encoder, for models that use Gemma (such as Lumina2, LTX2).	Какую LLM Gemma использовать как текстовый энкодер для моделей на Gemma (например, Lumina2, LTX2).
Which GPT-OSS LLM to use as a text encoder, for Lens-style 'diffusion_models' folder models.	Какую LLM GPT-OSS использовать как текстовый энкодер для моделей в стиле Lens из папки 'diffusion_models'.
Torch.Compile is a way to dynamically accelerate AI models. It wastes a bit of time (around a minute) on the first call compiling a graph of the generation, and then all subsequent generations run faster thanks to the compiled graph. Torch.Compile depends on Triton, which is difficult to install on Windows, easier on Linux.	Torch.Compile — способ динамически ускорить модели. Первый запуск тратит немного времени (около минуты) на компиляцию графа генерации, зато все следующие генерации идут быстрее. Torch.Compile зависит от Triton, который сложно установить на Windows и проще на Linux.
Override the prediction type set in the model. This is almost never a good idea to touch.	Переопределяет тип предсказания, заданный в модели. Почти никогда не стоит это менять.
What main checkpoint model should be used for the negative (Unconditional) portion of generation.	Какую основную модель использовать для негативной (безусловной) части генерации.
Whether the Negative Model should include LoRAs. Defaults to on. This should probably never be turned off.	Применять ли LoRA к негативной модели. По умолчанию включено. Скорее всего, выключать это не стоит никогда.
Batch size - generates more images at once on a single GPU. This increases VRAM usage. May in some cases increase overall speed by a small amount (runs slower to get the images, but slightly faster per-image).	Размер пачки (batch) — генерирует несколько изображений одновременно на одной видеокарте. Увеличивает расход видеопамяти. Иногда немного ускоряет работу в целом (сами изображения появляются позже, но в пересчёте на одно — чуть быстрее).
When enabled, the normal width parameter is used, and this value is multiplied by the width to derive the image height.	Если включено, используется обычный параметр ширины, а высота вычисляется как ширина, умноженная на это значение.
Optional advanced way to manually specify raw resolutions, useful for grids. When enabled, this overrides the default width/height params.	Необязательный расширенный способ задать разрешение напрямую, удобно для сеток. Если включено, заменяет обычные параметры ширины и высоты.
If checked, intermediate images (eg before a refiner or segment stage) will be output separately alongside the final image. If unchecked, only the final image will be output.	Если включено, промежуточные изображения (например, до доработки или сегментации) выводятся отдельно вместе с итоговым. Если выключено — только итоговое.
If checked, tells the server to not save this image. Useful for quick test generations, or 'generate forever' usage.	Если включено, сервер не сохраняет это изображение. Удобно для быстрых пробных генераций или режима 'Generate Forever'.
If checked, tells the server to that intermediate files should not be saved to file. They will still appear in your batch view, just not stored permanently.	Если включено, промежуточные файлы не сохраняются на диск. Они всё равно появятся в области текущих генераций, но не будут храниться постоянно.
If checked, tells the server that previews are not desired. May make generations slightly faster in some cases.	Если включено, сервер не формирует превью. В некоторых случаях это немного ускоряет генерацию.
If checked, tells the server that if this request would cause a backend to load a model, to just skip doing that. The backend will be marked as if the model is loaded, instantly without processing.	Если включено и запрос потребовал бы загрузки модели в бэкенд, загрузка пропускается. Бэкенд помечается так, будто модель загружена, мгновенно и без обработки.
If checked, tells the server to just load a model and not bother with outputs.	Если включено, сервер только загружает модель и ничего не генерирует.
If checked, tells the server that it should not do any internal special handling in this request. A key example is in ComfyUI usage, inputs and outputs stored to comfy dirs will not be removed.	Если включено, сервер не выполняет внутреннюю специальную обработку этого запроса. Например, при работе с ComfyUI входные и выходные файлы в папках Comfy не будут удаляться.
If an error occurs while generating images, continue (as much as possible) with further actions (such as generating more images within a queue).	Если при генерации произошла ошибка, по возможности продолжать дальнейшие действия (например, генерировать следующие изображения в очереди).
If checked, tells the server to forward any raw backend data (eg comfy websocket data) to the caller. This is for advanced usage (eg API calls), not normal users.	Если включено, сервер пересылает вызывающей стороне сырые данные бэкенда (например, данные websocket Comfy). Для продвинутого использования (например, через API), не для обычной работы.
If checked, tells the server to forward Swarm internal helper data. This is for advanced usage (eg API calls), not normal users.	Если включено, сервер пересылает служебные внутренние данные Swarm. Для продвинутого использования (например, через API), не для обычной работы.
What webhooks are enabled for this generation job.	Какие вебхуки включены для этой генерации.
Which SwarmUI backend type should be used for this request.	Какой тип бэкенда SwarmUI использовать для этого запроса.
Manually force a specific exact backend (by ID #) to be used for this generation.	Принудительно использовать для этой генерации конкретный бэкенд (по его ID).
Wildcard selection seed. If enabled, this seed will be used for selecting entries from wildcards. If disabled, the image seed will be used. -1 = random.	Сид выбора вайлдкардов. Если включено, варианты из вайлдкардов выбираются по этому сиду. Если выключено — по сиду изображения. -1 = случайный.
How Wildcard Seed should behave. If 'Random', seed is a random seed. If 'Index', the seed is a 0-based index into the wildcard list. (Eg if you have 5 entries, seed 0 gets the first entry, seed 4 gets the last entry, seed 5 goes back to the first entry again.)	Как работает сид вайлдкардов. 'Random' — сид случайный. 'Index' — сид служит номером варианта в списке, начиная с 0 (например, при 5 вариантах сид 0 берёт первый, сид 4 — последний, сид 5 — снова первый).
If checked, the seed will not be incremented when Images is above 1. Useful for example to test different wildcards for the same seed rapidly.	Если включено, сид не увеличивается, когда Images больше 1. Удобно, например, чтобы быстро проверить разные вайлдкарды на одном сиде.
Optional field to type in any personal text note you want. This will be stored in the image metadata.	Необязательное поле для любой вашей текстовой заметки. Она сохраняется в метаданных изображения.
Optional override for the final image file format.	Необязательно: другой формат файла для итогового изображения.
Specifies the color depth (in bits per channel) to use. Only works for 'PNG' image file format currently. '8-bit' is normal (8 bits per red, 8 for green, 8 for blue, making 24 bits total per pixel). and '16-bit' encodes additional high-precision (HDR-like) data. Note that overprecision data is unlikely to be meaningful, as currently available models haven't been trained for that.	Глубина цвета (бит на канал). Сейчас работает только для формата PNG. '8-bit' — обычная (по 8 бит на красный, зелёный и синий, всего 24 бита на пиксель), '16-bit' — с дополнительными данными высокой точности (похоже на HDR). Такая повышенная точность вряд ли что-то даёт, так как современные модели на неё не обучены.
If checked, enables model-specific enhancements. For example, on SDXL, smarter res-cond will be used. Also, some video models will automatically use tiled VAE when this is enabled, even if you didn't manually enable tiled VAE. If unchecked, will prefer more 'raw' behavior.	Если включено, используются улучшения под конкретную модель. Например, для SDXL применяется более умное кондиционирование по разрешению. Кроме того, некоторые видеомодели при этом автоматически используют тайловый VAE, даже если вы его не включали. Если выключено — поведение ближе к «сырому».
When using regionalized prompts, this factor controls how strongly the global prompt overrides the regional prompts. 0 means ignore global prompt, 1 means ignore regional, 0.5 means half-n-half.	При региональных промптах задаёт, насколько сильно общий промпт перекрывает региональные. 0 — общий промпт игнорируется, 1 — региональные игнорируются, 0.5 — поровну.
When using an 'object' prompt, how much to cleanup the end result by. This is the 'init image creativity' of the final cleanup step. Set to 0 to disable.	При использовании промпта 'object' — насколько сильно очищать итоговый результат. Это аналог 'Init Image Creativity' для финального шага очистки. 0 — выключено.
When using regionalized prompts with distinct 'object' values, this overrides the model used to inpaint those objects.	При региональных промптах с отдельными значениями 'object' — заменяет модель, которой эти объекты дорисовываются (инпейнт).
If checked, when masks are recomposited (eg from a ''), it will be recomposited with the exact raw mask. If false, it will boolean threshold the mask first. The boolean threshold is 'more correct' and leads to better content replacement, whereas disabling threshold (by checking this option) may lead to better looking refinements.	Если включено, при повторной сборке по маске используется точная исходная маска. Если выключено, маска сначала приводится к чёрно-белой по порогу. Порог «правильнее» и лучше заменяет содержимое, а без порога (с этой галочкой) доработка может выглядеть лучше.
If checked, any usage of '' syntax in prompts will save the generated mask in output.	Если включено, при использовании синтаксиса сегментов в промпте созданная маска сохраняется в результат.
Amount of blur to apply to the segment mask before using it. This is for '' syntax usage. Defaults to 10.	Насколько размывать маску сегмента перед использованием. Для синтаксиса сегментов. По умолчанию 10.
Number of pixels of grow the segment mask by. This is for '' syntax usage. Defaults to 16.	На сколько пикселей расширять маску сегмента. Для синтаксиса сегментов. По умолчанию 16.
How wide a segment mask should be oversized by. Larger values include more context to get more accurate inpaint, and smaller values get closer to get better details.	Насколько расширять область маски сегмента. Большие значения дают больше контекста для точного инпейнта, меньшие — ближе к объекту и лучше для деталей.
Maximum mask match value of a segment before clamping. Lower values force more of the mask to be counted as maximum masking. Too-low values may include unwanted areas of the image. Higher values may soften the mask.	Максимальное значение совпадения маски сегмента до ограничения. Меньшие значения делают большую часть маски полностью активной. Слишком малые могут захватить лишние области изображения. Большие значения могут сделать маску мягче.
How to sort segments when using '' syntax with indices. For example: with largest-smallest, will select the second largest face segment.	Как сортировать сегменты при использовании синтаксиса сегментов с индексами. Например, при порядке «от большего к меньшему» второй индекс выберет второе по величине лицо.
When to apply the segment processing. 'Refiner' (default) applies segment processing after the refiner step. 'Base' applies segment processing after the base sampler but before the refiner, allowing the refiner to then blend and refine the segmented areas.	Когда выполнять обработку сегментов. 'Refiner' (по умолчанию) — после этапа доработки. 'Base' — после основного сэмплера, но до доработки, чтобы доработчик затем смешал и улучшил обработанные области.
Optional specific target resolution for segment. This controls both aspect ratio, and size. This is just a target, the system may fail to exactly hit it. If the mask is on the edge of an image, the aspect may be squished. If unspecified, the aspect ratio of the detection will be used, and the resolution of the model.	Необязательное целевое разрешение для сегмента. Задаёт и пропорции, и размер. Это лишь цель, точно попасть в неё может не получиться. Если маска у края изображения, пропорции могут сжаться. Если не указано, берутся пропорции найденной области и разрешение модели.
Optionally specify a distinct model to use for 'segment' values.	Необязательно: отдельная модель для обработки сегментов.
Alternate Steps value for when calculating the segment stage. This replaces the 'Steps' total count before calculating the Segment Creativity.	Другое значение Steps для расчёта этапа сегментации. Заменяет общее число 'Steps' перед расчётом креативности сегмента.
For the segment model independently of the base model, how strongly to scale prompt input. Higher CFG scales tend to produce more contrast, and lower CFG scales produce less contrast.	Насколько сильно модель сегмента следует промпту, независимо от основной модели. Более высокий CFG обычно даёт более контрастную картинку, более низкий — мягче.
Minimum sigma value for the sampler. Only applies to Karras/Exponential schedulers.	Минимальное значение сигмы для сэмплера. Действует только для планировщиков Karras/Exponential.
Maximum sigma value for the sampler. Only applies to Karras/Exponential schedulers.	Максимальное значение сигмы для сэмплера. Действует только для планировщиков Karras/Exponential.
Sigma shift is used for modern rectified flow models (like SD3) specifically. This shifts the balance of steps between low-frequency steps (structural/compositional steps), and high-frequency steps (detail steps). This value only works within ranges a model was trained for, so for most models you should leave this param disabled to use the default, but fiddling it can sometimes work to adjust results. For SD3, this value is recommended to be in the range of 1.5 to 3, normally 3. For AuraFlow, 1.73 (square root of 3) is recommended. For Flux, Schnell uses 0, 1.15 may be good for Dev. HiDream uses 3, but HiDream Dev also likes 6. For Anima, 3 is recommended.	Сдвиг сигмы используется именно для современных моделей rectified flow (например, SD3). Он меняет баланс между шагами низких частот (структура и композиция) и высоких частот (детали). Значение работает только в диапазонах, на которых обучалась модель, поэтому для большинства моделей лучше оставить параметр выключенным (значение по умолчанию), хотя иногда подбор помогает изменить результат. Для SD3 рекомендуется от 1.5 до 3, обычно 3. Для AuraFlow — 1.73 (корень из 3). Для Flux: Schnell использует 0, для Dev может подойти 1.15. HiDream использует 3, но HiDream Dev хорошо работает и с 6. Для Anima рекомендуется 3.
Rho value for the sampler. Only applies to Karras/Exponential schedulers.	Значение Rho для сэмплера. Действует только для планировщиков Karras/Exponential.
CFG Scale for Cond2-Negative in InstructPix2Pix (Edit) models.	CFG Scale для Cond2-Negative в моделях InstructPix2Pix (редактирование).
What layer of CLIP to stop at, from the end. Also known as 'CLIP Skip'. Default CLIP Skip is -1 for SDv1, some models prefer -2. SDv2, SDXL, and beyond do not need this set ever.	На каком слое CLIP остановиться, считая с конца. Также известно как 'CLIP Skip'. Для SDv1 по умолчанию -1, некоторым моделям лучше -2. Для SDv2, SDXL и новее этот параметр не нужен.
If enabled, decodes images through the VAE using tiles of this size. VAE Tiling reduces VRAM consumption, but takes longer and may impact quality.	Если включено, VAE декодирует изображения тайлами указанного размера. Тайлинг VAE снижает расход видеопамяти, но работает дольше и может повлиять на качество.
If VAE Tile Size is enabled, this controls how much overlap between tiles there should be. Higher overlap improves quality but takes longer.	Если включён VAE Tile Size, задаёт перекрытие между тайлами. Большее перекрытие улучшает качество, но работает дольше.
If VAE Tile Size is enabled, decodes videos through the VAE using video frame tiles of this size. VAE Tiling reduces VRAM consumption, but takes longer and may impact quality.	Если включён VAE Tile Size, VAE декодирует видео блоками кадров указанного размера. Тайлинг VAE снижает расход видеопамяти, но работает дольше и может повлиять на качество.
If VAE Tile Size is enabled, this controls how much overlap between video frames there should be. Higher overlap improves quality but takes longer.	Если включён VAE Tile Size, задаёт перекрытие между блоками кадров видео. Большее перекрытие улучшает качество, но работает дольше.
Experimental: How to correct color when compositing a masked image. 'None' = Do not attempt color correction. 'Uniform' = Compute a fixed offset HSV correction for all pixels. 'Linear' = Compute a linear correction that depends on each pixel's S and V. 'Linear2' = experimental improvement to regular Linear that seems better. This is useful for example when doing inpainting with Flux models, as the Flux VAE does not retain consistent colors - 'Linear2' may help correct for this misbehavior.	Экспериментально: как корректировать цвет при сборке изображения по маске. 'None' — без коррекции. 'Uniform' — одинаковый сдвиг в HSV для всех пикселей. 'Linear' — линейная коррекция, зависящая от S и V каждого пикселя. 'Linear2' — экспериментальное улучшение Linear, которое выглядит лучше. Полезно, например, при инпейнте моделями Flux, так как VAE Flux не сохраняет цвета стабильно — 'Linear2' может это исправить.
If enabled, removes the background from the generated image. This internally uses RemBG.	Если включено, удаляет фон с готового изображения. Внутри используется RemBG.
Multiplies the positive prompt's text conditioning by this value.	Умножает текстовое кондиционирование основного промпта на это значение.
Multiplies the negative prompt's text conditioning by this value.	Умножает текстовое кондиционирование негативного промпта на это значение.
Percentage of steps to cut off before the image is done generation.	Какой процент шагов отбросить до завершения генерации изображения.
How to process the mask, for masked-generation such as Init Image with a Mask Image, or Segment blocks. 'Differential' = 'Differential Diffusion' technique, wherein the mask values are used as offsets for timestep of when to apply the mask or not. 'Simple Latent' = the most basic latent masking technique.	Как обрабатывать маску при генерации с маской, например исходное изображение с маской или блоки сегментов. 'Differential' — техника 'Differential Diffusion': значения маски задают, на каком шаге применять маску. 'Simple Latent' — самый простой способ маскирования в латентном пространстве.
Which models to apply FreeU to, as base, refiner, or both. Irrelevant when not using refiner.	К каким моделям применять FreeU: к основной, к доработчику или к обеим. Не имеет значения, если доработчик не используется.
Which version of FreeU to use. 1 is the version in the original paper, 2 is a variation of it developed by the same original author of FreeU.	Какую версию FreeU использовать. 1 — версия из оригинальной статьи, 2 — её вариант от того же автора FreeU.
Block1 multiplier value for FreeU. Paper recommends 1.1.	Множитель Block1 для FreeU. В статье рекомендуется 1.1.
Block2 multiplier value for FreeU. Paper recommends 1.2.	Множитель Block2 для FreeU. В статье рекомендуется 1.2.
Skip1 multiplier value for FreeU. Paper recommends 0.9.	Множитель Skip1 для FreeU. В статье рекомендуется 0.9.
Skip2 multiplier value for FreeU. Paper recommends 0.2.	Множитель Skip2 для FreeU. В статье рекомендуется 0.2.
Seconds of silent audio to mask off at the start of the generation. Useful for video models (such as MiniMax H3) which generate audio that tends to start with stray noise. By injecting a small amount of masked silence, the model understands to not add other noise at the start. Can also be used with a large duration value to force full silence throughout a video.	Сколько секунд тишины замаскировать в начале генерации. Полезно для видеомоделей (например, MiniMax H3), у которых звук часто начинается с постороннего шума. Небольшая вставка тишины подсказывает модели не добавлять шум в начале. Большое значение можно использовать, чтобы сделать всё видео полностью беззвучным.
Seconds of silent audio to mask off at the end of the generation. Useful for video models (such as MiniMax H3) which generate audio that tends to end with stray noise. By injecting a small amount of masked silence, the model understands to not add other noise at the end.	Сколько секунд тишины замаскировать в конце генерации. Полезно для видеомоделей (например, MiniMax H3), у которых звук часто заканчивается посторонним шумом. Небольшая вставка тишины подсказывает модели не добавлять шум в конце.
Placeholder hidden parameter to make the 'Starred' Group exist.	Скрытый служебный параметр, чтобы существовала группа 'Starred'.
Placeholder hidden parameter to make the 'User Group 1' Group exist.	Скрытый служебный параметр, чтобы существовала группа 'User Group 1'.
Placeholder hidden parameter to make the 'User Group 2' Group exist.	Скрытый служебный параметр, чтобы существовала группа 'User Group 2'.
Placeholder hidden parameter to make the 'User Group 3' Group exist.	Скрытый служебный параметр, чтобы существовала группа 'User Group 3'.
# ===== Presets =====
Create New	Создать новый
Duplicate Preset	Дублировать пресет
Export Preset	Экспортировать пресет
Export All	Экспортировать все
Export Presets	Экспорт пресетов
Import Presets	Импорт пресетов
Edit Preset	Редактировать пресет
Delete Preset	Удалить пресет
Direct Apply	Применить напрямую
Apply all current presets directly to your parameter list.	Применить все текущие пресеты напрямую к списку параметров.
Are you sure want to delete that preset?	Точно удалить этот пресет?
Cannot save a preset as a folder, give it a filename, or remove the trailing slash	Нельзя сохранить пресет как папку: укажите имя файла или уберите слэш в конце
Data input looks invalid.	Введённые данные выглядят некорректно.
Error parsing data:	Ошибка разбора данных:
Must enable at least one parameter.	Нужно включить хотя бы один параметр.
Must set a Preset Name.	Нужно указать имя пресета.
Preset Name	Имя пресета
Preset description text...	Описание пресета...
Parameters in the Preset	Параметры в пресете
Select the checkbox next to inputs you want included in the preset.	Отметьте галочками параметры, которые нужно включить в пресет.
Overwrite existing presets	Перезаписывать существующие пресеты
Upload Preset File (JSON or CSV)	Загрузить файл пресетов (JSON или CSV)
Prompt only CSV	CSV только с промптами
SwarmUI JSON	JSON SwarmUI
Browse History	История изменений
Linked Preset:	Связанный пресет:
By default this will override values entirely. For text inputs, use {value} to include the current UI value instead of overriding.	По умолчанию значения заменяются полностью. Для текстовых полей используйте {value}, чтобы подставить текущее значение из интерфейса, а не заменять его.
Missing Preview Preset	Нет пресета для превью
To generate previews properly, please create a Preset and title it exactly "Preview"	Чтобы превью генерировались правильно, создайте пресет с названием ровно "Preview"
It is recommended that this preset be configured to use a fast-generation method such as LCM or Turbo.	Рекомендуется настроить этот пресет на быстрый способ генерации, например LCM или Turbo.
Your preset named exactly "Preview" will automatically be used when generating previews, and ignored when you click Generate to generate a full image.	Пресет с названием ровно "Preview" автоматически используется при генерации превью и не применяется, когда вы нажимаете Generate для полноценного изображения.
No and don't show again	Нет, и больше не показывать
# ===== Models / LoRAs / wildcards browser =====
Add To Prompt	Добавить в промпт
Add To Negative	Добавить в негатив
Remove All Usages	Убрать все использования
Set as Refiner	Сделать доработчиком
Set as Image To Video	Сделать моделью «изображение в видео»
Edit Metadata	Редактировать метаданные
View Raw Header	Показать исходный заголовок
View Model Type Docs	Документация по типу модели
Rename Model	Переименовать модель
Rename the model:	Новое имя модели:
Rename Now	Переименовать
Delete Model	Удалить модель
Are you sure you want to delete this model?	Точно удалить эту модель?
This cannot be undone. The whole model will be gone until you re-download it.	Это нельзя отменить. Модель будет удалена полностью, пока вы не скачаете её заново.
This will move the model file and any attached files to a different sub-folder, within the same models path.	Файл модели и связанные с ним файлы будут перемещены в другую подпапку внутри той же папки моделей.
Create TensorRT Engine	Создать движок TensorRT
Creating TensorRT engine, please wait...	Создание движка TensorRT, подождите...
Load Hash	Вычислить хеш
Loading hash...	Вычисление хеша...
Hash loaded, searching civitai...	Хеш вычислен, поиск на Civitai...
Loaded.	Загружено.
URL found, loading...	Ссылка найдена, загрузка...
Invalid URL.	Некорректная ссылка.
No CivitAI URL found for this model hash.	Для хеша этой модели не найдена ссылка на CivitAI.
Load from civitai:	Загрузить с Civitai:
Civitai URL (or blank to use hash)	Ссылка Civitai (или пусто, чтобы искать по хешу)
Scan the file data and build a hash, then update its value into the model metadata	Просканировать файл, вычислить хеш и записать его в метаданные модели
(Incompatible with current model!)	(Несовместимо с текущей моделью!)
(Metadata only available for 'safetensors' models.)	(Метаданные доступны только для моделей 'safetensors'.)
(This model is only available on some backends.)	(Эта модель доступна только на некоторых бэкендах.)
Use the system default VAE for the selected model class, or the VAE built-in to the selected model	Использовать системный VAE по умолчанию для класса выбранной модели или VAE, встроенный в выбранную модель
Use the VAE sepcified in your User Settings, the system default VAE for the selected model class, or the VAE built-in to the selected model	Использовать VAE из ваших пользовательских настроек, системный VAE по умолчанию для класса выбранной модели или VAE, встроенный в выбранную модель
Cannot set LoRAs currently. Are you using a custom workflow? LoRAs only work in the default mode.	Сейчас нельзя задать LoRA. Возможно, используется пользовательский воркфлоу? LoRA работают только в стандартном режиме.
You have a LoRA named "	У вас есть LoRA с именем "
Architecture:	Архитектура:
Author:	Автор:
Date:	Дата:
Format:	Формат:
License:	Лицензия:
Merged From:	Слито из:
Trigger Phrase:	Триггер-фраза:
Usage Hint:	Подсказка по использованию:
Tags:	Теги:
Model:	Модель:
Model Name	Имя модели
Model Author	Автор модели
Model Date	Дата модели
Model License	Лицензия модели
Model Merged From	Слито из моделей
Model Tags	Теги модели
Model Trigger Phrase	Триггер-фраза модели
Model Type	Тип модели
Model Usage Hint	Подсказка по использованию модели
Model description text...	Описание модели...
Default LoRA Weight	Вес LoRA по умолчанию
Default LoRA Weight:	Вес LoRA по умолчанию:
Default LoRA Confinement	Ограничение LoRA по умолчанию
Default LoRA Confinement:	Ограничение LoRA по умолчанию:
Prediction Type:	Тип предсказания:
Standard Resolution:	Стандартное разрешение:
Preferred Aspect Ratio:	Предпочтительное соотношение сторон:
Preferred Batch Size:	Предпочтительный размер пачки:
Max Batch Size:	Максимальный размер пачки:
Aspect Ratio Range Limit:	Предел диапазона соотношений сторон:
CLIP Context Length (tokens):	Длина контекста CLIP (в токенах):
Resolution, eg 1024x1024	Разрешение, например 1024x1024
Is Negative Embedding:	Негативный эмбеддинг:
If checked, embedding is for Negative Prompts. Otherwise, for the main prompt.	Если отмечено, эмбеддинг предназначен для негативного промпта. Иначе — для основного.
Create New Wildcard	Создать вайлдкард
Edit Wildcard	Редактировать вайлдкард
Duplicate Wildcard	Дублировать вайлдкард
Delete Wildcard	Удалить вайлдкард
Test Wildcard	Проверить вайлдкард
Wildcard Name	Имя вайлдкарда
Wildcard options (1 per line)	Варианты вайлдкарда (по одному в строке)
Are you sure want to delete that wildcard?	Точно удалить этот вайлдкард?
Wildcards are lists of random prompt segments. One entry per line. Prompt sub-syntax is allowed (eg you can link another wildcard, or use <random:...>, or <preset:...> or anything else you want).	Вайлдкарды — это списки случайных фрагментов промпта, по одному варианту в строке. Можно использовать вложенный синтаксис промптов (например, сослаться на другой вайлдкард, использовать <random:...>, <preset:...> или что угодно ещё).
Prefix a line with # to make it a comment (ie won't be counted as an option). Use \n to add a newline within an entry.	Строка, начинающаяся с #, считается комментарием (не участвует как вариант). \n добавляет перенос строки внутри варианта.
Result:	Результат:
Result here...	Здесь будет результат...
WARNING:	ВНИМАНИЕ:
# ===== Modals: prompt syntax, editor, installs =====
Add Prompt Syntax: Auto-Segment And Refine	Добавить синтаксис: автосегментация и доработка
Add Prompt Syntax: Regional Prompt	Добавить синтаксис: региональный промпт
[Swarm Docs: Prompt Syntax - Automatic Segmentation and Refining]	[Документация Swarm: синтаксис промптов — автосегментация и доработка]
[Swarm Docs: Prompt Syntax - Regional Prompting]	[Документация Swarm: синтаксис промптов — региональные промпты]
This Prompt-Syntax feature lets you add a region to the image that will be automatically detected after generation, and then automatically inpainted with a given prompt.	Эта функция синтаксиса промптов позволяет указать область, которая будет автоматически найдена после генерации и затем автоматически перерисована (инпейнт) по заданному промпту.
A common example use case here is when generating an image of a person, use this feature to automatically refine the face (this is sometimes called 'ADetailer').	Типичный пример: при генерации человека эта функция автоматически дорабатывает лицо (иногда это называют 'ADetailer').
By default this uses CLIPSeg, which automatically masks the region based on a text prompt. You can instead use a YOLOv8 model.	По умолчанию используется CLIPSeg, который автоматически строит маску области по текстовому описанию. Вместо него можно использовать модель YOLOv8.
Optionally, you can also auto-inpaint the region after to refine it further.	При желании область можно затем автоматически перерисовать (инпейнт), чтобы доработать её сильнее.
This Prompt-Syntax feature lets you define simple regions of an image that will receive a different prompt from the rest of the image while generation.	Эта функция синтаксиса промптов позволяет задать простые области изображения, которые во время генерации получат промпт, отличный от остальной части.
Note that you may add a syntax feature of <region:background> to your prompt to also set a prompt for the background only to use.	Можно добавить в промпт <region:background>, чтобы задать отдельный промпт только для фона.
Note that there are also advanced options in the parameters menu, under Display Advanced -> Regional Prompting.	Есть и расширенные настройки в меню параметров: Display Advanced -> Regional Prompting.
Classic Regions	Классические регионы
Region Type:	Тип региона:
Global	Глобально
Base	Основная модель
Learn more about this feature here:	Подробнее об этой функции:
Keyboard Shortcuts	Горячие клавиши
Add Split Mark	Добавить метку разделения
Delete Include or exclude the current section	Удалить — включить или исключить текущую секцию
Exclude Section	Исключить секцию
S Add or remove a split mark (divides sections for section-specific edits)	S — добавить или убрать метку разделения (делит текст на секции для раздельного редактирования)
Space Play or pause	Пробел — воспроизведение или пауза
← / → Move backward or forward one frame	← / → — на кадр назад или вперёд
Start: 0:00.00	Начало: 0:00.00
End: 0:00.00	Конец: 0:00.00
Position: 0:00.00	Позиция: 0:00.00
Duration: 0:00.00	Длительность: 0:00.00
Volume	Громкость
Save Video	Сохранить видео
Save Split Audio	Сохранить разделённое аудио
Reset Cropping	Сбросить обрезку
Load	Загрузить
Create	Создать
Debug Images	Отладочные изображения
Use Experimental Editor?	Использовать экспериментальный редактор?
Tool to quickly and easily perform basic video/audio edits, such as trimming, cropping, scaling, audio volume editing, cutting, ...	Инструмент для быстрой и простой базовой обработки видео и аудио: обрезка по времени, кадрирование, масштабирование, громкость, вырезание и т. д.
Paste Image as Layer	Вставить изображение как слой
Your browser has not allowed Swarm to directly access your clipboard. Instead, paste an image from your clipboard into the box below with CTRL+V to add it as a new layer.	Браузер не разрешил Swarm напрямую читать буфер обмена. Вставьте изображение из буфера в поле ниже через CTRL+V, чтобы добавить его новым слоем.
Full image auto-segmentation is made available via Segment-Anything-2 created by Meta AI (Apache 2 License), and ComfyUI nodepack for it created by kijai (Apache 2 License).	Автосегментация всего изображения доступна благодаря Segment-Anything-2 от Meta AI (лицензия Apache 2) и набору нод ComfyUI для него от kijai (лицензия Apache 2).
Install SAM2	Установить SAM2
When used, it will generate an autosegmentation of the current image and provide the result as a layer in the image editor.	При использовании автоматически сегментирует текущее изображение и добавляет результат как слой в редактор изображений.
You can then use the paintbucket tool to fill mask with sections you want, then delete or hide the segment layer.	Затем инструментом «заливка» можно закрасить в маске нужные участки, а слой сегментов удалить или скрыть.
Install TensorRT	Установить TensorRT
TensorRT is an NVIDIA-specific optimization library. This will create a ".engine" TensorRT model based on your model.	TensorRT — библиотека оптимизации от NVIDIA. Она создаст модель TensorRT в формате ".engine" на основе вашей модели.
This will take several minutes to create, and will only work with a limited subset of inputs.	Создание займёт несколько минут, и работать будет только с ограниченным набором входных параметров.
(For example, LoRA will not work, and resolution is constrained to the range you select).	(Например, LoRA работать не будут, а разрешение ограничено выбранным диапазоном).
Therefore this should only be used for models you want to use frequently, especially for example models exposed as an external API.	Поэтому это стоит делать только для моделей, которыми вы пользуетесь часто, особенно если модель доступна как внешний API.
Start Anyway	Всё равно запустить
Test Again	Проверить снова
Install GGUF Support	Установить поддержку GGUF
Install BnB NF4 Support	Установить поддержку BnB NF4
Install Nunchaku Support	Установить поддержку Nunchaku
Install City96-ExtraModels Support	Установить поддержку City96-ExtraModels
The model you're trying to use appears to be a GGUF format model.	Похоже, модель, которую вы пытаетесь использовать, в формате GGUF.
The model you're trying to use appears to be a Bits-and-Bytes NF4 format model.	Похоже, модель, которую вы пытаетесь использовать, в формате Bits-and-Bytes NF4.
The model you're trying to use appears to be a Nunchaku SVDQuant format model.	Похоже, модель, которую вы пытаетесь использовать, в формате Nunchaku SVDQuant.
The model you're trying to use appears to be a model class that requires the Comfy extension City96-ExtraModels to work.	Похоже, для работы этой модели нужно расширение Comfy City96-ExtraModels.
This requires an extension released by city96 to run. Would you like to install it?	Для работы нужно расширение от city96. Установить его?
This requires an extension released by MIT Han Lab (Apache2 license) to run. Would you like to install it?	Для работы нужно расширение от MIT Han Lab (лицензия Apache2). Установить его?
This requires an extension released by silveroxides, comfyanonymous, and lllyasviel (AGPL license) to run. Would you like to install it?	Для работы нужно расширение от silveroxides, comfyanonymous и lllyasviel (лицензия AGPL). Установить его?
Would you like to install it?	Установить его?
Select From Inputs	Выбрать из входных файлов
JSON Bounding Box Elements	Элементы рамок (JSON Bounding Box)
Unspecified	Не указано
Epsilon	Epsilon
V-Prediction	V-Prediction
VPred ZSNR	VPred ZSNR
Exact	Точно
LCM	LCM
VideoSwap	VideoSwap
Delete Now	Удалить
# ===== Prompt syntax helper fragments (autocomplete) =====
Automatically segment and refine part of an image (eg clean up a face)	Автоматически находит область изображения (например, лицо) и перерисовывает её отдельно, со своим промптом и детализацией — как ADetailer. В промпт вставляется тег <segment:...>.
Supply a different prompt for a sub-region of an image	Задаёт отдельный промпт для части изображения (прямоугольной области). В промпт вставляется тег <region:...>.
Add an image, video, or audio file to use as a prompt input (transient temporary, not saved to file)	Прикрепить изображение, видео или аудио как вход для этой генерации (промпт по изображению). Файл временный и не сохраняется в библиотеку.
Select an image, video, or audio prompt input from the inputs browser (saved to a persistent folder)	Выбрать изображение, видео или аудио из браузера входных файлов (сохранённых в постоянной папке) или загрузить туда новый файл.
CLIP-Seg (Match by prompting)	CLIP-Seg (поиск по текстовому описанию)
(YOLOv8)	(YOLOv8)
Text Match is required when using CLIP-Seg	При использовании CLIP-Seg нужно указать текст для поиска
Text to match against in the image	Текст, по которому ищется область на изображении
# ===== Image editor =====
Close the Image Editor	Закрыть редактор изображений
Delete Layer	Удалить слой
New Image Layer	Новый слой изображения
New Mask Layer	Новый слой маски
No image in clipboard	В буфере обмена нет изображения
No selection to copy!	Нечего копировать: ничего не выделено!
Clear Mask	Очистить маску
Color:	Цвет:
Copy:	Копировать:
Current Layer	Текущий слой
Fill	Заливка
Final Image	Итоговое изображение
Make Bounding Box	Создать рамку
Make Region	Создать регион
Opacity:	Непрозрачность:
Open color picker	Открыть выбор цвета
Pick color from canvas	Взять цвет с холста
Radius:	Радиус:
Rectangle	Прямоугольник
Circle	Круг
Shape:	Фигура:
Threshold:	Порог:
Width:	Ширина:
Warming up SAM2 model...	Подготовка модели SAM2...
bottom-left	снизу слева
bottom-right	снизу справа
center-bottom	снизу по центру
center-left	слева по центру
center-right	справа по центру
center-top	сверху по центру
top-left	сверху слева
top-right	сверху справа
Hex:	Hex:
# ===== Server tab =====
!! You have an old version of this extension installed. It has been replaced by a new repo. Please uninstall, restart, then reinstall. See the README for any extension-specific instructions. !!	!! Установлена старая версия этого расширения, у него теперь новый репозиторий. Удалите расширение, перезапустите SwarmUI и установите заново. Особые указания для расширения смотрите в его README. !!
(Alternately, you can manually submit and edit the content first via this link	(Или можно сначала вручную отправить и отредактировать содержимое по этой ссылке
(If your logs do have private information, please restart and replicate whatever you need to show, then pastebin the logs).	(Если в логах есть личная информация, перезапустите сервер, повторите то, что нужно показать, и только потом отправляйте логи).
Add a new role...	Добавить новую роль...
Add a new user...	Добавить нового пользователя...
Add new backend of type:	Добавить бэкенд типа:
Add New User Account	Добавить учётную запись
Add New User Permission Role	Добавить роль с правами
Add Role	Добавить роль
Add User	Добавить пользователя
Aggressive Update	Принудительное обновление
Available Extensions	Доступные расширения
Backends	Бэкенды
Change User Password	Сменить пароль пользователя
Check For Updates	Проверить обновления
Click 'Cancel' if you're not ready to add a user.	Нажмите 'Cancel', если пока не готовы добавлять пользователя.
Confirm new password...	Подтвердите новый пароль...
Confirm New Password:	Подтвердите новый пароль:
Connected Users	Подключённые пользователи
debug	debug (отладка)
edited setting(s)?	изменённых настроек?
Enter new password...	Введите новый пароль...
Extensions	Расширения
Extensions installed or updated. Changes will apply the next time you restart the SwarmUI server.	Расширения установлены или обновлены. Изменения вступят в силу после перезапуска сервера SwarmUI.
Filter users/roles...	Фильтр пользователей/ролей...
For the most part, you should just configure the base set of roles rather than adding new ones..	В большинстве случаев достаточно настроить базовый набор ролей, не добавляя новые.
Force Restart	Принудительный перезапуск
Free Memory	Освободить память
Free System RAM	Освободить оперативную память
Free VRAM	Освободить видеопамять
Git Failed To Load	Git не загрузился
Here	Здесь
If you want to shut down the server, click the button below.	Чтобы выключить сервер, нажмите кнопку ниже.
info	info (информация)
Installed Extensions	Установленные расширения
Local Network	Локальная сеть
Logs	Логи
Manage Server	Управление сервером
New Extensions Installed	Установлены новые расширения
New Password:	Новый пароль:
Once submitted, your server logs will be visible to the public and not easily deletable. Please ensure your logs do not contain private information (eg personal prompts) before autosubmitting.	После отправки логи сервера станут общедоступными, и удалить их будет непросто. Перед автоматической отправкой убедитесь, что в логах нет личной информации (например, личных промптов).
Pastebin	Pastebin
Please configure carefully, the account will be active immediately upon click 'Add' below.	Настраивайте внимательно: учётная запись станет активной сразу после нажатия 'Add' ниже.
Please install SwarmUI as explained in The readme install instructions.	Установите SwarmUI так, как описано в инструкции по установке в Readme.
Readme	Readme
Resource Usage	Использование ресурсов
Restart All Backends	Перезапустить все бэкенды
Restart Now	Перезапустить сейчас
Roles	Роли
Server Configuration	Настройки сервера
Server Info	Информация о сервере
Server Status	Состояние сервера
Show Advanced	Показать расширенные
Show Advanced Backend Types	Показать расширенные типы бэкендов
Show Hidden	Показать скрытые
Show Hidden Extensions	Показать скрытые расширения
Shutdown	Выключить
Shutdown Server	Выключить сервер
Submit Logs To Pastebin	Отправить логи на Pastebin
tab, which allows you to configure and manage backends (the underlying engines that provide the generation core, or remote instances of swarm this instance is connected to)	— настройка и управление бэкендами (движками, которые выполняют генерацию, или удалёнными экземплярами Swarm, к которым подключён этот сервер)
tab, which allows you to configure and manage Swarm's settings (such as models directory, server host port, etc)	— настройка параметров Swarm (папка моделей, порт сервера и т. д.)
tab, which allows you to configure your user settings (eg save path/format, default VAE choice, etc)	— настройка ваших пользовательских параметров (например, путь и формат сохранения, VAE по умолчанию)
tab, which allows you to view the server logs (eg if you get an error, check Logs -> Debug)	— просмотр логов сервера (например, при ошибке загляните в Logs -> Debug)
tab, which provides ways to manage your Swarm extensions or install new ones	— управление установленными расширениями Swarm и установка новых
Tags	Теги
The "Extensions" tab lets you control your installed Swarm extensions, or install new ones.	Вкладка "Extensions" позволяет управлять установленными расширениями Swarm и устанавливать новые.
The "Server" tab provides access to SwarmUI's server internals, including:	Вкладка "Server" открывает доступ к внутренним функциям сервера SwarmUI, в том числе:
This form lets you change another user's password. Be sure to tell them what their new password is, and that they should change their password themself after.	Здесь можно сменить пароль другого пользователя. Обязательно сообщите ему новый пароль и попросите затем сменить его самостоятельно.
This is not to be confused with the User Settings	Не путайте с пользовательскими настройками (User Settings)
This server is also accessible from the open internet at:	Этот сервер также доступен из интернета по адресу:
This server is likely accessible from LAN on one of the following addresses:	Скорее всего, этот сервер доступен в локальной сети по одному из адресов:
This server is only accessible from this computer.	Этот сервер доступен только с этого компьютера.
This should be used when you need to define unique contexts in which certain users get a certain subset of permissions.	Используйте это, когда нужно задать особые условия, при которых определённые пользователи получают определённый набор прав.
This will add a new user account to your SwarmUI server.	Будет добавлена новая учётная запись на ваш сервер SwarmUI.
This will add a new user permission role to your SwarmUI server.	Будет добавлена новая роль с правами на ваш сервер SwarmUI.
This will submit the text of your server logs to a public pastebin service	Текст логов сервера будет отправлен в публичный сервис pastebin
Uninstall	Удалить
Unknown local address, but seems to be open to LAN based on Host setting	Локальный адрес неизвестен, но судя по настройке Host, сервер открыт для локальной сети
Update and Restart Server	Обновить и перезапустить сервер
Users	Пользователи
verbose	verbose (подробно)
View:	Вид:
Which minimum log level would you like to submit?	Какой минимальный уровень логов отправить?
You can free up the VRAM usage, or system memory usage (cache) from backends with the two buttons below.	Двумя кнопками ниже можно освободить видеопамять или оперативную память (кэш), занятую бэкендами.
You seem to have installed SwarmUI improperly. Many features, including auto-updating, will not work.	Похоже, SwarmUI установлен неправильно. Многие функции, включая автообновление, работать не будут.
• The Backends	• Бэкенды (Backends)
• The Extensions	• Расширения (Extensions)
• The Logs	• Логи (Logs)
• The Server Configuration	• Настройки сервера (Server Configuration)
Are you sure you want to restart all backends?	Точно перезапустить все бэкенды?
Last used:	Последнее использование:
Restart	Перезапустить
This backend type is labeled as Advanced users only. This is likely not a backend you want to use. Are you sure you want to continue?	Этот тип бэкенда помечен как «только для опытных пользователей». Скорее всего, он вам не нужен. Продолжить?
View Logs	Показать логи
Failed to submit:	Не удалось отправить:
Submitted as:	Отправлено как:
Apply OAuth Email Change	Применить смену email OAuth
Automatic update checks disabled in Server Configuration	Автоматическая проверка обновлений отключена в настройках сервера
Click to manage user	Нажмите, чтобы управлять пользователем
Delete Role	Удалить роль
Delete User	Удалить пользователя
Failed to install:	Не удалось установить:
Failed to uninstall:	Не удалось удалить:
Failed to update:	Не удалось обновить:
Impersonate User	Войти от имени пользователя
New password must be at least 8 characters long	Новый пароль должен быть не короче 8 символов
New passwords do not match	Новые пароли не совпадают
No update available	Обновлений нет
No updates available	Обновлений нет
OAuth email:	Email OAuth:
Password changed.	Пароль изменён.
Password was set by:	Пароль задан:
Permissions	Права доступа
Please fill in the name field, or cancel	Заполните поле имени или отмените
Please fill in the password field, or cancel	Заполните поле пароля или отмените
Role deleted successfully	Роль удалена
Role not found, something went wrong	Роль не найдена, что-то пошло не так
Role:	Роль:
Submitting...	Отправка...
THIS IS A WORK IN PROGRESS, IT IS NOT COMPLETE YET	ЭТО ЕЩЁ В РАЗРАБОТКЕ И НЕ ЗАВЕРШЕНО
This is an auto-generated role. It may not be deleted, and some automations may apply to it (such as new permissions automatically enabling when first loaded).	Это автоматически созданная роль. Её нельзя удалить, и к ней могут применяться автоматические действия (например, новые права включаются автоматически при первой загрузке).
This is you! You shouldn't admin-edit yourself.	Это вы! Не стоит редактировать себя через администрирование.
User deleted successfully	Пользователь удалён
User:	Пользователь:
Welcome, admin! Select a user on the left to configure them.	Добро пожаловать, администратор! Выберите пользователя слева, чтобы настроить его.
# ===== User tab =====
Clear	Очистить
Any sub-tab group that does not have any sub-tabs inside of it will be hidden automatically.	Группа подвкладок, в которой нет ни одной подвкладки, скрывается автоматически.
API	API
API Keys	Ключи API
Auto	Авто
Change Password	Сменить пароль
Create Swarm Token	Создать токен Swarm
Desktop	Компьютер
Drag the handles to reorder tabs or move them between groups. Dragging updates the destination group's priorities.	Перетаскивайте за ручки, чтобы менять порядок вкладок или переносить их между группами. При перетаскивании обновляются приоритеты в группе назначения.
edited parameter setting(s)?	изменённых настроек параметров?
Enter a reason or label for this token (e.g. "My API bot", "my funny app").	Укажите назначение или метку для этого токена (например, «Мой API-бот», «моё приложение»).
Enter old/current password...	Введите старый/текущий пароль...
Generate Tab Layout	Расположение вкладок генерации
Generate Tab Layout Configuration	Настройка расположения вкладок генерации
Go here to create a key	Создать ключ можно здесь
Info	Информация
Link	Ссылка
Logout	Выйти
Mobile	Телефон
Mobile/Desktop Layout	Раскладка для телефона/компьютера
New Token Created	Создан новый токен
Notice: this is raw internal configuration of parameters. Don't mess with this unless you know what you're doing.	Внимание: это внутренняя конфигурация параметров в сыром виде. Не меняйте её, если не уверены, что делаете.
Old/Current Password:	Старый/текущий пароль:
Parameter Configuration	Конфигурация параметров
Reset to Default	Сбросить по умолчанию
Stop Impersonating	Перестать работать от имени пользователя
Swarm Auth Tokens	Токены авторизации Swarm
These are the active login sessions for your account. Create New Auth Token	Это активные сеансы входа в вашу учётную запись. Создать новый токен авторизации
This form lets you change your user password. If you never had a password before, leave the old password blank.	Здесь можно сменить пароль. Если пароля раньше не было, оставьте поле старого пароля пустым.
To use remote APIs in SwarmUI, you must set the key for it. If you have an API key for any of the below APIs, paste it into the corresponding box and click 'Save'.	Чтобы использовать удалённые API в SwarmUI, нужно указать ключ. Если у вас есть ключ для какого-либо из API ниже, вставьте его в соответствующее поле и нажмите 'Save'.
Token reason...	Назначение токена...
User Account	Учётная запись
User accounts are not enabled. You are the local default user. You can enable multi-user accounts in the Server Configuration	Учётные записи не включены. Вы работаете как локальный пользователь по умолчанию. Многопользовательский режим можно включить в настройках сервера (Server Configuration)
User Info	Информация о пользователе
User Settings	Пользовательские настройки
You are impersonating user:	Вы работаете от имени пользователя:
You are logged in as:	Вы вошли как:
Your new token is shown below. Copy it now, you will not be able to display it again.	Ваш новый токен показан ниже. Скопируйте его сейчас — повторно показать его будет нельзя.
Are you sure you want to reset the layout of the subtabs?\nThis will make all sub-tabs visible, and put them in their default locations.	Точно сбросить расположение подвкладок?\nВсе подвкладки станут видимыми и вернутся на места по умолчанию.
Drag to reorder or move between groups	Перетащите, чтобы изменить порядок или перенести в другую группу
Group	Группа
Priority	Приоритет
Tab	Вкладка
Visible	Видимость
Are you sure you want to logout? This will close all current sessions originating from this browser.	Точно выйти? Будут закрыты все текущие сеансы, открытые из этого браузера.
Are you sure you want to revoke this auth token? Any session using it will be disconnected.	Точно отозвать этот токен авторизации? Все сеансы, которые его используют, будут отключены.
Do Not Save:	Не сохранять:
Group:	Группа:
If using a slider, this is where the slider stops	Если используется ползунок, здесь он заканчивается
IsAdvanced:	Расширенный:
Last Active	Последняя активность
Max:	Макс.:
Min:	Мин.:
New password cannot be the same as the old password	Новый пароль не должен совпадать со старым
No auth tokens found.	Токены авторизации не найдены.
Open by default:	Открыто по умолчанию:
Ordering Priority:	Приоритет порядка:
Origin Address	Адрес источника
Param:	Параметр:
Please enter a key	Введите ключ
Revoke	Отозвать
Step:	Шаг:
User-Agent, Source, or Reason	User-Agent, источник или назначение
View Max	Максимум ползунка
View Type:	Тип отображения:
Visible Normally:	Виден обычно:
You do not have permission to view auth tokens.	У вас нет прав на просмотр токенов авторизации.
Language	Язык
# ===== Utilities tab =====
(For example, 'SDXL/*' will scan only models within a folder named 'SDXL/'. This is case-insensitive.)	(Например, 'SDXL/*' проверит только модели в папке 'SDXL/'. Регистр не учитывается.)
(This will save filespace with minimal side effects, highly recommended)	(Экономит место на диске почти без побочных эффектов, настоятельно рекомендуется)
(You can continue using the UI as normal while this runs)	(Пока это выполняется, интерфейсом можно пользоваться как обычно)
Additional debug info while running can be found in the browser console.	Дополнительная отладочная информация во время работы доступна в консоли браузера.
All (ignore time)	Все (без учёта времени)
All (Replace everything)	Все (заменить всё)
All current Stable Diffusion models use the same CLIP token set, so this applies to them all.	Все современные модели Stable Diffusion используют один и тот же набор токенов CLIP, поэтому это применимо ко всем.
Base Model	Базовая модель
Base model:	Базовая модель:
Be aware that this may temporarily use a large amount of filespace.	Учтите, что на время работы может потребоваться много места на диске.
Be careful!	Будьте осторожны!
Civitai	Civitai
CLIP Tokenization	Токенизация CLIP
CLIP Tokenizer	Токенизатор CLIP
ControlNet	ControlNet
Convert	Конвертировать
Convert ControlNets	Конвертировать ControlNet
Convert Embeddings	Конвертировать эмбеддинги
Convert LoRAs	Конвертировать LoRA
Convert Models	Конвертировать модели
Convert to FP16?	Конвертировать в FP16?
Convert VAEs	Конвертировать VAE
Count	Количество
Date range:	Период:
Diffusion_Models Folder	Папка Diffusion_Models
Embedding	Эмбеддинг
Extract LoRA	Извлечь LoRA
file URLs are supported.	поддерживаются ссылки на файлы.
Filter by filename	Фильтр по имени файла
For anything else, make sure your URL is a direct download URL (not eg an html page with the info about it).	Для остальных источников убедитесь, что ссылка ведёт прямо на скачивание файла (а не, например, на html-страницу с описанием).
HuggingFace	HuggingFace
If you click this button, all Model or Image metadata datastores will be reset, and they will be reloaded from source files.	При нажатии этой кнопки все хранилища метаданных моделей или изображений будут сброшены и заново загружены из исходных файлов.
If you click this button, Swarm will scan Civitai for metadata on models, and update the metadata database with any information found.	При нажатии этой кнопки Swarm поищет на Civitai метаданные моделей и добавит найденную информацию в базу метаданных.
If you have manually edited metadata, you can easily accidentally delete it. There is no undo for unwanted changes, they are applied rapidly in bulk.	Если вы редактировали метаданные вручную, их легко случайно стереть. Отменить нежелательные изменения нельзя — они быстро применяются сразу ко многим файлам.
It will show each text-piece, and its numerical ID.	Будет показан каждый фрагмент текста и его числовой ID.
LoRA	LoRA
LoRA Extractor	Извлечение LoRA
LoRA Name	Имя LoRA
Metadata Utilities	Утилиты метаданных
Model Downloader	Загрузчик моделей
Model filename filter:	Фильтр по имени файла модели:
Model Sub-type:	Подтип модели:
Model URL	Ссылка на модель
Models downloaded this month (31 days)	Модели, скачанные за месяц (31 день)
Models downloaded this week (7 days)	Модели, скачанные за неделю (7 дней)
Models downloaded today (24 hours)	Модели, скачанные за сутки (24 часа)
Note that LoRA Extraction is an imperfect partial process, and will lose some of the data that makes the model unique.	Учтите, что извлечение LoRA — неточный, частичный процесс, и часть данных, делающих модель уникальной, будет потеряна.
Note that only .safetensors or .gguf models may be downloaded.	Скачивать можно только модели .safetensors или .gguf.
Note that this does not remove metadata from the models or images themselves, just from the databases that keep an efficient tracker of them.	Это не удаляет метаданные из самих моделей или изображений — только из баз, которые их учитывают для быстрого доступа.
Only missing data	Только недостающие данные
Only models with an explicit civitai url in the description	Только модели с явной ссылкой на Civitai в описании
Only models without a description	Только модели без описания
Only models without a thumbnail	Только модели без миниатюры
Only models without an author	Только модели без автора
Only the basic text inputs (eg description)	Только основные текстовые поля (например, описание)
Only the thumbnail image	Только миниатюра
Optionally use the model filename filter to only scan models with a specific filename. Use '*' as a wildcard.	При желании используйте фильтр по имени файла, чтобы проверять только модели с определённым именем. '*' — любой набор символов.
Other model:	Другая модель:
Pickle files may contain malicious code. Do not use this tool or otherwise load pickle files unless you trust their source.	Файлы pickle могут содержать вредоносный код. Не используйте этот инструмент и вообще не загружайте pickle-файлы, если не доверяете их источнику.
Pickle To Safetensors	Pickle в Safetensors
Rank is a number indicating how much detail to try to save. Higher numbers result in bigger files, and only slightly more accurate matching. Small values (eg 16) are usually sufficient.	Rank — число, показывающее, сколько деталей пытаться сохранить. Чем оно больше, тем больше файл и лишь немного точнее совпадение. Обычно достаточно небольших значений (например, 16).
Rank:	Rank:
Replace:	Заменить:
Reset Image Metadata	Сбросить метаданные изображений
Reset Model Metadata	Сбросить метаданные моделей
Save as:	Сохранить как:
Scan Civitai For Metadata	Найти метаданные на Civitai
Simply type some text in the box below to see how it gets tokenized.	Просто введите текст в поле ниже, чтобы увидеть, как он разбивается на токены.
The "Utilities" tab provides a variety of general utilities and tools in the subtabs above, and the quicktools below.	На вкладке "Utilities" собраны разные утилиты и инструменты: во вложенных вкладках сверху и в быстрых инструментах снизу.
The closer Base is to Other, the less complex the LoRA's data will be, and the more likely it will work well with other models that were built off the same base.	Чем ближе базовая модель к другой, тем проще будут данные LoRA и тем вероятнее она будет хорошо работать с другими моделями на той же базе.
The pickle files will be moved to a "backups" folder, and the safetensors files left in place where the pickles originally were.	Файлы pickle будут перенесены в папку "backups", а файлы safetensors останутся там, где раньше лежали pickle.
This is a tool to analyze CLIP tokenization for Stable Diffusion models.	Инструмент для анализа токенизации CLIP в моделях Stable Diffusion.
This is a tool to download models for you and save them to Swarm's model folder.	Инструмент, который скачивает модели и сохраняет их в папку моделей Swarm.
This is a tool to extract a LoRA from the difference between two models.	Инструмент для извлечения LoRA из разницы между двумя моделями.
This is a tool to quickly convert legacy Pickle (.pt, .ckpt, .bin) files to modern Safetensors files.	Инструмент для быстрой конвертации устаревших файлов Pickle (.pt, .ckpt, .bin) в современный формат Safetensors.
This is useful for example if you've externally modified your model or image files and want to clean out or update Swarm's metadata tracking.	Полезно, например, если вы меняли файлы моделей или изображений извне и хотите очистить или обновить учёт метаданных в Swarm.
This may take a moment to run.	Это может занять некоторое время.
This may take some time to process.	Обработка может занять некоторое время.
URLs are supported and will automatically download+apply model metadata from the civitai API.	Поддерживаются ссылки: метаданные модели будут автоматически скачаны и применены через API Civitai.
Will take a while, and may seem to freeze up if it has to apply edits. This is normal.	Займёт время и может показаться, что всё зависло, если нужно применить изменения. Это нормально.
You can also choose what metadata gets updated (eg only the image).	Также можно выбрать, какие метаданные обновлять (например, только изображение).
You can filter by date range (eg only recently downloaded model files), and/or by required missing content (eg only scan those without images).	Можно фильтровать по периоду (например, только недавно скачанные модели) и/или по отсутствующим данным (например, только модели без изображений).
You may delete the backups folder after confirming the new safetensors files work as intended.	Папку backups можно удалить, когда убедитесь, что новые файлы safetensors работают как надо.
"Base" should be whatever the common base model is, eg SDXL-1.0-Base.	"Base" — общая базовая модель, например SDXL-1.0-Base.
"Other" should be the unique model with information to extract into the LoRA.	"Other" — модель, из которой нужно извлечь особенности в LoRA.
(Create new...)	(Создать новый...)
API Key	Ключ API
Cancel this download	Отменить эту загрузку
Downloading, please wait...	Скачивание, подождите...
Invalid subtype.	Недопустимый подтип.
Missing required values, cannot extract.	Не заполнены обязательные поля, извлечь нельзя.
Model description	Описание модели
Model title	Название модели
Paid Access	Платный доступ
Preparing...	Подготовка...
Restart the download	Перезапустить загрузку
Running, please wait ... monitor debug console for details...	Выполняется, подождите... подробности в отладочной консоли...
Running, please wait...	Выполняется, подождите...
That output name is already taken, are you sure you want to overwrite it?	Такое имя результата уже занято. Точно перезаписать?
This may take a long time, and may replace data, and cannot be undone. Your browser must stay open while this runs. Are you sure you want to proceed?	Это может занять много времени, может заменить данные, и отменить это нельзя. Пока идёт работа, браузер должен оставаться открытым. Продолжить?
tokens:	токенов:
Trained words	Слова обучения
URL appears to be a CivitAI link, and has been autocorrected to a download link.	Похоже на ссылку CivitAI — она автоматически исправлена на ссылку для скачивания.
URL appears to be a CivitAI link, and has been loaded from Civitai API.	Похоже на ссылку CivitAI — данные загружены через API Civitai.
URL appears to be a CivitAI link, but is missing a version ID. Please double-check the link.	Похоже на ссылку CivitAI, но в ней нет ID версии. Проверьте ссылку.
URL appears to be a CivitAI link, but not a specific model. Please use the path of a specific model.	Похоже на ссылку CivitAI, но не на конкретную модель. Укажите ссылку на конкретную модель.
URL appears to be a CivitAI link, but seems to not be valid. Attempting to check it...	Похоже на ссылку CivitAI, но она выглядит некорректной. Пробуем проверить...
URL appears to be a CivitAI model-version link, but could not resolve model metadata from Civitai API.	Похоже на ссылку на версию модели CivitAI, но получить метаданные модели через API Civitai не удалось.
URL appears to be a huggingface link, and has been autocorrected to a download link.	Похоже на ссылку HuggingFace — она автоматически исправлена на ссылку для скачивания.
URL appears to be a huggingface link, but not a safetensors file. Only safetensors and GGUF can be auto-downloaded.	Похоже на ссылку HuggingFace, но не на файл safetensors. Автоматически можно скачать только safetensors и GGUF.
URL appears to be a huggingface link, but not a specific file. Please use the path of a specific file inside the repo.	Похоже на ссылку HuggingFace, но не на конкретный файл. Укажите путь к конкретному файлу в репозитории.
URL appears to be a huggingface link, but seems to not be valid. Please double-check the link.	Похоже на ссылку HuggingFace, но она выглядит некорректной. Проверьте ссылку.
URL appears to be a valid CivitAI model-version link. Resolving metadata...	Похоже на корректную ссылку на версию модели CivitAI. Получаем метаданные...
URL appears to be a valid HuggingFace download link.	Похоже на корректную ссылку для скачивания с HuggingFace.
URL is unrecognized but looks valid.	Ссылка не распознана, но выглядит корректной.
URL looks to be a pickle file, cannot download. Only safetensors can be auto-downloaded. Pickle files may contain malware.	Похоже, ссылка ведёт на файл pickle — скачать нельзя. Автоматически скачиваются только safetensors. Файлы pickle могут содержать вредоносный код.
Version description	Описание версии
Version title	Название версии
# ===== Welcome messages (fragments shown in the welcome box) =====
(Documentation Here)	(Документация здесь)
Grid Generator	Генератор сеток
Preset	Пресет
Server Config	Настройки сервера
Server Configuration Tab	Вкладка настроек сервера
Something going wrong?	Что-то идёт не так?
Swarm doesn't update itself by default.	По умолчанию Swarm не обновляется сам.
Update and Restart	Обновить и перезапустить
Want to compare how different values of a parameter affect your generations?	Хотите сравнить, как разные значения параметра влияют на результат?
Want to have live-previews of your generation while you edit the details?	Хотите видеть живое превью генерации, пока меняете детали?
Want to try some fancy prompting?	Хотите попробовать продвинутые возможности промптов?
You don't seem to have downloaded any models yet.	Похоже, вы ещё не скачали ни одной модели.
Just type a '<' symbol and watch the suggestions for prompt-syntax tools appear! Give the syntax features a try!	Просто введите символ '<', и появятся подсказки по синтаксису промптов. Попробуйте эти возможности!
Release Notes for version 0.9.8 (Beta)	Список изменений версии 0.9.8 (Beta)
Did you know:	Знаете ли вы:
# ===== Settings: names (User Settings / Server Configuration) =====
StartScript	Скрипт запуска
ExtraArgs	Дополнительные аргументы
DisableInternalArgs	Отключить внутренние аргументы
AutoUpdate	Автообновление
UpdateManagedNodes	Обновлять управляемые ноды
FrontendVersion	Версия фронтенда
EnablePreviews	Включить превью
GPU_ID	Номер видеокарты (GPU ID)
OverQueue	Запас очереди
AutoRestart	Автоперезапуск
Address	Адрес
AllowIdle	Разрешить режим ожидания
AuthorizationHeader	Заголовок Authorization
OtherHeaders	Другие заголовки
ConnectionAttemptTimeoutSeconds	Тайм-аут подключения (сек.)
MaxBackends	Максимум бэкендов
MinBackends	Минимум бэкендов
MinWaitBetweenStart	Мин. пауза между запусками
MinWaitAfterFailure	Мин. пауза после сбоя
MinWaitBetweenStop	Мин. пауза между остановками
MinIdleTime	Мин. время простоя
MinQueuedBeforeExpand	Мин. очередь для нового бэкенда
GPULoadLayers	Слоёв LLM на видеокарте
AlwaysFreeMemory	Всегда освобождать память
AllowForwarding	Разрешить пересылку дальше
AllowWebsocket	Разрешить WebSocket
MaxOutPathDepth	Макс. глубина пути сохранения
ModelWhitelist	Белый список моделей
ModelBlacklist	Чёрный список моделей
PermissionFlags	Флаги прав
MaxT2ISimultaneous	Макс. одновременных генераций
MaxQueued	Макс. в очереди
AllowUnsafeOutpaths	Разрешить небезопасные пути
Paths	Пути
Metadata	Метаданные
Network	Сеть
Maintenance	Обслуживание
DefaultUser	Пользователь по умолчанию
IsInstalled	Установлено
InstallDate	Дата установки
InstallVersion	Версия установки
NvidiaQueryRateLimitMS	Интервал опроса NVIDIA (мс)
LaunchMode	Режим запуска
AddDebugData	Добавлять отладочные данные
ShowExperimentalFeatures	Показывать экспериментальные функции
UserAuthorization	Авторизация пользователей
Performance	Производительность
DisabledExtensions	Отключённые расширения
CheckForUpdates	Проверять обновления
AutoPullDevUpdates	Автоматически ставить dev-обновления
RestartAfterHours	Перезапуск через (часов)
RestartHoursAllowed	Разрешённые часы перезапуска
RestartDayAllowed	Разрешённые дни перезапуска
RestartOnGpuCriticalError	Перезапуск при критической ошибке GPU
GitTimeoutMinutes	Тайм-аут git (мин.)
UserDBBackups	Резервные копии базы пользователей
AuthorizationRequired	Требовать авторизацию
AllowLocalhostBypass	Пропускать вход с localhost
InstanceTitle	Название экземпляра
LoginNotice	Сообщение на странице входа
AllowSimplePasswordLogin	Вход по логину и паролю
AllowRegistration	Разрешить регистрацию
SimplePasswordRegistration	Регистрация по логину и паролю
OAuthRegistration	Регистрация через OAuth
NewUserDefaultRole	Роль новых пользователей
RegisterNotice	Сообщение на странице регистрации
Registration	Регистрация
GoogleOAuth	Google OAuth
OAuthAllowedDomains	Разрешённые домены OAuth
GoogleOAuthClientId	Client ID Google OAuth
GoogleOAuthClientSecret	Client Secret Google OAuth
OAuthReturnURL	Адрес возврата OAuth
OAuth	OAuth
LogLevel	Уровень логирования
SaveLogToFile	Сохранять лог в файл
LogsPath	Путь к логам
RepeatTimestampAfterMinutes	Повторять метку времени через (мин.)
ImageDataValidationChance	Вероятность проверки данных изображения
DoBackendDataCache	Кэшировать данные бэкенда
AllowGpuSpecificOptimizations	Оптимизации под видеокарту
ModelListSanityCap	Предел длины списка моделей
MaxBackendInitAttempts	Макс. попыток запуска бэкенда
MaxTimeoutMinutes	Макс. ожидание (мин.)
ForceRestartOnTimeout	Перезапуск по тайм-ауту
MaxRequestsForcedOrder	Макс. запросов со строгим порядком
UnrestrictedMaxT2iSimultaneous	Не ограничивать одновременные генерации
ClearVRAMAfterMinutes	Очищать видеопамять через (мин.)
ClearSystemRAMAfterMinutes	Очищать ОЗУ через (мин.)
AlwaysRefreshOnLoad	Всегда обновлять при загрузке
ModelLoadOrderPreference	Порядок выбора бэкенда для модели
AllBackendsLoadFast	Все бэкенды запускаются быстро
ExternalURL	Внешний адрес
Port	Порт
PortCanChange	Порт можно менять
BackendStartingPort	Начальный порт бэкендов
BackendPortRandomize	Случайный сдвиг портов бэкендов
AuthBypassIPs	IP без авторизации
RequiredAuthorization	Обязательный заголовок авторизации
EnableSpecialDevForwarding	Специальная пересылка для разработчиков
OutputCacheSeconds	Кэш результатов (сек.)
AccessControlAllowOrigin	Заголовок CORS (Allow-Origin)
MaxXForwardedFor	Макс. записей X-Forwarded-For
MaxNetworkRequestMegabytes	Макс. размер запроса (МБ)
HuggingFaceDownloadParallelism	Параллельных загрузок с HuggingFace
CivitaiDownloadParallelism	Параллельных загрузок с Civitai
ModelRoot	Корневая папка моделей
DownloadToRootID	Номер корня для загрузок
SDModelFolder	Папка моделей
SDLoraFolder	Папка LoRA
SDVAEFolder	Папка VAE
SDEmbeddingFolder	Папка эмбеддингов
SDControlNetsFolder	Папка ControlNet
SDClipFolder	Папка CLIP (текстовых энкодеров)
SDClipVisionFolder	Папка CLIP Vision
DataPath	Папка данных
OutputPath	Папка результатов
WildcardsFolder	Папка вайлдкардов
AppendUserNameToOutputPath	Добавлять имя пользователя к пути
RecycleDeletedImages	Удалённые изображения — в корзину
RecycleDeletedModels	Удалённые модели — в корзину
ClearStrayModelData	Очищать посторонние данные модели
EditMetadataAcrossAllDups	Править метаданные всех копий
DownloaderAlwaysResave	Всегда пересохранять после загрузки
UseSecondaryTriggerPhraseSources	Дополнительные источники триггер-фраз
ModelMetadataPerFolder	Метаданные моделей по папкам
ImageMetadataPerFolder	Метаданные изображений по папкам
XLDefaultAsXL1	Считать неизвестные XL как XL 1.0
EditMetadataWriteJSON	Писать метаданные в JSON
ImageMetadataIncludeModelHash	Хеши моделей в метаданных изображения
ModelMetadataSpacerKilobytes	Запас в заголовке модели (КБ)
DebugAlwaysRecheckClass	Всегда перепроверять класс модели
MaxLenPerPart	Макс. длина части
ModelPathsSkipFolders	Без папок в имени модели
OutPathBuilder	Формирование пути сохранения
ImageQuality	Качество изображения
SaveMetadata	Сохранять метаданные
StealthMetadata	Скрытые метаданные
DPI	DPI
SaveTextFileMetadata	Метаданные в отдельный файл
ReformatTransientImages	Переформатировать временные изображения
FileFormat	Формат файлов
Theme	Тема
TagMoveHotkeyEnabled	Горячая клавиша перемещения тегов
CheckIfSureBeforeDelete	Спрашивать перед удалением
PresetListDetailsFields	Поля в подробном виде пресетов
CopyTriggerPhraseWithTrailingComma	Копировать триггер-фразу с запятой
RemoveInterruptedGens	Убирать прерванные генерации
HideErrorMessages	Скрываемые сообщения об ошибках
DeleteImageBehavior	Поведение при удалении изображения
ImageShiftingCycles	Зацикливать переход между изображениями
WeightStep	Шаг изменения веса
MaxBatchRetain	Макс. хранить в пакете
RefineImageStartSize	Начальный размер для Refine Image
MaxImages	Макс. изображений
MaxImagesScanned	Макс. просматриваемых изображений
ServerFilter	Фильтр на сервере
UsePreviews	Использовать превью
ResetBatchSizeToOne	Сбрасывать Batch Size на 1
ParameterMemoryDurationHours	Помнить параметры (часов)
HintFormat	Вид подсказок
HoverDelaySeconds	Задержка при наведении (сек.)
MaxPromptLines	Макс. строк промпта
CenterImageAlwaysGrow	Всегда растягивать изображение по центру
AutoSwapImagesIncludesFullView	Автопереключение и в полноэкранном виде
ReuseParamExcludeList	Исключения для Reuse Parameters
ImageMetadataFormat	Расположение метаданных
InterpretedPromptOnTop	Промпт после подстановки сверху
DefaultHideMetadataInFullview	Скрывать метаданные в полноэкранном виде
OutputView	Просмотр результатов
MaxSimulPreviews	Макс. одновременных превью
EnterKeyGenerates	Enter запускает генерацию
GenerateForeverDelay	Задержка Generate Forever
GenerateForeverQueueSize	Размер очереди Generate Forever
AllowLoraStacking	Разрешить повтор LoRA
ParseAlternativePromptSyntaxes	Разбирать альтернативный синтаксис промптов
ParamParsing	Разбор параметров
SaveFiles	Сохранять файлы
StarNoFolders	Избранное без папок
DefaultSDXLVAE	VAE по умолчанию для SDXL
DefaultSDv1VAE	VAE по умолчанию для SDv1
DefaultSVDVAE	VAE по умолчанию для SVD
DefaultFluxVAE	VAE по умолчанию для Flux
DefaultFlux2VAE	VAE по умолчанию для Flux2
DefaultSD3VAE	VAE по умолчанию для SD3
DefaultMochiVAE	VAE по умолчанию для Mochi
DefaultQwenVAE	VAE по умолчанию для Qwen
DefaultQwen21VAE	VAE по умолчанию для Qwen 2.1
DefaultMiniMaxH3VAE	VAE по умолчанию для MiniMax H3
MaxImagesInMiniGrid	Изображений в мини-сетке
VideoAudioBehavior	Звук при воспроизведении видео
AutoComplete	Автодополнение
EscapeParens	Экранировать скобки
Suffix	Суффикс
MatchMode	Режим совпадения
SortMode	Режим сортировки
SpacingMode	Режим пробелов
OverrideWelcomeMessage	Заменить приветствие
ExtraWelcomeInfo	Дополнение к приветствию
AllowAnimatedPreviews	Разрешить анимированные превью
QueueStartWebhook	Вебхук начала очереди
QueueStartWebhookData	Данные вебхука начала очереди
QueueEndWebhook	Вебхук конца очереди
QueueEndWebhookData	Данные вебхука конца очереди
EveryGenWebhook	Вебхук после каждой генерации
ManualGenWebhook	Вебхук ручной генерации
ServerStartWebhook	Вебхук запуска сервера
ServerStartWebhookData	Данные вебхука запуска сервера
ServerShutdownWebhook	Вебхук выключения сервера
ServerShutdownWebhookData	Данные вебхука выключения сервера
QueueEndDelay	Задержка вебхука конца очереди
# ===== Settings descriptions: backends =====
The location of the 'main.py' file. Can be an absolute or relative path, but must end with 'main.py'. If you used the installer, this should be 'dlbackend/comfy/ComfyUI/main.py'.	Расположение файла 'main.py'. Можно указать абсолютный или относительный путь, но он должен заканчиваться на 'main.py'. Если вы ставили через установщик, это 'dlbackend/comfy/ComfyUI/main.py'.
Any arguments to include in the launch script.	Дополнительные аргументы для скрипта запуска.
If unchecked, the system will automatically add some relevant arguments to the comfy launch. If checked, automatic args (other than port) won't be added.	Если не отмечено, система сама добавит нужные аргументы при запуске Comfy. Если отмечено, автоматические аргументы (кроме порта) добавляться не будут.
Whether the Comfy backend should automatically update itself during launch. You can update every launch, never update automatically, or force-update (bypasses some common git issues).	Должен ли бэкенд Comfy обновляться сам при запуске. Можно обновлять при каждом запуске, никогда не обновлять автоматически или обновлять принудительно (обходит некоторые частые проблемы git).
Whether the Comfy backend should automatically update nodes within Swarm's managed nodes folder. You can update every launch, never update automatically, or force-update (bypasses some common git issues).	Должен ли бэкенд Comfy автоматически обновлять ноды в папке нод, которой управляет Swarm. Можно обновлять при каждом запуске, никогда не обновлять автоматически или обновлять принудительно (обходит некоторые частые проблемы git).
Which version of the ComfyUI frontend to enable. 'Latest' uses the latest version available (including dev commits). 'None' uses whatever is baked into ComfyUI itself. 'Latest Swarm Validated' uses the latest version that Swarm has been tested and confirmed to work with. 'Legacy' uses the pre-September-2024 legacy UI.	Какую версию фронтенда ComfyUI включить. 'Latest' — самая свежая доступная (включая dev-коммиты). 'None' — та, что встроена в сам ComfyUI. 'Latest Swarm Validated' — последняя версия, с которой Swarm проверен и работает. 'Legacy' — старый интерфейс до сентября 2024.
Whether Comfy should generate image previews. If disabled, previews will not be generated, and images won't show up until they're done. Regular enabled mode uses 'latent2rgb' which is nearly instant at the cost of a lower accuracy of the preview. The 'HD' enabled variant uses TAESD (Tiny Auto Encoder for Stable Diffusion), which uses a small VAE-like model to get more accurate previews, at the cost of slowing down generation to run this extra model each step. TAESD only works if architecture-specific compatible models are present (some are included by default).	Должен ли Comfy показывать превью изображений. Если выключено, превью не создаются, и изображение появится только когда будет готово. Обычный включённый режим использует 'latent2rgb' — почти мгновенно, но превью менее точное. Вариант 'HD' использует TAESD (Tiny Auto Encoder for Stable Diffusion) — маленькую модель, похожую на VAE, для более точных превью, но генерация замедляется, так как эта модель запускается на каждом шаге. TAESD работает, только если есть совместимые модели для нужной архитектуры (некоторые идут в комплекте).
Which GPU to use, if multiple are available. Should be a single number, like '0'. You can use syntax like '0,1' to provide multiple GPUs to one backend (only applicable if you have custom nodes that can take advantage of this.)	Какую видеокарту использовать, если их несколько. Обычно одно число, например '0'. Можно указать несколько, например '0,1', чтобы отдать одному бэкенду несколько видеокарт (имеет смысл, только если ваши пользовательские ноды умеют это использовать).
Which GPU to use, if multiple are available.	Какую видеокарту использовать, если их несколько.
How many extra requests may queue up on this backend while one is processing. 0 means one a single live gen, 1 means a live gen and an extra waiting. -1 means this is a UI-only instance that cannot do actual gens.	Сколько дополнительных запросов может ждать в очереди этого бэкенда, пока выполняется один. 0 — только одна текущая генерация, 1 — текущая и ещё одна в ожидании. -1 — экземпляр только для интерфейса, который не может генерировать.
How many extra requests may queue up on this backend while one is processing.	Сколько дополнительных запросов может ждать в очереди этого бэкенда, пока выполняется один.
If checked, if the backend crashes it will automatically restart. If false, if the backend crashes it will sit in an errored state until manually restarted.	Если отмечено, после сбоя бэкенд перезапустится автоматически. Если нет, после сбоя он останется в состоянии ошибки, пока его не перезапустят вручную.
The address of the ComfyUI instance, eg 'http://localhost:8188'.	Адрес экземпляра ComfyUI, например 'http://localhost:8188'.
The address of the WebUI, eg 'http://localhost:7860'.	Адрес WebUI, например 'http://localhost:7860'.
The location of the 'webui.sh' or 'webui.bat' file.	Расположение файла 'webui.sh' или 'webui.bat'.
Whether the backend is allowed to revert to an 'idle' state if the API address is unresponsive. An idle state is not considered an error, but cannot generate. It will automatically return to 'running' if the API becomes available.	Может ли бэкенд переходить в состояние ожидания ('idle'), если адрес API не отвечает. Ожидание не считается ошибкой, но генерировать в нём нельзя. Когда API снова станет доступен, бэкенд автоматически вернётся в работу.
The network address of the OpenAI API compatible LLM provider. Usually starts with 'https://'.	Сетевой адрес LLM-провайдера, совместимого с OpenAI API. Обычно начинается с 'https://'.
If the remote instance has an 'Authorization:' header required, specify it here. For example, 'Bearer abc123'. If you don't know what this is, you don't need it.	Если удалённый сервер требует заголовок 'Authorization:', укажите его здесь. Например, 'Bearer abc123'. Если вы не знаете, что это, значит, он вам не нужен.
Any other headers here, newline separated, for example: MyHeader: MyVal SecondHeader: secondVal	Другие заголовки, по одному в строке, например: MyHeader: MyVal SecondHeader: secondVal
When attempting to connect to the backend, this is the maximum time Swarm will wait before considering the connection to be failed. Note that depending on other configurations, it may fail faster than this. For local network machines, set this to a low value (eg 5) to avoid 'Loading...' delays.	Максимальное время, которое Swarm ждёт при подключении к бэкенду, прежде чем считать подключение неудачным. В зависимости от других настроек отказ может произойти и раньше. Для компьютеров в локальной сети поставьте небольшое значение (например, 5), чтобы не было долгих задержек 'Loading...'.
Maximum number of additional backends to spin up.	Максимальное число дополнительных бэкендов, которые можно запустить.
Minimum number of backends to always keep running, even if idle.	Минимальное число бэкендов, которые всегда остаются запущенными, даже если простаивают.
Minimum time, in minutes, between spinning up new backends. For example, if set 1, then only 1 new backend per minute can be started. This helps reduce the resource impact of sudden large bursts of activity.	Минимальная пауза в минутах между запусками новых бэкендов. Например, при 1 можно запустить не больше одного нового бэкенда в минуту. Это снижает нагрузку при внезапных всплесках активности.
Minimum time, in minutes, to wait after a backend fails to start before trying to start another one.	Сколько минут ждать после неудачного запуска бэкенда, прежде чем пробовать запустить следующий.
Minimum time, in minutes, between shutting down idle backends. For example, if set 1, then only 1 backend per minute can be automatically stopped. This helps prevent spiky start/stop thrash, but may waste resources a bit if there are rare large bursts of activity.	Минимальная пауза в минутах между остановками простаивающих бэкендов. Например, при 1 автоматически останавливается не больше одного бэкенда в минуту. Это предотвращает частые запуски и остановки, но при редких больших всплесках может немного тратить ресурсы впустую.
Minimum time, in minutes, that a backend must be idle before it can be selected for shutdown.	Сколько минут бэкенд должен простаивать, прежде чем его можно будет остановить.
Minimum number of waiting generations before a new backend can be started. Select this high enough to not be wasteful of resources, but low enough to not cause generation requests to be pending for too long. Must be set to at least 1, should ideally be set higher.	Минимальное число ожидающих генераций, после которого запускается новый бэкенд. Значение должно быть достаточно большим, чтобы не тратить ресурсы, но достаточно малым, чтобы запросы не ждали слишком долго. Минимум 1, лучше больше.
(PLACEHOLDER, BAD USER CONTROL APPROACH) How many LLM layers to load to the GPU.	(ВРЕМЕННОЕ РЕШЕНИЕ, НЕУДОБНОЕ ДЛЯ ПОЛЬЗОВАТЕЛЯ) Сколько слоёв LLM загружать на видеокарту.
If enabled, the LLM is only loaded while generation requests are going, and unloaded immediately when empty. If false, the model stays loaded in the background even when not in use.	Если включено, LLM загружается только на время генерации и сразу выгружается, когда запросов нет. Если выключено, модель остаётся в памяти, даже когда не используется.
The network address of the other Swarm instance. Usually starts with 'http://' and ends with ':7801'.	Сетевой адрес другого экземпляра Swarm. Обычно начинается с 'http://' и заканчивается на ':7801'.
Whether remote Swarm backends should be followed through. If false, only backends directly local to the remote machine are used. If true, the remote backend can chain further connected backends.	Передавать ли запросы дальше через удалённые бэкенды Swarm. Если выключено, используются только бэкенды, локальные для удалённой машины. Если включено, удалённый бэкенд может передавать запросы дальше, к подключённым к нему бэкендам.
Whether the backend is allowed to use WebSocket connections. If true, the backend will work normally and provide previews and updates and all. If false, the backend will freeze while generating until the generation completes. False may be needed for some limited network environments.	Может ли бэкенд использовать соединения WebSocket. Если включено, бэкенд работает как обычно: показывает превью, обновления и всё остальное. Если выключено, интерфейс будет «замирать» до конца генерации. Выключение может понадобиться в сетях с ограничениями.
# ===== Settings descriptions: roles =====
How many directories deep a user's custom OutPath can be. Default is 5. This is just a minor protection to avoid filesystem corruption. Higher values are perfectly fine in most cases. The actual limit applied to a user is whatever the highest value of all their roles is.	Насколько глубоко (сколько вложенных папок) может быть пользовательский путь сохранения OutPath. По умолчанию 5. Это небольшая защита от порчи файловой системы; в большинстве случаев большие значения вполне допустимы. Для пользователя действует наибольшее значение среди всех его ролей.
What models are allowed, as a list of prefixes. For example 'sdxl/' allows only models in the SDXL folder. Or, 'sdxl/,flux/' allows models in the SDXL or Flux folders. If empty, no whitelist logic is applied. Note that blacklist is 'more powerful' than whitelist and overrides it. This stacks between roles, roles can add whitelist entries together.	Какие модели разрешены — список префиксов. Например, 'sdxl/' разрешает только модели в папке SDXL, а 'sdxl/,flux/' — модели в папках SDXL или Flux. Если пусто, белый список не применяется. Чёрный список «сильнее» белого и перекрывает его. Роли складываются: каждая может добавлять свои записи в белый список.
What models are forbidden, as a list of prefixes. For example 'sdxl/' forbids models in the SDXL folder. Or, 'sdxl/,flux/' forbids models in the SDXL or Flux folders. If empty, no blacklist logic is applied. Note that blacklist is 'more powerful' than whitelist and overrides it. This stacks between roles, roles can add blacklist entries together.	Какие модели запрещены — список префиксов. Например, 'sdxl/' запрещает модели в папке SDXL, а 'sdxl/,flux/' — модели в папках SDXL или Flux. Если пусто, чёрный список не применяется. Чёрный список «сильнее» белого и перекрывает его. Роли складываются: каждая может добавлять свои записи в чёрный список.
Generic permission flags. '*' means all (admin). Default is all.	Общие флаги прав. '*' — все права (администратор). По умолчанию — все.
How many images this user can have actively generating at once. Default is 32. This is naturally sub-limited by the number of available backends. This is a protection for many-backend servers, to guarantee one user cannot steal all backends at once. You can set this to a very low value if you have few backends but many users. Set this to a very high value if you have many backends and no concern for their distribution. The actual limit applied to a user is whatever the highest value of all their roles is.	Сколько генераций этот пользователь может выполнять одновременно. По умолчанию 32. Естественное ограничение — число доступных бэкендов. Это защита для серверов с множеством бэкендов, чтобы один пользователь не занял их все сразу. Если бэкендов мало, а пользователей много, можно поставить очень малое значение. Если бэкендов много и их распределение не важно — очень большое. Для пользователя действует наибольшее значение среди всех его ролей.
How many generations this user can have queued at once. Default is 100,000 (ie effectively infinite). When customizing your roles, consider setting regular users low to prevent abuse and trusted users higher. The actual limit applied to a user is whatever the highest value of all their roles is.	Сколько генераций этот пользователь может держать в очереди одновременно. По умолчанию 100 000 (то есть практически без ограничений). При настройке ролей обычным пользователям стоит ставить меньше, чтобы избежать злоупотреблений, а доверенным — больше. Для пользователя действует наибольшее значение среди всех его ролей.
Whether the '.' symbol can be used in OutPath - if enabled, users may cause file system issues or perform folder escapes.	Можно ли использовать символ '.' в OutPath. Если включено, пользователи могут вызвать проблемы с файловой системой или выйти за пределы папки.
Human readable display name for this role.	Понятное отображаемое имя этой роли.
Human-readable description text about this role. This is for admin reference when picking roles. Probably describe here when/why a user should receive this role, and a short bit about what it unlocks.	Понятное описание этой роли — для администратора при выборе ролей. Стоит описать, когда и зачем пользователю выдавать эту роль и что она открывает.
List of role IDs applied to this user. Defaults to owner (for local/accountless usage).	Список ID ролей этого пользователя. По умолчанию owner (для локальной работы без учётных записей).
# ===== Settings descriptions: server =====
Settings related to file paths.	Настройки путей к файлам.
Settings related to image/model metadata.	Настройки метаданных изображений и моделей.
Settings related to networking and the webserver.	Настройки сети и веб-сервера.
Settings related to Swarm server maintenance.	Настройки обслуживания сервера Swarm.
Default settings for users (unless the user modifies them, if so permitted). (NOTE: Usually, don't edit this. Go to the 'User' tab to edit your User-Settings).	Настройки пользователей по умолчанию (если пользователь их не изменил, когда это разрешено). (Обычно это не нужно редактировать: свои пользовательские настройки меняйте во вкладке 'User'.)
Settings related to backends.	Настройки бэкендов.
If this is set to 'true', hides the installer page. If 'false', the installer page will be shown.	Если 'true', страница установщика скрыта. Если 'false', она будет показана.
The date that this instance was installed.	Дата установки этого экземпляра.
The SwarmUI version that this instance was installed as.	Версия SwarmUI, которая была установлена изначально.
Ratelimit, in milliseconds, between Nvidia GPU status queries. Default is 1000 ms (1 second).	Минимальный интервал в миллисекундах между запросами состояния видеокарты NVIDIA. По умолчанию 1000 мс (1 секунда).
How to launch the UI. If 'none', just quietly launch. If 'web', launch your web-browser to the page. If 'install', launch to the install page through browser or app depending on context. If 'app', launch the UI as a desktop application.	Как запускать интерфейс. 'none' — просто тихо запустить. 'web' — открыть страницу в браузере. 'install' — открыть страницу установки в браузере или приложении, в зависимости от контекста. 'app' — запустить интерфейс как настольное приложение.
If set true, some additional debugging data will be attached where relevant, such as in image metadata.	Если включено, в подходящих местах, например в метаданных изображений, добавляются дополнительные отладочные данные.
If set true, new/upcoming/experimental features will be visible. Enabling this will cause issues, do not expect a stable server. Do not report any bugs while this is enabled, and do not request new features related to experimental features.	Если включено, будут видны новые, будущие и экспериментальные функции. Это может вызывать проблемы, стабильной работы сервера ждать не стоит. Не сообщайте об ошибках, пока это включено, и не просите новых функций, связанных с экспериментальными.
Settings related to multi-user authorization.	Настройки многопользовательской авторизации.
Settings related to logging.	Настройки логирования.
Settings related to the User Interface.	Настройки интерфейса.
Settings related to server performance.	Настройки производительности сервера.
List of disabled extension folder names. Disabled extensions remain installed on disk, but are not loaded at server startup.	Список папок отключённых расширений. Отключённые расширения остаются на диске, но не загружаются при запуске сервера.
If true, Swarm will check if there's any updates available during startup. If false, it will not check for updates. Update check only runs a 'git fetch' from GitHub to get the list of git version tags, it does not transmit any telemetry nor does it actually apply the update. Defaults to true.	Если включено, при запуске Swarm проверяет наличие обновлений. Проверка лишь выполняет 'git fetch' с GitHub, чтобы получить список версий; никакая телеметрия не отправляется, и само обновление не устанавливается. По умолчанию включено.
If true, Swarm will automatically download and apply any development version updates as soon as they're available. Defaults to false.	Если включено, Swarm автоматически скачивает и устанавливает обновления dev-версии, как только они появляются. По умолчанию выключено.
If the server has been running more than this many hours, automatically restart. If set to 0, no automatic restart. Only restarts when the server is not processing any generation requests. Can use decimal values, but sub-hour durations are likely too fast and will cause issues. A value of eg 24 is reasonable, with AutoPullDevUpdates enabled, to keep an updated persistent server.	Автоматически перезапускать сервер, если он работает дольше указанного числа часов. 0 — без автоперезапуска. Перезапуск происходит, только когда сервер не выполняет генерации. Можно указывать дробные значения, но интервалы меньше часа, скорее всего, слишком частые и вызовут проблемы. Например, 24 вместе с включённым AutoPullDevUpdates — разумно, чтобы постоянно работающий сервер оставался обновлённым.
Comma-separated list of numeric 24-hour time hours in which auto-restarting is allowed. If empty, hours are unrestricted. For example, '0,1,2,3' only allows auto-restarting from midnight up until before 4 am. Or, '22,23,0,1' allows 10pm-2am.	Список часов (в 24-часовом формате, через запятую), когда разрешён автоперезапуск. Если пусто, ограничений по часам нет. Например, '0,1,2,3' разрешает перезапуск с полуночи до 4 утра, а '22,23,0,1' — с 22:00 до 2:00.
Comma-separated list of numeric days-of-week in which auto-restarting is allowed. Sunday is 0, Saturday is 6. If empty, days are unrestricted. For example, '6,0' only allows auto-restarting from Sunday/Saturday.	Список дней недели (числами, через запятую), когда разрешён автоперезапуск. Воскресенье — 0, суббота — 6. Если пусто, ограничений по дням нет. Например, '6,0' разрешает перезапуск только в субботу и воскресенье.
If true, critical GPU errors (eg CUDA operation not permitted, or nvidia-smi crash) will cause SwarmUI to entirely restart itself. This primarily exists as a workaround for an nvidia-docker bug (docker randomly uses GPU, so do full restart to get the GPU back) but may be useful to other configs. If false, GPU errors will be logged and nothing further will happen.	Если включено, критические ошибки видеокарты (например, CUDA operation not permitted или сбой nvidia-smi) приводят к полному перезапуску SwarmUI. В первую очередь это обход ошибки nvidia-docker (docker случайно занимает видеокарту, и полный перезапуск её возвращает), но может пригодиться и в других конфигурациях. Если выключено, ошибки GPU только записываются в лог.
Number of minutes to silently wait for git operations to run. If this duration is reached, a warning is logged and 1 more minute is allowed. After that final minute runs out, the git process is backgrounded and ignored (it may still be running, but Swarm will stop waiting for it). Setting this timeout too low may cause still-running slow processes to glitch or conflict. Setting this timeout too high may cause Swarm to freeze up any time git doesn't properly shut down. For most users, the default (1 minute before warn, 1 minute extra) is more than enough.	Сколько минут молча ждать выполнения операций git. По истечении этого времени в лог пишется предупреждение и даётся ещё 1 минута. Если и она прошла, процесс git уходит в фон и игнорируется (он может продолжать работать, но Swarm его больше не ждёт). Слишком маленький тайм-аут может привести к сбоям или конфликтам с ещё работающими медленными процессами. Слишком большой — к зависанию Swarm, если git не завершился корректно. Большинству пользователей значения по умолчанию более чем достаточно.
How many weekly backups of the user database to keep. Default is 3. Set to 0 to disable backups. Backups are created weekly, in '(Data)/UsersBackups' named as (Year)_(Week).	Сколько еженедельных резервных копий базы пользователей хранить. По умолчанию 3. 0 — не делать копии. Копии создаются раз в неделю в '(Data)/UsersBackups' с именами вида (Год)_(Неделя).
If true, Swarm will require users to log in or use an API key to access the UI. If false, the UI will be open to anyone who can connect to it. Defaults to false. Make sure you know your own admin account login before enabling this!	Если включено, для доступа к интерфейсу нужно войти или использовать ключ API. Если выключено, интерфейс открыт всем, кто может к нему подключиться. По умолчанию выключено. Перед включением убедитесь, что помните логин своей учётной записи администратора!
If true, a direct connection from localhost can bypass login requirements. If false, even local users will be required to login (they can just go manually edit the server settings file to toggle this though). Defaults to true.	Если включено, прямое подключение с localhost может обходить требование входа. Если выключено, входить придётся даже локальным пользователям (впрочем, это можно отключить, вручную отредактировав файл настроек сервера). По умолчанию включено.
Title of this SwarmUI instance. Displayed eg in some page headers and logs. Keep it simple, avoid html text in here.	Название этого экземпляра SwarmUI. Показывается, например, в заголовках некоторых страниц и в логах. Лучше простое, без HTML.
Message to add on the login page. You may use (basic!) HTML here. It is recommended to add contact information here, such as a Discord invite code or an email address.	Сообщение на странице входа. Можно использовать (простой!) HTML. Рекомендуется указать контакты, например приглашение в Discord или email.
If true, and authorization is enabled, allow logging in to accounts with a simple username/password/combo.	Если включено и авторизация включена, разрешён вход по логину и паролю.
If true, allow new users to register accounts on this SwarmUI instance. You must also enable at least one specific registration method.	Если включено, новые пользователи могут регистрироваться на этом экземпляре SwarmUI. Также нужно включить хотя бы один способ регистрации.
If true, and AllowRegistration is true, allow registering accounts with a simple username/password/combo.	Если включено и включён AllowRegistration, разрешена регистрация по логину и паролю.
If true, and AllowRegistration is true, allow registering accounts via OAuth2 (eg Google login). You must configure OAuth providers in the OAuth section.	Если включено и включён AllowRegistration, разрешена регистрация через OAuth2 (например, вход через Google). Провайдеры OAuth нужно настроить в разделе OAuth.
If registration is enabled, what role to assign to new users when they register.	Если регистрация включена — какую роль назначать новым пользователям при регистрации.
Message to add on the Register page. You may use (basic!) HTML here. It is recommended to add contact information here, such as a Discord invite code or an email address.	Сообщение на странице регистрации. Можно использовать (простой!) HTML. Рекомендуется указать контакты, например приглашение в Discord или email.
Settings related to user registration.	Настройки регистрации пользователей.
If true, Google OAuth2 is supported for registration and login. Create in the google cloud console as a 'web application'	Если включено, для регистрации и входа поддерживается Google OAuth2. Создайте приложение в Google Cloud Console как 'web application'.
If non-empty, a comma separated whitelist of domains that are allowed for OAuth usage, such as an org domain name.	Если не пусто — список доменов через запятую, которым разрешён OAuth, например домен организации.
The Client-ID for Google OAuth.	Client ID для Google OAuth.
The Client-Secret for Google OAuth.	Client Secret для Google OAuth.
The public base URL for this Swarm instance, for OAuth to redirect to. For example, 'https://swarm.example.com'.	Публичный базовый адрес этого экземпляра Swarm, на который OAuth возвращает пользователя. Например, 'https://swarm.example.com'.
Settings related to OAuth providers.	Настройки провайдеров OAuth.
The minimum tier of logs that should be visible in the console and saved to file. Default is 'info'.	Минимальный уровень логов, которые показываются в консоли и сохраняются в файл. По умолчанию 'info'.
If true, logs will be saved to a file. If false, logs will be available in console and UI while running, but never saved to file. Defaults to false. Must restart Swarm to apply.	Если включено, логи сохраняются в файл. Если выключено, логи видны в консоли и интерфейсе во время работы, но в файл не пишутся. По умолчанию выключено. Для применения нужен перезапуск Swarm.
The path for where to store log file, parsed at time of program start, relative to the Data directory. Must restart Swarm to apply. Can use [year], [month], [month_name], [day], [day_name], [hour], [minute], [second], [pid].	Путь для хранения файла логов относительно папки Data; определяется при запуске программы. Для применения нужен перезапуск Swarm. Можно использовать [year], [month], [month_name], [day], [day_name], [hour], [minute], [second], [pid].
How long (in minutes) the console may be idle for before the next message should have a full date/time stamp shown in it. This is for Swarm instances that are left open for long times, to make gaps in usage clearer. This will not show at all in Swarm is used consistently smaller than this duration. Set to 9999999 to disable this behavior. Defaults to 10 minutes.	Сколько минут консоль может простаивать, прежде чем следующее сообщение получит полную дату и время. Это для экземпляров Swarm, которые долго остаются открытыми, чтобы перерывы в работе были заметнее. Если Swarm используется постоянно с меньшими перерывами, это не появится. 9999999 — отключить. По умолчанию 10 минут.
How likely an outdated image metadata entry is to be revalidated (ie have it's mtime checked against storage) each time an image's metadata is pulled. Default 0.05 means 5% chance. SSD users can safely set it higher. HDD users may be happier setting it to 0. Metadata is always loaded the first time an image is seen.	С какой вероятностью устаревшая запись метаданных изображения перепроверяется (сверяется время изменения файла) при каждом запросе метаданных. По умолчанию 0.05 — 5%. На SSD можно смело ставить выше. На HDD, возможно, лучше 0. При первом обращении к изображению метаданные загружаются всегда.
Can be enabled to cache certain backend data. For example, with ComfyUI backends this will add an extended cache on the object_info data. Defaults to false.	Можно включить кэширование некоторых данных бэкенда. Например, для бэкендов ComfyUI это добавит расширенный кэш данных object_info. По умолчанию выключено.
If true, Swarm may use GPU-specific optimizations. If false, Swarm will not try to optimize anything in a way specific to the GPU(s) you have. Some very minor quality changes may result. If you encounter errors that are solved by turning this off, please report that as a bug immediately. Defaults to 'true'. Should be left as 'true' in almost all circumstances.	Если включено, Swarm может использовать оптимизации под конкретную видеокарту. Если выключено, такие оптимизации не применяются. Возможны очень незначительные изменения качества. Если возникают ошибки, которые исчезают после выключения, пожалуйста, сразу сообщите об этом как об ошибке. По умолчанию включено, и почти всегда так и стоит оставить.
How many models can be loaded in a model list at once. Past this count, the list will simply be cut off. Use sub-folder organization to prevent issues.	Сколько моделей может быть загружено в список моделей одновременно. Сверх этого числа список просто обрезается. Чтобы избежать проблем, раскладывайте модели по подпапкам.
How many times to retry initializing a backend before giving up. Default is 3.	Сколько раз повторять запуск бэкенда, прежде чем сдаться. По умолчанию 3.
Safety check, the maximum duration all requests can be waiting for a backend before the system declares a backend handling failure. If you get backend timeout errors while intentionally running very long generations, increase this value.	Защитная проверка: максимальное время, которое все запросы могут ждать бэкенд, прежде чем система объявит сбой обработки бэкендом. Если при намеренно очень долгих генерациях появляются ошибки тайм-аута бэкенда, увеличьте это значение.
If checked, when MaxTimeoutMinutes is hit, forcibly restart all backends. If unchecked, pending jobs will be cancelled with an error message.	Если отмечено, при достижении MaxTimeoutMinutes все бэкенды принудительно перезапускаются. Если нет, ожидающие задачи отменяются с сообщением об ошибке.
The maximum number of pending requests to continue forcing orderly processing of. Over this limit, requests may start going out of order.	Максимальное число ожидающих запросов, для которых сохраняется строгий порядок обработки. Сверх этого запросы могут начать выполняться не по порядку.
If true, max t2i simultaneous value is not limited by backend count. Ie, users may queue as many gens as they want directly to backends, with no overload prevention. This may be preferable on personal instances of Swarm to enforce stricter queue ordering. User role max t2i simultaneous value is still applied.	Если включено, максимум одновременных генераций не ограничивается числом бэкендов. То есть пользователи могут ставить в очередь бэкендов сколько угодно генераций, без защиты от перегрузки. На личных экземплярах Swarm это может быть удобно для более строгого порядка очереди. Ограничение из роли пользователя всё равно действует.
How many minutes to wait after the last generation before automatically freeing up VRAM (to prevent issues with other programs). This has the downside of a small added bit of time to load back onto VRAM at next usage. Use a decimal number to free after seconds. Defaults to 10 minutes. Set to -1 to disable.	Через сколько минут после последней генерации автоматически освобождать видеопамять (чтобы не мешать другим программам). Минус — следующая генерация потратит немного времени на повторную загрузку в видеопамять. Дробное число задаёт секунды. По умолчанию 10 минут. -1 — выключено.
How many minutes to wait after the last generation before automatically freeing up system RAM (to prevent issues with other programs). This has the downside of causing models to fully load from data drive at next usage. Use a decimal number to free after seconds. Defaults to 60 minutes (one hour). Set to -1 to disable.	Через сколько минут после последней генерации автоматически освобождать оперативную память (чтобы не мешать другим программам). Минус — при следующем использовании модели будут полностью загружаться с диска. Дробное число задаёт секунды. По умолчанию 60 минут (час). -1 — выключено.
If true, any time you load the UI, trigger a server refresh. If false, only triggers a refresh if you restart Swarm or trigger a refresh manually from the Quick Tools menu. Defaults to true.	Если включено, при каждой загрузке интерфейса сервер обновляется. Если выключено, обновление происходит только при перезапуске Swarm или вручную из меню Quick Tools. По умолчанию включено.
Preference for order of backend selection when loading a new model. 'Last Used' will load the model on the last backend to load a model. This tends to distribute work between GPUs fairly. 'First Free' will load the model on the first free backend. This tends to cause frequent model reloading on your first backend, and underuse of others. Defaults to Last Used.	Какой бэкенд выбирать при загрузке новой модели. 'Last Used' — загружать на бэкенд, который последним загружал модель; так работа обычно распределяется между видеокартами равномерно. 'First Free' — на первый свободный бэкенд; при этом первый бэкенд часто перезагружает модели, а остальные простаивают. По умолчанию Last Used.
If true, presume all backends can fast-load. For example, if you have multiple local comfy instances, allow them all to boot up at the same time.	Если включено, считается, что все бэкенды могут запускаться быстро. Например, если у вас несколько локальных экземпляров Comfy, им разрешается запускаться одновременно.
Optionally set an external URL here, eg 'https://swarm.example.com' This is not used for any practical function, and only will be used for automatically displaying fully formed URLs in some special cases, such as when transmitting webhooks. If unset, an autogenerated value based on the Host and port will be used.	Необязательно: внешний адрес, например 'https://swarm.example.com'. Он не влияет на работу и используется только чтобы автоматически показывать полные адреса в особых случаях, например при отправке вебхуков. Если не задан, адрес формируется автоматически из Host и порта.
What web port to use. Default is '7801'.	Какой веб-порт использовать. По умолчанию '7801'.
If true, if the port is already in use, the server will try to find another port to use instead. If false, the server will fail to start if the port is already in use.	Если включено и порт уже занят, сервер попробует найти другой порт. Если выключено, сервер не запустится, если порт занят.
Backends are automatically assigned unique ports. This value selects which port number to start the assignment from. Default is '7820'.	Бэкендам автоматически назначаются уникальные порты. Это значение задаёт, с какого номера начинать. По умолчанию '7820'.
If enabled, backend starting port will be randomly offset at each restart. This is an obscure bug fix for 'stuck ports', where restarting and reusing the same backend port causes strange misbehaviors.	Если включено, начальный порт бэкендов при каждом перезапуске случайно сдвигается. Это обход редкой проблемы «застрявших портов», когда после перезапуска повторное использование того же порта бэкенда вызывает странное поведение.
Any IPs that can bypass network-authorization requirements, as a comma-separated list. Defaults to '127.0.0.1' (localhost IPv4) and '::1' (localhost IPv6) and '::ffff:127.0.0.1' (IPv4 localhost forwarded through IPv6).	IP-адреса через запятую, которые могут обходить сетевую авторизацию. По умолчанию '127.0.0.1' (localhost IPv4), '::1' (localhost IPv6) и '::ffff:127.0.0.1' (localhost IPv4 через IPv6).
If set, connections will require an Authorization header. This is intended for if you're hosting your Swarm instance to a public IP and want to reduce the risks from it being exposed. Using a safe reverse proxy with actual authentication such as Apache2 is recommended instead. This is a simple equality check, and should be something like 'Bearer some_passphrase_or_something_here'. Defaults to empty (no authorization required).	Если задано, подключения должны содержать заголовок Authorization. Это на случай, если Swarm доступен по публичному IP и нужно снизить риски. Вместо этого рекомендуется безопасный обратный прокси с настоящей аутентификацией, например Apache2. Это простая проверка на совпадение, значение вида 'Bearer some_passphrase_or_something_here'. По умолчанию пусто (авторизация не требуется).
If true, special network forwarding logic will apply for developer modes. Notably, ComfyUI Frontend NPM Developer Mode requires significant special forwarding as it misroutes itself. Defaults to false.	Если включено, для режимов разработчика применяется специальная сетевая пересылка. В частности, режим разработчика фронтенда ComfyUI через NPM требует особой пересылки, так как неправильно маршрутизирует запросы. По умолчанию выключено.
How long should browsers be told they can store cached copies of output images. Defaults to 30 seconds. Do not set less than 5-ish, temp-caching is important. Setting to a low value (like 5) can help if you often delete images and regenerate with the same filename. Some files (eg html/js for grids) in output always have a very low cache duration.	Как долго браузерам разрешено хранить в кэше копии готовых изображений. По умолчанию 30 секунд. Не ставьте меньше примерно 5 — временное кэширование важно. Малое значение (например, 5) помогает, если вы часто удаляете изображения и генерируете заново с тем же именем файла. Некоторые файлы в папке результатов (например, html/js для сеток) всегда кэшируются очень ненадолго.
Optional CORS header to set. If empty, no CORS header will be set. Defaults to empty.	Необязательный заголовок CORS. Если пусто, заголовок CORS не добавляется. По умолчанию пусто.
How many entries in an X-Forwarded-For header to trust. Defaults to 3. Set to 0 to not trust any forwarded-for.	Скольким записям в заголовке X-Forwarded-For доверять. По умолчанию 3. 0 — не доверять ни одной.
Maximum megabytes that can be sent as a single message from a client to the Swarm server. Set this lower to limit abuse, set this higher to allow very large file uploads. Server needs a restart for this to fully apply.	Максимальный размер одного сообщения от клиента к серверу Swarm в мегабайтах. Уменьшите, чтобы ограничить злоупотребления, увеличьте, чтобы разрешить загрузку очень больших файлов. Для полного применения нужен перезапуск сервера.
How many parallel requests to make at the same time when downloading from HuggingFace. Increasing this number will use more RAM while downloading, but also download faster. Depending on your network speed, 16, 32, or 64 are reasonable values.	Сколько параллельных запросов выполнять одновременно при скачивании с HuggingFace. Большее число расходует больше оперативной памяти при скачивании, но ускоряет загрузку. В зависимости от скорости сети разумны значения 16, 32 или 64.
How many parallel requests to make at the same time when downloading from Civitai. 1 means disabled, civitai may run download faster on fast network connections when setting this to 4.	Сколько параллельных запросов выполнять одновременно при скачивании с Civitai. 1 — выключено; на быстром соединении значение 4 может ускорить загрузку с Civitai.
# ===== Settings descriptions: paths & metadata =====
Root path for model files. Use a full-formed path (starting with '/' or a Windows drive like 'C:') to use an absolute path. Defaults to 'Models'. Use a semicolon ';' to split multiple paths.	Корневой путь к файлам моделей. Для абсолютного пути укажите полный путь (начинается с '/' или буквы диска Windows, например 'C:'). По умолчанию 'Models'. Несколько путей разделяются точкой с запятой ';'.
0-based index of which ModelRoot entry to download models to. Defaults to 0 (the first entry). Naturally only is relevant if there's multiple model roots set.	Номер записи ModelRoot (начиная с 0), в которую скачивать модели. По умолчанию 0 (первая запись). Имеет значение, только если задано несколько корневых папок моделей.
The model folder to use within 'ModelRoot'. Defaults to 'Stable-Diffusion'. 'checkpoints' should be used for matching pre-existing ComfyUI model directories. Absolute paths work too (usually do not use an absolute path, use just a folder name). Use a semicolon ';' to split multiple paths.	Папка моделей внутри 'ModelRoot'. По умолчанию 'Stable-Diffusion'. Чтобы совпадало с уже существующими папками моделей ComfyUI, используйте 'checkpoints'. Абсолютные пути тоже работают (обычно лучше указывать просто имя папки). Несколько путей разделяются точкой с запятой ';'.
The LoRA (or related adapter type) model folder to use within 'ModelRoot'. Defaults to 'Lora'. Absolute paths work too (usually do not use an absolute path, use just a folder name). Use a semicolon ';' to split multiple paths.	Папка LoRA (или похожих адаптеров) внутри 'ModelRoot'. По умолчанию 'Lora'. Абсолютные пути тоже работают (обычно лучше указывать просто имя папки). Несколько путей разделяются точкой с запятой ';'.
The VAE (autoencoder) model folder to use within 'ModelRoot'. Defaults to 'VAE'. Absolute paths work too (usually do not use an absolute path, use just a folder name). Use a semicolon ';' to split multiple paths.	Папка VAE (автоэнкодеров) внутри 'ModelRoot'. По умолчанию 'VAE'. Абсолютные пути тоже работают (обычно лучше указывать просто имя папки). Несколько путей разделяются точкой с запятой ';'.
The Embedding (eg textual inversion) model folder to use within 'ModelRoot'. Defaults to 'Embeddings'. Absolute paths work too (usually do not use an absolute path, use just a folder name). Use a semicolon ';' to split multiple paths.	Папка эмбеддингов (например, textual inversion) внутри 'ModelRoot'. По умолчанию 'Embeddings'. Абсолютные пути тоже работают (обычно лучше указывать просто имя папки). Несколько путей разделяются точкой с запятой ';'.
The ControlNets model folder to use within 'ModelRoot'. Defaults to 'controlnet'. Absolute paths work too (usually do not use an absolute path, use just a folder name). Use a semicolon ';' to split multiple paths.	Папка ControlNet внутри 'ModelRoot'. По умолчанию 'controlnet'. Абсолютные пути тоже работают (обычно лучше указывать просто имя папки). Несколько путей разделяются точкой с запятой ';'.
The CLIP (Text Encoder) model folder to use within 'ModelRoot'. Defaults to 'text_encoders;clip'. Absolute paths work too (usually do not use an absolute path, use just a folder name). Use a semicolon ';' to split multiple paths.	Папка CLIP (текстовых энкодеров) внутри 'ModelRoot'. По умолчанию 'text_encoders;clip'. Абсолютные пути тоже работают (обычно лучше указывать просто имя папки). Несколько путей разделяются точкой с запятой ';'.
The CLIP Vision model folder to use within 'ModelRoot'. Defaults to 'clip_vision'. Absolute paths work too (usually do not use an absolute path, use just a folder name). Use a semicolon ';' to split multiple paths.	Папка CLIP Vision внутри 'ModelRoot'. По умолчанию 'clip_vision'. Абсолютные пути тоже работают (обычно лучше указывать просто имя папки). Несколько путей разделяются точкой с запятой ';'.
Root path for data (user configs, etc). Defaults to 'Data' Absolute paths work too.	Корневая папка данных (настройки пользователей и т. д.). По умолчанию 'Data'. Абсолютные пути тоже работают.
Root path for output files (images, etc). Defaults to 'Output' Absolute paths work too.	Корневая папка результатов (изображений и т. д.). По умолчанию 'Output'. Абсолютные пути тоже работают.
The folder for wildcard (.txt) files, under Data. Defaults to 'Wildcards' Absolute paths work too.	Папка файлов вайлдкардов (.txt) внутри Data. По умолчанию 'Wildcards'. Абсолютные пути тоже работают.
When true, output paths always have the username as a folder. When false, this will be skipped. Keep this on in multi-user environments.	Если включено, в пути сохранения всегда добавляется папка с именем пользователя. Если выключено — не добавляется. В многопользовательском режиме лучше оставить включённым.
If true, when a user deletes an image, send it to the OS Recycle Bin instead of permanently deleting it. If false, image files are permanently deleted. Defaults to false.	Если включено, удалённые пользователем изображения отправляются в корзину системы, а не удаляются навсегда. Если выключено, файлы удаляются безвозвратно. По умолчанию выключено.
If true, when a user deletes a model, send it to the OS Recycle Bin instead of permanently deleting it. If false, model files are permanently deleted. Defaults to false.	Если включено, удалённые пользователем модели отправляются в корзину системы, а не удаляются навсегда. Если выключено, файлы удаляются безвозвратно. По умолчанию выключено.
If true, when a user edits a model's metadata, clear all stray data (eg old images, jsons, etc.) even from other UIs. If false, only files controlled by Swarm will be altered. Defaults to false.	Если включено, при редактировании метаданных модели удаляются все посторонние файлы (старые изображения, json и т. д.), даже созданные другими интерфейсами. Если выключено, изменяются только файлы, которыми управляет Swarm. По умолчанию выключено.
If true, when a user edits a model's metadata, if there are multiple copies of that model in different folders, edit all copies. Be warned that if the models with the same name are different, the unique data maybe lost. This is only a relevant option for users with redundant storage (eg a local drive and a NAS). This also applies to deletes and renames. If false, only the file in the first folder will be edited. Defaults to false.	Если включено и у модели есть несколько копий в разных папках, при редактировании метаданных изменяются все копии. Если модели с одинаковым именем на самом деле разные, уникальные данные могут быть потеряны. Актуально только при дублирующемся хранении (например, локальный диск и NAS). Также действует для удаления и переименования. Если выключено, изменяется только файл в первой папке. По умолчанию выключено.
If true, always resave models after the downloader utility grabs them. This ensures metadata is fully properly set, but wastes some extra time on file processing. If false, the downloader will leave a stray json next to the model. Defaults to false.	Если включено, модели всегда пересохраняются после скачивания загрузчиком. Это гарантирует корректные метаданные, но тратит время на обработку файла. Если выключено, рядом с моделью остаётся лишний json. По умолчанию выключено.
If true, populate trigger phrase from secondary metadata sources, such as 'trained words' and similar keys. If false, only use actual trigger_phrase specifications. Turning this off may help if you see a lot of LoRAs with 10,000 spammed keywords on them or similar (this type of bad metadata is common in certain model classes for some reason).	Если включено, триггер-фраза берётся и из дополнительных источников метаданных, например 'trained words' и похожих полей. Если выключено — только из настоящего поля trigger_phrase. Выключение помогает, если у многих LoRA указаны тысячи «мусорных» ключевых слов (такие плохие метаданные почему-то часто встречаются у некоторых типов моделей).
If true, model metadata is tracked on a per-folder basis. This is better for example if you copy model folders to different machines, or have symlinks to different instances, or etc. If false, model metadata is tracked in the central data folder. This is better if you don't want stray files in your model folders, or if you have several Swarm instances running simultaneously.	Если включено, метаданные моделей хранятся отдельно в каждой папке. Это удобно, например, если вы копируете папки моделей на другие компьютеры или используете символические ссылки для разных экземпляров. Если выключено, метаданные хранятся в центральной папке данных. Это лучше, если вы не хотите лишних файлов в папках моделей или запускаете несколько экземпляров Swarm одновременно.
If true, image metadata is tracked on a per-folder basis. If false, image metadata is tracked in the central data folder. This is better if you don't want stray files in your output folders, or if you have several Swarm instances running simultaneously over the same output folders.	Если включено, метаданные изображений хранятся отдельно в каждой папке. Если выключено — в центральной папке данных. Это лучше, если вы не хотите лишних файлов в папках результатов или несколько экземпляров Swarm одновременно работают с одними и теми же папками результатов.
If true, unrecognized XL-format models will be treated as SDXL 1.0. If false, unrecognized XL-format models will be treated as SDXL 0.9. The SDXL 1.0 specification requires ModelSpec architecture IDs, and any similar model lacking this ID is a 0.9 model, however, many custom XL model author have excluded this metadata. This means those models are technically SDXL 0.9 models, however it can be convenient to pretend they are 1.0 models instead. Note that enabling this will mislabel the official SDXL 0.9 model.	Если включено, нераспознанные модели формата XL считаются SDXL 1.0. Если выключено — SDXL 0.9. По спецификации SDXL 1.0 модель должна содержать ID архитектуры ModelSpec, и похожая модель без него формально относится к 0.9, но многие авторы пользовательских XL-моделей эти метаданные не указывают. Поэтому технически такие модели — SDXL 0.9, но иногда удобнее считать их 1.0. Учтите, что при включении официальная SDXL 0.9 будет помечена неверно.
If true, editing model metadata should write a '.swarm.json' file next to the model. If false, apply metadata to the model itself. Applying directly to the model is generally better, however the JSON file might be preferable if you have a very slow data drive, as it avoids rewriting the model content.	Если включено, при редактировании метаданных модели рядом с ней создаётся файл '.swarm.json'. Если выключено, метаданные записываются в сам файл модели. Обычно лучше записывать прямо в модель, но если диск очень медленный, JSON может быть удобнее, так как не нужно перезаписывать содержимое модели.
If true, image metadata will include a list of models with their hashes. This is useful for services like civitai to automatically link models. This will cause extra time to be taken when new hashes need to be loaded.	Если включено, в метаданные изображения добавляется список моделей с их хешами. Это полезно, чтобы сервисы вроде Civitai автоматически связывали модели. Если хеши нужно вычислить заново, это займёт дополнительное время.
How many kilobytes of blank spacer to include in model headers. This allows for future expansion of metadata without rewriting the entire model file. Defaults to 64 KiB. The average header length of a standard model is already between several hundred kilobytes to a few megabytes, so 64 KiB is not a major increase in space but is enough to fit major metadata changes including eg adding a small jpeg thumbnail.	Сколько килобайт пустого запаса оставлять в заголовке модели. Это позволяет позже дополнять метаданные, не перезаписывая весь файл модели. По умолчанию 64 КиБ. Средний заголовок обычной модели и так занимает от нескольких сотен килобайт до нескольких мегабайт, так что 64 КиБ — небольшая прибавка, но её хватает для крупных изменений метаданных, например добавления небольшой jpeg-миниатюры.
Special developmental debug tool: if true, always recheck model class when rescanning models. This ignores any saved architecture in the modelspec header. This is quite performance wasteful, and will undo user choices.	Специальный инструмент отладки для разработки: если включено, при каждом пересканировании моделей их класс определяется заново. Сохранённая архитектура из заголовка modelspec игнорируется. Это заметно тратит ресурсы и отменяет выбор пользователя.
How long any one part can be. Default is 40 characters.	Максимальная длина одной части. По умолчанию 40 символов.
If true, when including model name (or loras or etc), the path will skip the folder (ie filename only).	Если включено, при подстановке имени модели (или LoRA и т. п.) папка не указывается — только имя файла.
Settings related to output path building.	Настройки формирования пути сохранения.
# ===== Settings descriptions: user settings =====
What format to save images in. Default is '.png', but '.jpg' is recommended to save some filespace.	В каком формате сохранять изображения. По умолчанию '.png', но для экономии места рекомендуется '.jpg'.
Quality for JPEG and WEBP formats (1-100). Other formats are ignored. Default is 100, recommended 70-90.	Качество для форматов JPEG и WEBP (1–100). Для других форматов не используется. По умолчанию 100, рекомендуется 70–90.
Whether to store metadata into saved images. Defaults enabled.	Сохранять ли метаданные в файлы изображений. По умолчанию включено.
If not set to 'false', encodes metadata into the pixels of the image itself. This can bypass services that strip normal metadata. 'Alpha' uses the alpha channel. 'RGB' uses color channels. Alpha method Noticeably increases file size of PNG images, but not Webp. Webp and PNG are supported with the exception of lossy Webp with RGB stealth metadata. Currently SwarmUI cannot read stealth metadata.	Если не 'false', метаданные записываются прямо в пиксели изображения. Так их не удалят сервисы, которые стирают обычные метаданные. 'Alpha' использует альфа-канал, 'RGB' — цветовые каналы. Способ Alpha заметно увеличивает размер PNG, но не Webp. Поддерживаются Webp и PNG, кроме Webp с потерями и RGB-скрытых метаданных. Сейчас SwarmUI не умеет читать скрытые метаданные.
If set to non-0, adds DPI metadata to saved images. '72' is a good value for compatibility with some external software.	Если не 0, в сохранённые изображения добавляются метаданные DPI. '72' — хорошее значение для совместимости с некоторыми внешними программами.
If enabled, a '.swarm.json' file will be saved alongside images with the image metadata easily viewable. This can work even if saving in the image is disabled. Defaults disabled.	Если включено, рядом с изображениями сохраняется файл '.swarm.json' с метаданными в удобном для просмотра виде. Работает, даже если запись метаданных в само изображение выключена. По умолчанию выключено.
Images that are transient/temporary (not saved to file) generally are better off not being converted between image formats, or having metadata added. However, if you want to make the conversion and metadata apply anyway, you can enable this option. If you use 'Do Not Save' param frequently but manually save images, you may want this.	Временные изображения (не сохраняемые в файл) обычно лучше не конвертировать в другой формат и не дополнять метаданными. Но если вы всё же хотите, чтобы конвертация и метаданные применялись, включите эту опцию. Может пригодиться, если вы часто используете параметр 'Do Not Save', но сохраняете изображения вручную.
Settings related to saved file format.	Настройки формата сохраняемых файлов.
What language to display the UI in. Default is 'en' (English).	На каком языке показывать интерфейс. По умолчанию 'en' (английский).
What theme to use. Default is 'modern_dark'.	Какую тему использовать. По умолчанию 'modern_dark'.
If enabled, you can hold ALT and press left/right arrows to move 'tags' in a prompt - that is, your currently selected comma-separated section will be moved left or right relative to other comma-separated sections.	Если включено, можно удерживать ALT и нажимать стрелки влево/вправо, чтобы перемещать «теги» в промпте: выделенный фрагмент между запятыми сдвигается влево или вправо относительно соседних.
If enabled, when pressing delete on an image, ask if you're sure before doing that (bypass by holding shift). If unchecked, there won't be any check. Defaults enabled.	Если включено, при удалении изображения спрашивается подтверждение (удерживайте Shift, чтобы пропустить). Если выключено, подтверждения не будет. По умолчанию включено.
Comma-separated list of fields to display in the preset Details view. Use 'name' for the preset name, 'path' for the full preset path, 'description' for the description, or 'params' for the param list. If unset, will act as 'path,description,params'	Список полей через запятую, которые показывать в подробном виде пресетов. 'name' — имя пресета, 'path' — полный путь, 'description' — описание, 'params' — список параметров. Если не задано, используется 'path,description,params'.
If enabled, trigger phrases are copied with a trailing comma added. If disabled, trigger phrases are copied as-is without any trailing comma. This is useful when copying them to prompts.	Если включено, триггер-фразы копируются с запятой в конце. Если выключено — как есть, без запятой. Удобно при копировании в промпт.
If true, when you interrupt generation, any incomplete generations will be removed from the batch view. If false, they will linger in the batch view with an X mark indicated they were started but not finished. In both cases, they will not save to file.	Если включено, при прерывании генерации незавершённые результаты убираются из области текущих генераций. Если выключено, они остаются там с крестиком, означающим, что генерация началась, но не закончилась. В обоих случаях в файл они не сохраняются.
Pipe-separated list of partial error message bodies. If an error message contains any of these, it will not show in the main error popup box. This is to hide intentionally-induced errors, or errors that pop up frequently but you don't want to be annoyed about. For example, set this to 'Generation session interrupted.|Some Other Error.' if you frequently externally interrupt your own gens.	Список фрагментов сообщений об ошибках через вертикальную черту. Если сообщение об ошибке содержит любой из них, оно не появится в основном окне ошибок. Нужно, чтобы скрыть намеренно вызванные ошибки или частые ошибки, которые раздражают. Например, 'Generation session interrupted.|Some Other Error.', если вы часто сами прерываете свои генерации извне.
What to do when you delete an image that you are looking at in the UI: - Nothing: image view is closed / reset to empty - Next: move to the next image (right/down) - Previous: move to the previous image (left/up)	Что делать при удалении изображения, которое открыто в интерфейсе: Nothing — просмотр закрывается / очищается; Next — переход к следующему изображению (вправо/вниз); Previous — переход к предыдущему (влево/вверх).
If enabled, shifting to next/previous image (eg with arrow keys) in history or batch view, cycles at the ends (jumps from the start to the end or vice versa). If disabled, shifting will simply stop at the ends. If 'only arrow keys', cycling happens when you press the arrow keys, but not other actions (eg deleting an image will not cycle).	Если включено, переход к следующему/предыдущему изображению (например, стрелками) в истории или текущих генерациях зацикливается на краях (с начала переходит в конец и наоборот). Если выключено, на краях переход просто останавливается. 'only arrow keys' — зацикливание только при нажатии стрелок, но не при других действиях (например, удаление изображения не перейдёт по кругу).
How much to increase or decrease prompt weight when you hold Control and press the up/down arrow keys on selected text in a prompt box. Default is 0.1.	На сколько увеличивать или уменьшать вес в промпте при удержании Control и нажатии стрелок вверх/вниз на выделенном тексте. По умолчанию 0.1.
Max number of generation outputs to retain in the batch view. If you generate more than this number at a time, the oldest entries will be discarded from the batch view (but will remain in history). Default is 10000.	Максимальное число результатов, хранимых в области текущих генераций. Если за раз сгенерировано больше, самые старые убираются оттуда (но остаются в истории). По умолчанию 10000.
What resolution to use for the image input under the 'Refine Image' button. 'Image' uses the exact image size (rounded to fix the model). 'User Size' uses your specified resolution exactly. 'Image Aspect, User Size' retains the image's aspect ratio but adjusts to your set side length.	Какое разрешение использовать для изображения по кнопке 'Refine Image'. 'Image' — точный размер изображения (с округлением под модель). 'User Size' — точно заданное вами разрешение. 'Image Aspect, User Size' — пропорции изображения сохраняются, а размер подгоняется под заданную вами длину стороны.
How many images the history view should stop trying to load after.	После какого числа изображений история перестаёт пытаться загружать новые.
How many images the history view should scan server-side before deciding the list is sufficient for sorting or filtering.	Сколько изображений история просматривает на сервере, прежде чем решить, что списка достаточно для сортировки или фильтрации.
If true, Image History text filter will query the server (up to MaxImagesScanned) to find more results. If false, only images already loaded in the browser are filtered.	Если включено, текстовый фильтр истории изображений обращается к серверу (до MaxImagesScanned), чтобы найти больше результатов. Если выключено, фильтруются только уже загруженные в браузер изображения.
If true, the Image History view will cache small preview thumbnails of images. This should make things run faster. You can turn it off if you don't want that.	Если включено, история изображений кэширует маленькие миниатюры. Это должно ускорить работу. Можно выключить, если это не нужно.
Settings related to image history.	Настройки истории изображений.
If enabled, batch size will be reset to 1 when parameters are loaded. This can prevent accidents that might thrash your GPU or cause compatibility issues, especially for example when importing a comfy workflow. You can still set the batch size at will in the GUI.	Если включено, при загрузке параметров Batch Size сбрасывается на 1. Это предотвращает случайности, которые могут перегрузить видеокарту или вызвать проблемы совместимости, особенно, например, при импорте воркфлоу Comfy. В интерфейсе Batch Size по-прежнему можно менять как угодно.
How long to remember your last parameters for, in hours, inside browser cookies. Default is 6 hours (long enough that you can close+reopen and get same params, but short enough that if you close for the day and come back you get a fresh UI).	Сколько часов помнить последние параметры в cookie браузера. По умолчанию 6 часов (достаточно, чтобы закрыть и снова открыть с теми же параметрами, но если закрыть на день, при возвращении интерфейс будет «свежим»).
The format for parameter hints to display as. Default is 'BUTTON'.	В каком виде показывать подсказки к параметрам. По умолчанию 'BUTTON'.
The delay, in seconds, for parameter hints when 'HOVER_DELAY' is selected.	Задержка в секундах перед показом подсказки к параметру, если выбран 'HOVER_DELAY'.
How many lines of text to display in the standard prompt box before cutting off to a scroll bar. Actual size in practice tends to be a few lines shorter due to browser and font variations. Default is 10.	Сколько строк текста показывать в обычном поле промпта, прежде чем появится полоса прокрутки. На практике из-за различий браузеров и шрифтов помещается на несколько строк меньше. По умолчанию 10.
Settings related to generation parameter inputs.	Настройки полей параметров генерации.
If true, images in the main center area will always grow to better fill the screen.	Если включено, изображения в центральной области всегда увеличиваются, чтобы лучше заполнить экран.
If true, when 'Auto Swap To Images' is enabled, and you have FullView open, the FullView will also be swapped. If false, the FullView will not change.	Если включено и работает 'Auto Swap To Images', при открытом полноэкранном просмотре он тоже будет переключаться на новое изображение. Если выключено, полноэкранный просмотр не меняется.
Comma-separated list of parameters to exclude from 'Reuse Parameters'. For example, set 'model' to not copy the model, or 'model,refinermodel,videomodel' to really never copy any models.	Список параметров через запятую, которые не переносятся при 'Reuse Parameters'. Например, 'model' — не копировать модель, а 'model,refinermodel,videomodel' — никогда не копировать никакие модели.
How to format image metadata on the Generate tab when looking at an image. 'below' means put the metadata below the image. 'side' means put the image in a vertical column to the side. 'auto' means switch to whichever fits better depending on the page width. Default is 'auto'.	Как располагать метаданные изображения на вкладке Generate. 'below' — под изображением. 'side' — сбоку, в вертикальной колонке. 'auto' — выбирать то, что лучше подходит по ширине страницы. По умолчанию 'auto'.
If enabled, the Interpreted Prompt is shown above the Original Prompt in image metadata. If disabled, Original Prompt is shown first. Only does anything if the prompt was interpreted (eg a wildcard is used).	Если включено, в метаданных изображения промпт после подстановки показывается выше исходного. Если выключено, сначала идёт исходный промпт. Действует, только если промпт был обработан (например, использовался вайлдкард).
If enabled, metadata will be hidden in the image Full View by default. If disabled, metadata will be shown by default. You zoom still zoom in or out to show or hide the metadata at any time as usual.	Если включено, в полноэкранном просмотре метаданные по умолчанию скрыты. Если выключено — показаны. Как обычно, их можно в любой момент показать или скрыть.
Settings related to viewing generated media.	Настройки просмотра сгенерированных файлов.
When generating live previews (ie the turbo preview system, not normal generation previews after you've hit the Generate button), this is how many simultaneous generation requests can be waiting at one time.	При генерации живых превью (система turbo-превью, а не обычные превью после нажатия Generate) — сколько запросов генерации может одновременно ждать.
If true, hitting enter while in the prompt box starts generation. If false, hitting enter will insert a newline.	Если включено, Enter в поле промпта запускает генерацию. Если выключено, Enter вставляет перенос строки.
Delay, in seconds, between Generate Forever updates. If the delay hits and a generation is still waiting, it will be skipped. Default is 0.1 seconds.	Задержка в секундах между обновлениями Generate Forever. Если время пришло, а генерация ещё ждёт, обновление пропускается. По умолчанию 0.1 секунды.
Number of generations that Generate Forever should always keep queued up when enabled. Useful when using multiple backends to keep them all busy.	Сколько генераций Generate Forever всегда держит в очереди, когда включён. Полезно при нескольких бэкендах, чтобы все были загружены.
Settings related to generation controls.	Настройки управления генерацией.
Settings related to the user interface, entirely contained to the frontend.	Настройки интерфейса, относящиеся только к клиентской части.
Whether LoRAs can be added to a generation multiple times. If false, the firstmost usage of a LoRA will be kept and others will be discarded.	Можно ли добавлять одну LoRA в генерацию несколько раз. Если выключено, остаётся первое использование LoRA, остальные отбрасываются.
If enabled, Comfy and some Auto1111 prompt syntaxes such as (word:1.5), [a|b], and [from:to:when] are auto-converted to Swarm tags (, , ). If disabled, only Swarm syntax is parsed.	Если включено, синтаксис промптов Comfy и частично Auto1111, например (word:1.5), [a|b] и [from:to:when], автоматически преобразуется в теги Swarm. Если выключено, разбирается только синтаксис Swarm.
Settings related to the parsing of generation parameters.	Настройки разбора параметров генерации.
Whether your image output files save to server data drive or not. Disabling this can make some systems misbehave, and makes the Image History do nothing.	Сохранять ли файлы результатов на диск сервера. Отключение может вызвать странное поведение в некоторых системах, и история изображений перестанет работать.
If enabled, folders will be discarded from starred image paths. If disabled, entire original image path will be replicated beneath the star folder.	Если включено, при переносе в избранное папки из пути изображения отбрасываются. Если выключено, весь исходный путь изображения повторяется внутри папки избранного.
What VAE to use with SDXL models by default. Use 'None' to use the one in the model.	Какой VAE по умолчанию использовать с моделями SDXL. 'None' — использовать встроенный в модель.
What VAE to use with SDv1 models by default. Use 'None' to use the one in the model.	Какой VAE по умолчанию использовать с моделями SDv1. 'None' — использовать встроенный в модель.
What VAE to use with SVD (Video) models by default. Use 'None' to use the one in the model. This should normally be an SDv1 VAE.	Какой VAE по умолчанию использовать с моделями SVD (видео). 'None' — использовать встроенный в модель. Обычно это должен быть VAE от SDv1.
What VAE to use with Flux models by default.	Какой VAE по умолчанию использовать с моделями Flux.
What VAE to use with Flux2 models by default.	Какой VAE по умолчанию использовать с моделями Flux2.
What VAE to use with SD3 models by default.	Какой VAE по умолчанию использовать с моделями SD3.
What VAE to use with Mochi Text2Video models by default.	Какой VAE по умолчанию использовать с моделями Mochi «текст в видео».
What VAE to use with Qwen Image models by default.	Какой VAE по умолчанию использовать с моделями Qwen Image.
What VAE to use with Qwen Image 2.1 models by default.	Какой VAE по умолчанию использовать с моделями Qwen Image 2.1.
What VAE to use with MiniMax H3 models by default (the video VAE, not audio).	Какой VAE по умолчанию использовать с моделями MiniMax H3 (видео-VAE, не аудио).
Options to override default VAEs with.	Настройки замены VAE по умолчанию.
Set to a number above 1 to allow generations of multiple images to automatically generate square mini-grids when they're done.	Значение больше 1 — при генерации нескольких изображений по завершении автоматически создаётся квадратная мини-сетка.
When a video is played, what should be done with the audio?	Что делать со звуком при воспроизведении видео?
Settings related to audio.	Настройки звука.
Settings related to autocompletions.	Настройки автодополнения.
If true, the auto-completion will escape parentheses with backslashes to prevent parsing errors. Does nothing if ParseAlternativePromptSyntaxes is disabled.	Если включено, автодополнение экранирует скобки обратной косой чертой, чтобы избежать ошибок разбора. Не действует, если выключен ParseAlternativePromptSyntaxes.
Optional suffix to append to autocompletes, eg ', ' to append commas.	Необязательный суффикс, добавляемый к автодополнению, например ', ' — добавлять запятую.
How to match and list results. 'Contains' lists any match that contains your current text 'StartsWith' only lists matches that start with your current text 'Bucketed' shows StartsWith matches first, and Contains matches after.	Как искать и показывать варианты. 'Contains' — все варианты, содержащие введённый текст. 'StartsWith' — только варианты, начинающиеся с введённого текста. 'Bucketed' — сначала совпадения с начала, затем совпадения по содержанию.
How to sort the results. 'Active' sorts shortest tags first, then alphabetically after. 'Alphabetical' sorts results alphabetically. 'Frequency' sorts results by how popular the tag is (for tag CSVs). 'None' uses whatever the source list's order is.	Как сортировать результаты. 'Active' — сначала самые короткие теги, затем по алфавиту. 'Alphabetical' — по алфавиту. 'Frequency' — по популярности тега (для CSV с тегами). 'None' — порядок исходного списка.
If your completion list is booru tags, use this to optionally alter how spaces/underscores are handled. Select 'None' to just use what's in the file, 'Spaces' to replace underscores to spaces, or 'Underscores' to replace spaces to underscores.	Если список автодополнения — теги booru, здесь можно изменить обработку пробелов и подчёркиваний. 'None' — как в файле, 'Spaces' — заменять подчёркивания пробелами, 'Underscores' — заменять пробелы подчёркиваниями.
Optionally specify a (raw HTML) welcome message here. If specified, will override the automatic welcome messages.	Необязательно: своё приветственное сообщение (HTML). Если задано, заменяет автоматические приветствия.
Optionally specify a (raw HTML) welcome message here. If specified, will be added to the standard welcome message.	Необязательно: дополнительное приветственное сообщение (HTML). Если задано, добавляется к стандартному приветствию.
Animated previews make the image history nicer when you've generated videos, but may negatively impact performance. If having image history loaded with videos generated is negatively affecting your experience, disable this checkbox. After editing this setting, use the Reset Image Metadata button in the Utilities tab.	Анимированные превью делают историю красивее, если вы генерируете видео, но могут снижать производительность. Если загруженная история с видео мешает работе, снимите эту галочку. После изменения настройки нажмите Reset Image Metadata во вкладке Utilities.
Webhook to call (JSON POST) when queues are starting up from idle. Leave empty to disable any webhook. Call must return before the first generation starts.	Вебхук (JSON POST), вызываемый, когда очереди начинают работу после простоя. Пусто — вебхук отключён. Вызов должен завершиться до начала первой генерации.
If you want to send additional data with the queue start webhook, you can specify it here. This should be a JSON object, eg '{"key": "value"}'. If left blank, an empty JSON post (ie '{}') will be used.	Если нужно отправить дополнительные данные с вебхуком начала очереди, укажите их здесь. Это должен быть JSON-объект, например '{"key": "value"}'. Если пусто, отправляется пустой JSON ('{}').
Webhook to call (JSON POST) when all queues are done and the server is going idle. Leave empty to disable any webhook. Call must return before queuing may restart.	Вебхук (JSON POST), вызываемый, когда все очереди завершены и сервер переходит в простой. Пусто — вебхук отключён. Вызов должен завершиться, прежде чем очередь сможет начаться снова.
If you want to send additional data with the queue end webhook, you can specify it here. This should be a JSON object, eg '{"key": "value"}'. If left blank, an empty JSON post (ie '{}') will be used.	Если нужно отправить дополнительные данные с вебхуком конца очереди, укажите их здесь. Это должен быть JSON-объект, например '{"key": "value"}'. Если пусто, отправляется пустой JSON ('{}').
Webhook to call (JSON POST) after every generation. Leave empty to disable any webhook. Currently runs async, does not delay gen completion.	Вебхук (JSON POST), вызываемый после каждой генерации. Пусто — вебхук отключён. Сейчас выполняется асинхронно и не задерживает завершение генерации.
Webhook to call (JSON POST) after gens that set Swarm internal param 'Webook' as 'Manual' or 'Manual At End'. Leave empty to disable any webhook. Currently runs async, does not delay gen completion.	Вебхук (JSON POST), вызываемый после генераций, где служебный параметр Swarm 'Webhook' установлен в 'Manual' или 'Manual At End'. Пусто — вебхук отключён. Сейчас выполняется асинхронно и не задерживает завершение генерации.
Webhook to call (JSON POST) when the server is has started. Leave empty to disable any webhook.	Вебхук (JSON POST), вызываемый при запуске сервера. Пусто — вебхук отключён.
If you want to send additional data with the 'server start' webhook, you can specify it here. This should be a JSON object, eg '{"key": "value"}'. If left blank, an empty JSON post (ie '{}') will be used.	Если нужно отправить дополнительные данные с вебхуком запуска сервера, укажите их здесь. Это должен быть JSON-объект, например '{"key": "value"}'. Если пусто, отправляется пустой JSON ('{}').
Webhook to call (JSON POST) when the server is about to shutdown. Leave empty to disable any webhook. Shutdown does not happen until the webhook completes.	Вебхук (JSON POST), вызываемый перед выключением сервера. Пусто — вебхук отключён. Выключение не произойдёт, пока вебхук не завершится.
If you want to send additional data with the 'server shutdown' webhook, you can specify it here. This should be a JSON object, eg '{"key": "value"}'. If left blank, an empty JSON post (ie '{}') will be used.	Если нужно отправить дополнительные данные с вебхуком выключения сервера, укажите их здесь. Это должен быть JSON-объект, например '{"key": "value"}'. Если пусто, отправляется пустой JSON ('{}').
How long to wait (in seconds) after all queues are done before sending the queue end webhook. This is useful to prevent rapid start+end calls.	Сколько секунд ждать после завершения всех очередей, прежде чем отправить вебхук конца очереди. Помогает избежать частых вызовов «начало + конец» подряд.
UI	Интерфейс
ImageFormat	Формат изображения
Parameters	Параметры
# ===== Added: buttons / tabs / status bar =====
Comfy Workflow	Comfy-воркфлоу
Prompt Studio	Студия промптов
Model Chain	Цепочка моделей
Sampler Chain	Связки сэмплеров
Edit Image	Редактировать изображение
Use As Image Prompt	Использовать как промпт-изображение
Upscale 2x	Увеличить 2x
View In History	Показать в истории
More	Ещё
More ⮟	Ещё ⮟
No backends present. You must configure backends in the Backends section of the Server tab before you can continue.	Нет ни одного бэкенда. Настройте бэкенды в разделе Backends на вкладке Server, прежде чем продолжить.
All backends are disabled. You must enable backends in the Backends section of the Server tab before you can continue.	Все бэкенды выключены. Включите бэкенды в разделе Backends на вкладке Server, прежде чем продолжить.
Some backends are ready, but others are still loading...	Часть бэкендов готова, остальные ещё загружаются...
Some backends are disabled. Please enable or configure them to continue.	Некоторые бэкенды выключены. Включите или настройте их, чтобы продолжить.
All backends are idle. Cannot generate until at least one backend is running.	Все бэкенды простаивают. Генерация невозможна, пока не запущен хотя бы один бэкенд.
Please download a model, or go to the	Скачайте модель или перейдите на
to set your models folder.	чтобы указать папку с моделями.
Please select a model in the	Выберите модель на
tab below to get started.	вкладке ниже, чтобы начать.
TensorRT support is not yet installed. You must install it to continue.	Поддержка TensorRT ещё не установлена. Установите её, чтобы продолжить.
Load Now	Загрузить сейчас
Base model	Базовая модель
# ===== Welcome message fragments (text nodes split by <b>/<a>) =====
Welcome to	Добро пожаловать в
Join the SwarmUI	Присоединяйтесь к SwarmUI в
official Discord!	официальном Discord!
Love SwarmUI? You can support development on	Нравится SwarmUI? Поддержать разработку можно на
Patreon!	Patreon!
Type your prompt below and hit Generate!	Введите промпт ниже и нажмите Generate!
you can drag and drop images onto the prompt box to use them as an Image Prompt (eg Edit models, Flux Redux, IP-Adapter, ...).	изображения можно перетаскивать прямо в поле промпта, чтобы использовать их как промпт-изображение (например, для Edit-моделей, Flux Redux, IP-Adapter и т. п.).
you can create multiple variations of one image by locking in your seed, then enabling the	можно сделать несколько вариаций одного изображения: зафиксируйте сид, а затем включите параметр
parameter.	.
Lock in a seed, then right click the	Зафиксируйте сид, затем щёлкните правой кнопкой по кнопке
button and select 'Generate Previews'.	и выберите «Generate Previews».
If you add a	Если добавить
and name it exactly	и назвать его точно
, that preset will automatically be used for previews (Turbo models, eg LCM, Schnell, etc. recommended in the preset for speed).	, этот пресет будет автоматически применяться для предпросмотров (для скорости в нём рекомендуются Turbo-модели, например LCM, Schnell и т. п.).
Head to the	Откройте
tab below and select the	вкладку ниже и выберите инструмент
tool.	.
You can create a	Можно создать
and that preset will automatically be used to load your default params when you launch Swarm.	— и этот пресет будет автоматически загружать ваши параметры по умолчанию при запуске Swarm.
Check the	Загляните на вкладку
tab for debug logs, system resource usage, etc.	— там отладочные логи, загрузка ресурсов системы и т. п.
Go to the '	Откройте вкладку «
' tab and click '	» и нажмите «
' to get the latest version. There's also a '	», чтобы получить последнюю версию. Там же есть настройка «
' option to always pull dev updates.	», чтобы всегда получать dev-обновления.
Release notes (2026-02-06): Check out the	Список изменений (2026-02-06): посмотрите

# ===== GB-88: third-party extension strings and prompt tools =====
MagicPrompt	MagicPrompt (улучшение промптов)
Wildcard Importer	Импорт шаблонов (wildcards)
Splat Viewer	Просмотр сплатов (3D)
Image Search	Поиск изображений
Fast History	Быстрая история
Quarry	Quarry (база промптов)
UniversalTab	UniversalTab (встраиваемые вкладки)
OllamaVision	OllamaVision (анализ изображений)
Root	Корень
Side By Side Original	Оригинал рядом
32x Resolutions	Разрешения, кратные 32
Optimal @ 20 Steps	Оптимально при 20 шагах
Install Sol-Attn (Triton) Nodes	Установить узлы Sol-Attn (Triton)
Install Spectrum MiniMax H3 Nodes	Установить узлы Spectrum для MiniMax H3
Install APG_ImYourCFGNow	Установить APG_ImYourCFGNow
Install ReActor	Установить ReActor
Install SkimmedCFG	Установить SkimmedCFG
Install DAAM ComfyUI Support	Установить поддержку DAAM для ComfyUI
Install Dynamic Thresholding	Установить Dynamic Thresholding
Install Text Decensor	Установить Text Decensor
Install RTX Video (VSR + TrueHDR)	Установить RTX Video (VSR + TrueHDR)
Install SeedVR2 Upscaler Node	Установить узел SeedVR2 Upscaler
Install SeedVR2 Image Upscaler Node	Установить узел SeedVR2 Image Upscaler
Reset Spectrum to Defaults	Сбросить Spectrum по умолчанию
Install TIPO	Установить TIPO
Apply to current prompt	Применить к текущему промпту
Enhance Prompt	Улучшить промпт
Magic Vision	Описать изображение
PE Enhance	Улучшить промпт (PE)
Enhance the prompt.	Улучшить промпт с помощью Prompt Enhancer: переписывает текст в поле промпта на месте, без генерации. Работает через встроенный GenerateText в ComfyUI и текстовый энкодер модели, без внешнего сервиса.
Undo enhancement (Ctrl+Z).	Отменить улучшение промпта (Ctrl+Z).
Feature Settings	Настройки функций
MagicPrompt Vision	MagicPrompt: зрение
Auto Caption	Автоподпись
Drag and drop an image here	Перетащите изображение сюда
or click Upload button	или нажмите кнопку загрузки
MagicPrompt Chat	Чат MagicPrompt
Unload Models After Response (Ollama Only)	Выгружать модели после ответа (только Ollama)
Chat Mode:	Режим чата:
Chat	Чат
Vision	Зрение
Caption	Подписать
Send To Prompt	Отправить в промпт
Settings	Настройки
Drop a single image here	Перетащите сюда одно изображение
or click Browse to select	или нажмите «Обзор», чтобы выбрать
Browse	Обзор
No image selected.	Изображение не выбрано.
Generate Splat	Создать сплат
Generate 3D Asset	Создать 3D-объект
Camera	Камера
Camera Position	Положение камеры
Look At	Точка взгляда
Invert orbital controls	Инвертировать вращение камеры
Reset Camera	Сбросить камеру
Export Canvas	Экспорт холста
3D Assets	3D-объекты
No 3D assets generated yet.	3D-объекты ещё не созданы.
Input Image	Исходное изображение
Current destination folder:	Текущая папка назначения:
Drop files here or click to select:	Перетащите файлы сюда или нажмите, чтобы выбрать:
Save as	Сохранить как
Process Wildcards	Обработать вайлдкарды
Processing History	История обработки
No processing history available.	Истории обработки пока нет.
Collection Name	Название коллекции
Try Again?	Попробовать снова?
Manual Download	Ручная загрузка
Purpose:	Назначение:
Allowed files:	Допустимые файлы:
Anything else:	Всё остальное:
Paste	Вставить
Folder	Папка
Root Folder	Корневая папка
Destination	Назначение
Downloads	Загрузки
Show completed	Показывать завершённые
Model Browser	Браузер моделей
Sources:	Источники:
Recommended:	Рекомендуемые:
Gated models:	Модели с ограниченным доступом:
Recommended Models	Рекомендуемые модели
Hide	Скрыть
Image Model Support	Поддержка моделей изображений
Video Model Support	Поддержка моделей видео
Audio Model Support	Поддержка моделей аудио
Image Models	Модели изображений
Video Models	Модели видео
Audio Models	Модели аудио
Browse Models	Обзор моделей
Source	Источник
Search	Поиск
Filters	Фильтры
Prev	Назад
Search Hartsy...	Поиск на Hartsy...
LLM Toys	LLM-инструменты
Enhance	Улучшить
Connect to Ollama	Подключиться к Ollama
Model Settings	Настройки модели
Configure User Prompt	Настроить пользовательский промпт
Click to paste with CTRL+V	Нажмите, чтобы вставить через CTRL+V
Upload Image File	Загрузить файл изображения
ANALYZE IMAGE	АНАЛИЗ ИЗОБРАЖЕНИЯ
Analysis History	История анализа
Clear History	Очистить историю
(Missing)	(нет)
(No description provided)	(описание не указано)
Search...	Поиск...
Auto Segment Refinement	Автоматическая доработка области
Regional Prompt	Региональный промпт
Add Temporary Image/Video/Audio	Добавить временное изображение/видео/аудио
Select or Upload Image/Video/Audio	Выбрать или загрузить изображение/видео/аудио
Other...	Другое...
Add some other prompt syntax (that doesn't have its own menu)	Другие теги синтаксиса промпта: вставляет «<» и открывает список подсказок (<wildcard>, <random>, <lora> и т. д.).
Prompt tools: segment refinement, regional prompt, image inputs, prompt syntax	Инструменты промпта: доработка области, региональный промпт, входные изображения, синтаксис промпта
Search your image history	Поиск по истории изображений
Search folders	Папки поиска
Rescan history	Пересканировать историю
Image Search needs Quarry's Lance reader. Open the Quarry tab and install requirements, then come back.	Для поиска изображений нужен модуль чтения Lance из Quarry. Откройте вкладку Quarry, установите зависимости и вернитесь сюда.
All folders	Все папки
★ Starred	★ Избранное
Cache All Thumbs	Кэшировать все миниатюры
No media files in this folder.	В этой папке нет медиафайлов.
Search EXIF, prompt, model, lora, sampler, seed...	Поиск по EXIF, промпту, модели, LoRA, сэмплеру, сиду...
⬇ Install Requirements	⬇ Установить зависимости
Failed to load ComfyUI Workflow backend. The server may still be loading.	Не удалось загрузить бэкенд ComfyUI Workflow. Возможно, сервер ещё загружается.
Chat Mode: Have a conversation, ask questions, or get assistance with any topic...	Режим чата: беседуйте, задавайте вопросы или попросите помощи по любой теме...
Vision Mode: Ask questions about the uploaded image or request detailed analysis...	Режим зрения: задавайте вопросы о загруженном изображении или попросите подробный анализ...
Prompt Mode: Describe your image idea and get an enhanced, detailed prompt for generation...	Режим промпта: опишите идею изображения и получите улучшенный, подробный промпт для генерации...
Select a splat from the list, or click “Generate 3D Splat” on an image in the Generate tab.	Выберите сплат из списка или нажмите «Generate 3D Splat» на изображении во вкладке Generate.
Download a model from a direct URL into Swarm's model folders.	Скачать модель по прямой ссылке в папки моделей Swarm.
CivitAI, Hugging Face and Hartsy links load their details automatically.	Для ссылок CivitAI, Hugging Face и Hartsy сведения о модели подгружаются автоматически.
Must be a direct download URL, not the HTML page around it.	Нужна прямая ссылка на скачивание, а не HTML-страница вокруг неё.
Search Hartsy, CivitAI or Hugging Face, each with its own filters.	Поиск по Hartsy, CivitAI или Hugging Face, у каждого свои фильтры.
The panel below tracks the models the SwarmUI docs recommend.	Панель ниже показывает модели, которые рекомендует документация SwarmUI.
Pick a result to load its URL into the manual downloader on the left.	Выберите результат, чтобы подставить его ссылку в ручной загрузчик слева.
If a download is refused, the error says which provider refused it and why; add that provider's API key in User Settings.	Если в загрузке отказано, в ошибке указано, какой провайдер отказал и почему; добавьте API-ключ этого провайдера в пользовательских настройках.
Models recommended in the SwarmUI docs. Pick a version from the dropdown then hit Download to load it into the manual downloader.	Модели, рекомендованные в документации SwarmUI. Выберите версию в списке и нажмите Download, чтобы подставить её в ручной загрузчик.
docs for more details.	— подробности в документации.
, and	, и
Show 19 more	Показать ещё 19
Show 4 more	Показать ещё 4
Show 2 more	Показать ещё 2
User accounts are not enabled. You are the local default user.	Учётные записи пользователей не включены. Вы — локальный пользователь по умолчанию.
not set	не задано
OpenAI API (Local)	OpenAI API (локальный)
Test connection	Проверить соединение
Remove saved key	Удалить сохранённый ключ
No API key saved.	API-ключ не сохранён.
(leave blank to keep the saved key)	(оставьте пустым, чтобы сохранить текущий ключ)
OpenAI-compatible API base URL (including /v1):	Базовый URL OpenAI-совместимого API (включая /v1):
API key (stored on the server, never sent back to the browser):	API-ключ (хранится на сервере и никогда не передаётся обратно в браузер):
IntuitiveLLM (prompt enhancement)	IntuitiveLLM (улучшение промптов)
DotNET 10 Missing	Отсутствует DotNET 10
You do not seem to have DotNET 10 installed - this will be required in a future version of SwarmUI.	Похоже, у вас не установлен DotNET 10 — он понадобится в будущей версии SwarmUI.
Please install DotNET SDK 10.0 from	Установите DotNET SDK 10.0 с сайта
Active Sessions	Активные сессии
Current Gens	Текущие генерации
Checking for updates...	Проверка обновлений...
Owner	Владелец
Admin	Администратор
PowerUser	Опытный пользователь
Guest	Гость
Smart ComfyUI Paths:	Умные пути ComfyUI:
Auto-Scan Folders	Автосканирование папок
SwarmUI uses the first folder in each list for model auto-downloads. Click "Save" below after applying.	SwarmUI использует первую папку в каждом списке для автозагрузки моделей. После применения нажмите «Save» ниже.
Default settings for users (unless the user modifies them, if so permitted).	Настройки по умолчанию для пользователей (если пользователь не изменил их сам, когда это разрешено).
(NOTE: Usually, don't edit this. Go to the 'User' tab to edit your User-Settings).	(Примечание: обычно это не редактируют. Свои пользовательские настройки меняйте во вкладке «User».)
Local Extension	Локальное расширение
Community	Сообщество
Adds support for CodeFormer FaceRestore and ReActor.	Добавляет поддержку восстановления лиц CodeFormer и ReActor.
Adds support for WaifuDiffusion-V-EDM sampling.	Добавляет поддержку сэмплинга WaifuDiffusion-V-EDM.
Provides LLM (language model) usage inside SwarmUI to enhance your prompts.	Позволяет использовать LLM (языковые модели) внутри SwarmUI для улучшения промптов.
Lets you embed iframes of other webservices into subtabs in SwarmUI.	Позволяет встраивать другие веб-сервисы через iframe во вложенные вкладки SwarmUI.
Integration with commercial image/video generation APIs (OpenAI, BFL, Ideogram, Grok, Google, Fal.ai).	Интеграция с коммерческими API генерации изображений и видео (OpenAI, BFL, Ideogram, Grok, Google, Fal.ai).
Runs generations on RunPod and Vast.ai cloud GPUs (serverless or pods/instances), starting and stopping them on demand.	Запускает генерации на облачных GPU RunPod и Vast.ai (serverless или поды/инстансы), включая и выключая их по мере необходимости.
Adds a model browser to Utilities > Model Downloader to search, preview, and download models from CivitAI, Hugging Face, and Hartsy.	Добавляет браузер моделей в Utilities > Model Downloader для поиска, предпросмотра и скачивания моделей с CivitAI, Hugging Face и Hartsy.
Saves your whole Generate tab as named workspaces (every parameter, toggle, and active preset) that you can switch between in one click.	Сохраняет всю вкладку Generate как именованные рабочие пространства (все параметры, переключатели и активный пресет), между которыми можно переключаться одним кликом.
Lets you import Wildcards from Auto1111-extension-syntax (SD Dynamic Prompts) YAML cards into Swarm's standardizable format.	Позволяет импортировать вайлдкарды из YAML-карточек в синтаксисе расширения Auto1111 (SD Dynamic Prompts) в стандартный формат Swarm.
Adds support for a variety of useful post-processing techniques - LUTs, film grain, vignette, blur, and more. Updated and replaced to a new repo March 2026.	Добавляет набор полезных приёмов постобработки: LUT, зерно плёнки, виньетку, размытие и другое. Обновлено и перенесено в новый репозиторий в марте 2026.
Adds support for SkimmedCFG anti-burn allowing much higher CFG scales.	Добавляет SkimmedCFG — защиту от «пережога», позволяющую использовать гораздо более высокие значения CFG.
Adds support for SLG (SD3.5M trick, also for MOSS Image) and STG (LTX-Video trick) as a parameter group.	Добавляет группу параметров для SLG (приём для SD3.5M, также для MOSS Image) и STG (приём для LTX-Video).
Provides a frontend to connect to Ollama, OpenAI, or OpenRouter for image analysis using vision LLM models.	Интерфейс для подключения к Ollama, OpenAI или OpenRouter для анализа изображений с помощью LLM со зрением.
Adds support for Adaptive Projected Guidance, retain the quality-boosting advantages of CFG while enabling the use of higher guidance scales without oversaturation.	Добавляет Adaptive Projected Guidance: сохраняет прирост качества от CFG и позволяет использовать более высокие значения guidance без перенасыщения.
A simple SwarmUI extension that adds parameters for the Kohya Deep Shrink / PatchModelAddDownscale node to the generate tab (SDXL resolution trick).	Простое расширение SwarmUI, добавляющее во вкладку генерации параметры узла Kohya Deep Shrink / PatchModelAddDownscale (приём для разрешения SDXL).
Adds a parameter to enable the "MaHiRo" experimental sampling method.	Добавляет параметр для включения экспериментального метода сэмплинга «MaHiRo».
Adds a parameter group for TIPO (anime tag prompt gen).	Добавляет группу параметров TIPO (генерация промптов из аниме-тегов).
Adds a parameter group for Negpip (allows for the use of negative weights in positive prompt, works even in non-CFG models).	Добавляет группу параметров NegPip (позволяет использовать отрицательные веса в позитивном промпте, работает даже в моделях без CFG).
Provides cross-attention heatmap visualization for Stable Diffusion models.	Показывает тепловые карты cross-attention для моделей Stable Diffusion.
Adds parameters to save the first and/or last frame of generated video.	Добавляет параметры для сохранения первого и/или последнего кадра сгенерированного видео.
Adds support for using reflect padding mode in VAEs, fixing artifacts in the edges of images generated using a VAE trained with reflect padding, notably EQVAE.	Добавляет режим reflect-паддинга для VAE, устраняя артефакты по краям изображений при использовании VAE, обученного с reflect-паддингом, например EQVAE.
Adds a variety of high-quality themes to SwarmUI	Добавляет в SwarmUI набор качественных тем оформления.
Adds a new tool UI to browse clickable Danbooru tags to build your prompt. Appears under Tools tab dropdown.	Добавляет инструмент для сборки промпта из кликабельных тегов Danbooru. Появляется в выпадающем списке вкладки Tools.
Adds SeedVR2 AI upscaler with auto VRAM detection, quality presets, and 2-step upscaling for reduced artifacts.	Добавляет ИИ-апскейлер SeedVR2 с автоопределением VRAM, пресетами качества и двухшаговым апскейлом для уменьшения артефактов.
Edit an image in the refiner stage (with Edit models like Flux2), allowing you to generate and edit in a single generation.	Редактирует изображение на этапе рефайнера (моделями редактирования вроде Flux2), позволяя сгенерировать и отредактировать за один запуск.
Adds potentially-breaking power tools for obscure special cases. Most users should not install this.	Добавляет мощные инструменты для редких особых случаев, которые могут что-то сломать. Большинству пользователей устанавливать не нужно.
Allows sending model download URLs directly to the SwarmUI Model Downloader page from a "Send to SwarmUI" right-click menu item in Chrome Web Browser. See README for instructions on installing the Chrome extension.	Позволяет отправлять ссылки на скачивание моделей прямо на страницу Model Downloader в SwarmUI через пункт «Send to SwarmUI» в контекстном меню Chrome. Инструкция по установке расширения Chrome — в README.
Allows adding multiple video stages to your workflows, as well as automatically using generate audio.	Позволяет добавлять несколько видеоэтапов в воркфлоу и автоматически использовать сгенерированное аудио.
More advanced AceStep 1.5 text-to-audio support for SwarmUI. Works in tandem with the VideoStages to use AceStep audio in LTX2 videos.	Более продвинутая поддержка text-to-audio AceStep 1.5 для SwarmUI. Работает вместе с VideoStages, чтобы использовать аудио AceStep в видео LTX2.
Changes the appearance of the trigger phrase copy button.	Меняет внешний вид кнопки копирования триггер-фразы.
Adds the Epsilon Scaling node from ComfyUI to SwarmUI as a parameter in the Advanced Sampling group.	Добавляет узел Epsilon Scaling из ComfyUI в SwarmUI как параметр в группе Advanced Sampling.
Prompt database engine, like wildcards with much more advanced power-user features, supporting Parquet/CSV/JSON/LanceDB datasets, dynamic filters, and more.	Движок базы промптов — как вайлдкарды, но с гораздо более мощными функциями: датасеты Parquet/CSV/JSON/LanceDB, динамические фильтры и другое.
Turns images into 3D Gaussian Splats directly inside the browser.	Превращает изображения в 3D Gaussian Splats прямо в браузере.
Adds support for an alternate sampling acceleration technique called 'Spectrum'.	Добавляет поддержку альтернативного метода ускорения сэмплинга под названием «Spectrum».
Adds automatic image tagging using booru-style taggers.	Добавляет автоматическое тегирование изображений с помощью теггеров в стиле booru.
Attention and speedup options for the MiniMax H3 video model - a built-in window-attention node, plus optional support for the Sol-Attn and Spectrum custom nodes.	Настройки внимания и ускорения для видеомодели MiniMax H3: встроенный узел оконного внимания и опциональная поддержка сторонних узлов Sol-Attn и Spectrum.
Adds RTX Video (NVIDIA AI video super resolution + SDR-to-HDR) parameters for image and video outputs.	Добавляет параметры RTX Video (ИИ-суперразрешение видео NVIDIA + преобразование SDR в HDR) для изображений и видео.
Easy-to-use LLM prompt enhancement extension for SwarmUI, with OpenAI-compatible APIs.	Простое расширение для улучшения промптов с помощью LLM через OpenAI-совместимые API.
use the GenerateText node of ComfyUI for prompt enhancement from the Generate tab without an external inference engine, reusing the LLMs we have as text encoder.	Использует узел GenerateText из ComfyUI для улучшения промптов прямо во вкладке Generate без внешнего движка, задействуя LLM, которые служат текстовыми энкодерами.
Find grid results that look alike. Organize saved comparisons and delete columns you no longer need.	Находит похожие результаты в сетках. Позволяет упорядочить сохранённые сравнения и удалить ненужные столбцы.
Adds image tiling to built-in SeedVR restoration, reducing VRAM use for large images with configurable overlap and blending.	Добавляет тайлинг к встроенному восстановлению SeedVR, снижая расход VRAM на больших изображениях, с настраиваемым перекрытием и смешиванием.
Experimental approach to add a backend powered by an external stable-diffusion.cpp executable. Non-compatible with general use.	Экспериментальный бэкенд на основе внешней программы stable-diffusion.cpp. Не подходит для обычного использования.
Adds SnapRef reference support for Anima models.	Добавляет поддержку референсов SnapRef для моделей Anima.
Color-matches chained image-to-video clips to reference frames: fading seam correction, whole-clip correction, or start and end matching for FL2VA clips.	Подгоняет цвет соединённых image-to-video клипов под опорные кадры: коррекция шва с затуханием, коррекция всего клипа или подгонка начала и конца для клипов FL2VA.
Custom syntax engine for adding new parameters for comfy workflow nodes without defining an extension.	Движок собственного синтаксиса для добавления новых параметров к узлам Comfy-воркфлоу без написания расширения.
Alternate Image History tab with has a separate cache and engine from the core history handler.	Альтернативная вкладка истории изображений со своим кэшем и движком, отдельными от стандартной истории.
Saves generated images as a side-by-side with the original (Init Image, or first Prompt Image) on the left.	Сохраняет сгенерированные изображения рядом с оригиналом (Init Image или первое изображение промпта) слева.
Integrates Kandinsky ImageSR 2.0 (1-step prompt-free x1/x2/x4 super-resolution with creativity control) into SwarmUI, using the Kandinsky ImageSR support built into ComfyUI core.	Интегрирует Kandinsky ImageSR 2.0 (одношаговое суперразрешение x1/x2/x4 без промпта, с регулировкой креативности) в SwarmUI, используя поддержку Kandinsky ImageSR, встроенную в ядро ComfyUI.
High-performance Image History replacement tab with live filesystem watching, unlimited cached thumbnails, and full EXIF keyword search.	Высокопроизводительная замена вкладки истории изображений: отслеживание файловой системы в реальном времени, неограниченный кэш миниатюр и полнотекстовый поиск по EXIF.
Enable DAAM Analysis	Включить анализ DAAM
Enable attention heatmap analysis for this generation	Включить анализ тепловых карт внимания для этой генерации
DAAM Analysis Words	Слова для анализа DAAM
Comma-separated list of words to generate attention heatmaps for (e.g., 'dog,hat,park')	Список слов через запятую, для которых строятся тепловые карты внимания (например, 'dog,hat,park')
Show Positive Heatmaps	Показывать тепловые карты позитивного промпта
Display attention heatmaps for positive prompt words	Показывать тепловые карты внимания для слов позитивного промпта
Show Negative Heatmaps	Показывать тепловые карты негативного промпта
Display attention heatmaps for negative prompt words	Показывать тепловые карты внимания для слов негативного промпта
Heatmap Opacity	Непрозрачность тепловой карты
Opacity of the attention heatmap overlay (0.0 to 1.0)	Непрозрачность наложения тепловой карты внимания (от 0.0 до 1.0)
DAAM Analysis	Анализ DAAM
Frame Saver	Сохранение кадров
Custom Frames Output Folder	Своя папка для сохранения кадров
Optional absolute or Swarm-root-relative folder where extracted frames are saved. Leave empty to use default output path.	Необязательная папка для извлечённых кадров: абсолютный путь или путь относительно корня Swarm. Оставьте пустым, чтобы использовать стандартный путь вывода.
Save First Frame	Сохранить первый кадр
When enabled, the first frame of the video will be saved and output	Если включено, первый кадр видео будет сохранён и выведен
Save Last Frame	Сохранить последний кадр
When enabled, the last frame of the video will be saved and output	Если включено, последний кадр видео будет сохранён и выведен
Save Frames Start	Начальный кадр диапазона
The first frame in the range of frames to save and output. Each frame between this frame and Extract Frames End (inclusive) will be output and saved. Must be less than or equal to Extract Frames End.	Первый кадр диапазона для сохранения и вывода. Будут выведены и сохранены все кадры от этого до конечного включительно. Должен быть не больше конечного кадра.
Save Frames End	Конечный кадр диапазона
The last frame in the range of frames to save and output. Each frame between this frame and Extract Frames Start (inclusive) will be output and saved. Must be greater than or equal to Extract Frames Start.	Последний кадр диапазона для сохранения и вывода. Будут выведены и сохранены все кадры от начального до этого включительно. Должен быть не меньше начального кадра.
Kandinsky SR Model	Модель Kandinsky SR
Which Kandinsky ImageSR 2.0 model to use.	Какую модель Kandinsky ImageSR 2.0 использовать.
Kandinsky SR Scale	Масштаб Kandinsky SR
Target spatial upscale factor.	Целевой коэффициент увеличения.
Kandinsky SR Creativity	Креативность Kandinsky SR
Calibrated detail / creativity level (0 to 8).	Откалиброванный уровень детализации / креативности (от 0 до 8).
Kandinsky SR Apply Stage	Этап применения Kandinsky SR
Controls when Kandinsky ImageSR runs in the generation pipeline:	Определяет, когда Kandinsky ImageSR запускается в процессе генерации:
Kandinsky SR Pre-Downscale	Предварительное уменьшение Kandinsky SR
Optional downscale applied immediately before Kandinsky ImageSR.	Необязательное уменьшение, применяемое непосредственно перед Kandinsky ImageSR.
Kandinsky SR VAE	VAE для Kandinsky SR
Optional VAE override. Kandinsky ImageSR 2.0 uses the FLUX.1 VAE (ae.safetensors).	Необязательная замена VAE. Kandinsky ImageSR 2.0 использует VAE от FLUX.1 (ae.safetensors).
Kandinsky SR Tile Size	Размер тайла Kandinsky SR
Width and height of each tile in pixels. 1024 or larger is recommended; larger tiles score slightly higher and use more VRAM.	Ширина и высота каждого тайла в пикселях. Рекомендуется 1024 и больше; крупные тайлы дают чуть лучшее качество и требуют больше VRAM.
Kandinsky SR Tile Overlap	Перекрытие тайлов Kandinsky SR
Overlap between neighbouring tiles in pixels. Keep it near 25% of the tile size (256 for 1024px tiles).	Перекрытие соседних тайлов в пикселях. Держите около 25% от размера тайла (256 для тайлов 1024px).
Kandinsky SR Unload Models First	Сначала выгрузить модели (Kandinsky SR)
If enabled and ComfyUI-KJNodes is installed, unloads other models from VRAM before loading Kandinsky ImageSR.	Если включено и установлен ComfyUI-KJNodes, перед загрузкой Kandinsky ImageSR другие модели выгружаются из VRAM.
Kandinsky ImageSR	Kandinsky ImageSR (суперразрешение)
Kandinsky ImageSR 2.0: 1-step, prompt-free x1/x2/x4 super-resolution with calibrated creativity control (0-8).	Kandinsky ImageSR 2.0: одношаговое суперразрешение x1/x2/x4 без промпта, с откалиброванной регулировкой креативности (0–8).
NegPip	NegPip
Use NegPip	Использовать NegPip
Allows you to use negative weight in the positive prompt. Supported models: SD1, SDXL, Anima, Krea 2, MOSS Image. MOSS Image: also enables regular prompt weighting like . Nunchaku is not supported.	Позволяет использовать отрицательный вес в позитивном промпте. Поддерживаемые модели: SD1, SDXL, Anima, Krea 2, MOSS Image. Для MOSS Image также включается обычное взвешивание промпта. Nunchaku не поддерживается.
[SLG] Scale	[SLG] Сила
[Skip Layer Guidance] Scale for guidance (akin to CFG). Set to 0 to disable scaling. For SD3.5, 3 is recommended. For LTX-Video, 1 is recommended. For MOSS Image, set to 0.	[Skip Layer Guidance] Сила guidance (аналогично CFG). 0 отключает масштабирование. Для SD3.5 рекомендуется 3, для LTX-Video — 1. Для MOSS Image ставьте 0.
[SLG] Start Percent	[SLG] Начало (%)
[Skip Layer Guidance] How far into the generation before SLG starts applying. At 0, does nothing (ie does not delay, and SLG runs in full). For SD3, 0.01 is recommended. For LTX-Video, 0 is recommended.	[Skip Layer Guidance] С какого момента генерации начинает действовать SLG. При 0 задержки нет, SLG работает полностью. Для SD3 рекомендуется 0.01, для LTX-Video — 0.
[SLG] End Percent	[SLG] Конец (%)
[Skip Layer Guidance] How far into the generation before SLG stops applying. At 1, does nothing (ie does not end early, and SLG runs in full). For SD3, 0.15 is recommended. For LTX-Video, 1 is recommended.	[Skip Layer Guidance] До какого момента генерации действует SLG. При 1 SLG не прекращается раньше и работает полностью. Для SD3 рекомендуется 0.15, для LTX-Video — 1.
[SLG] Rescaling Scale	[SLG] Коэффициент рескейлинга
[Skip Layer Guidance] Rescaling Scale, for STG logic. At 0, Skip Layer Guidance is used. Above 0, STG is applied. FOR SD3.5, 0 is default. For LTX-Video, 0.7 is default.	[Skip Layer Guidance] Коэффициент рескейлинга для логики STG. При 0 используется Skip Layer Guidance, выше 0 применяется STG. Для SD3.5 по умолчанию 0, для LTX-Video — 0.7.
[SLG] Layer Target	[SLG] Целевые слои
[Skip Layer Guidance] Which layers to apply SLG to, as a comma separated list. For SD3.5, defaults to '7, 8, 9'. For LTX-Video, defaults to '14, 19'. For MOSS Image, use '22'.	[Skip Layer Guidance] К каким слоям применять SLG, список через запятую. Для SD3.5 по умолчанию '7, 8, 9', для LTX-Video — '14, 19'. Для MOSS Image используйте '22'.
Skip Layer Guidance	Skip Layer Guidance (пропуск слоёв)
Applies Skip Layer Guidance (SLG, SD3.5 logic trick) or Spatiotemporal Skip Guidance (STG, LTX-Video logic trick).	Применяет Skip Layer Guidance (SLG, приём для SD3.5) или Spatiotemporal Skip Guidance (STG, приём для LTX-Video).
Adaptive Projected Guidance	Adaptive Projected Guidance (APG)
This will install the APG_ImYourCFGNow ComfyUI node developed by MythicalChu. Do you wish to install?	Будет установлен узел ComfyUI APG_ImYourCFGNow от MythicalChu. Установить?
CloudBackends	CloudBackends (облачные бэкенды)
pick an endpoint, or paste its ID	выберите endpoint или вставьте его ID
leave blank to create one	оставьте пустым, чтобы создать новый
pick an image, or type your own	выберите образ или введите свой
pick a GPU, or leave blank for cheapest available	выберите GPU или оставьте пустым для самого дешёвого доступного
network volume id	ID сетевого тома
leave blank to let RunPod choose	оставьте пустым, чтобы RunPod выбрал сам
RunPod template id	ID шаблона RunPod
pick an endpoint, or type its name	выберите endpoint или введите его имя
Vast.ai template hash	Хэш шаблона Vast.ai
Epsilon Scaling Factor	Коэффициент Epsilon Scaling
Applies Epsilon Scaling to the model patch chain to mitigate exposure bias in diffusion models.	Применяет Epsilon Scaling к цепочке патчей модели, чтобы уменьшить смещение экспозиции в диффузионных моделях.
Epsilon Scaling	Epsilon Scaling
ReActor	ReActor (замена лиц)
FlyPatch Script	Скрипт FlyPatch
The FlyPatch script that modifies the generated ComfyUI workflow (the whole text, so it works on any server). Several scripts run one after the other: they're separated by a line holding only an ASCII record separator (U+001E), and FlyPatch Script Name and FlyPatch Settings hold one entry per script the same way. The FlyPatch group writes these. See the FlyPatch extension's docs/FlyPatch_Language.md for the language.	Скрипт FlyPatch, который изменяет сгенерированный воркфлоу ComfyUI (хранится целиком, поэтому работает на любом сервере). Несколько скриптов выполняются по очереди: они разделяются строкой, содержащей только ASCII-разделитель записей (U+001E), и так же по одной записи на скрипт хранятся FlyPatch Script Name и FlyPatch Settings. Эти поля заполняет группа FlyPatch. Описание языка — в docs/FlyPatch_Language.md расширения FlyPatch.
FlyPatch Settings	Настройки FlyPatch
FlyPatch Script Name	Имя скрипта FlyPatch
Name of the saved FlyPatch script the FlyPatch Script came from. Only informational while FlyPatch Script has the text, which is what runs. With FlyPatch Script empty (eg a preset that only holds the name), the saved script of this name runs.	Имя сохранённого скрипта FlyPatch, из которого взят FlyPatch Script. Пока в FlyPatch Script есть текст, имя только информационное — выполняется именно текст. Если FlyPatch Script пуст (например, пресет хранит только имя), выполняется сохранённый скрипт с этим именем.
FlyPatch Prompt Scripts	Скрипты FlyPatch из промпта
The saved FlyPatch scripts that ' ' prompt tags ran, with their whole text, so reusing an image's parameters runs the same scripts on any server. Filled in automatically. Tags use these texts before the saved scripts; clear it to use the saved scripts instead.	Сохранённые скрипты FlyPatch, которые запускали теги промпта, вместе с их полным текстом, чтобы при повторном использовании параметров изображения выполнялись те же скрипты на любом сервере. Заполняется автоматически. Теги используют эти тексты раньше сохранённых скриптов; очистите поле, чтобы использовать сохранённые скрипты.
FlyPatch Prompt Runs	Запуски FlyPatch из промпта
Internal: the scripts this generation's ' ' prompt tags run. Filled in while the prompt is parsed.	Служебное: скрипты, которые запускают теги промпта этой генерации. Заполняется при разборе промпта.
FlyPatch	FlyPatch
Patch the generated ComfyUI workflow with a FlyPatch script. Only applies to workflows built by Swarm's workflow generator, not to custom workflows run from the Comfy Workflow tab.	Изменяет сгенерированный воркфлоу ComfyUI скриптом FlyPatch. Действует только для воркфлоу, собранных генератором Swarm, а не для пользовательских воркфлоу из вкладки Comfy Workflow.
Seam Match Max Gain	Seam Match: макс. усиление
Maximum per-channel contrast gain applied to the new clip (1/value is the minimum). 1.0 disables contrast matching.	Максимальное поканальное усиление контраста для нового клипа (минимум — 1/значение). 1.0 отключает подгонку контраста.
Seam Match Max Offset	Seam Match: макс. смещение
Maximum per-channel brightness offset, in normalized 0-1 units. 0 disables brightness matching.	Максимальное поканальное смещение яркости в нормализованных единицах 0–1. 0 отключает подгонку яркости.
Seam Match Max Hue Shift	Seam Match: макс. сдвиг оттенка
Maximum hue rotation in degrees, applied around the gray axis so neutral colors are unchanged. 0 disables hue matching.	Максимальный поворот оттенка в градусах вокруг серой оси, поэтому нейтральные цвета не меняются. 0 отключает подгонку оттенка.
Seam Match Fade Length	Seam Match: длина затухания
How many frames the correction fades out over. Frame 0 gets the full correction, frames past this are untouched. Ignored for Whole Clip (No Fade) and Both Ends (Whole Clip), which always cover every frame. Counts frames of the final video, ie after frame interpolation.	За сколько кадров коррекция сходит на нет. Кадр 0 получает полную коррекцию, кадры после этого не затрагиваются. Игнорируется в режимах Whole Clip (No Fade) и Both Ends (Whole Clip), которые всегда охватывают все кадры. Считаются кадры итогового видео, то есть после интерполяции кадров.
Seam Match Falloff	Seam Match: характер спада
Shape of the correction over the clip. Cosine and linear fade out over Fade Length. Whole Clip (No Fade) keeps one start correction active through the last frame to counter a consistent color cast. Both Ends (Whole Clip) matches the first frame to the start reference and the last frame to the end reference (Video End Image by default), blending smoothly between the two corrections across the whole clip. Fade Length is ignored by both whole-clip modes.	Как коррекция распределяется по клипу. Cosine и linear плавно затухают за Fade Length. Whole Clip (No Fade) сохраняет одну начальную коррекцию до последнего кадра, чтобы убрать постоянный цветовой оттенок. Both Ends (Whole Clip) подгоняет первый кадр под начальный референс, а последний — под конечный (по умолчанию Video End Image), плавно переходя между двумя коррекциями по всему клипу. В обоих режимах «весь клип» Fade Length игнорируется.
Seam Match Reference Source	Seam Match: источник референса
Where the start reference frame comes from. 'Init Image' uses the Init Image, which in a clip chain is the previous clip's last frame (not available for Ref2VA models (file name contains 'ref2va'), where the UI hides it). 'Uploaded Reference' uses the Seam Match Reference Image param below.	Откуда берётся начальный опорный кадр. 'Init Image' использует Init Image, который в цепочке клипов является последним кадром предыдущего клипа (недоступно для моделей Ref2VA, в имени файла которых есть 'ref2va', — там интерфейс его скрывает). 'Uploaded Reference' использует параметр Seam Match Reference Image ниже.
Seam Match Reference Image	Seam Match: изображение-референс
Start reference frame to match, used when Reference Source is 'Uploaded Reference'. Normally the last frame of the previous clip, or a master grade frame.	Начальный опорный кадр для подгонки, используется, когда Reference Source = 'Uploaded Reference'. Обычно это последний кадр предыдущего клипа или кадр эталонной цветокоррекции.
Seam Match End Reference Source	Seam Match: источник конечного референса
Only used by Both Ends (Whole Clip): where the end reference frame comes from. 'Video End Image' uses SwarmUI's Video End Image (the FL2VA last frame; with a Ref2VA main model (file name contains 'ref2va') the UI hides it unless an FL2VA Video Model is enabled). 'Uploaded End Reference' uses the Seam Match End Reference Image param below. If the selected end reference is missing, the video is left unchanged; the start reference is never used in its place.	Используется только в режиме Both Ends (Whole Clip): откуда берётся конечный опорный кадр. 'Video End Image' использует Video End Image из SwarmUI (последний кадр FL2VA; если основная модель Ref2VA, в имени которой есть 'ref2va', интерфейс скрывает его, если не включена видеомодель FL2VA). 'Uploaded End Reference' использует параметр Seam Match End Reference Image ниже. Если выбранного конечного референса нет, видео остаётся без изменений; начальный референс вместо него никогда не используется.
Seam Match End Reference Image	Seam Match: конечное изображение-референс
End reference frame to match, used by Both Ends (Whole Clip) when End Reference Source is 'Uploaded End Reference'.	Конечный опорный кадр для подгонки, используется режимом Both Ends (Whole Clip), когда End Reference Source = 'Uploaded End Reference'.
Seam Match Skip Threshold	Seam Match: порог пропуска
If both the luma difference and the chroma difference between reference and clip are below this (normalized 0-1 units), no correction is applied. In Both Ends mode this is checked separately at each end: a skipped end uses no correction there, without affecting the other end.	Если и разница яркости, и разница цветности между референсом и клипом меньше этого значения (нормализованные единицы 0–1), коррекция не применяется. В режиме Both Ends это проверяется отдельно на каждом конце: пропущенный конец не корректируется, другой конец это не затрагивает.
H3 Seam Match	H3 Seam Match (стыковка клипов)
Color-match the start of a new video clip to a reference frame (normally the previous clip's last frame), so chained clips join without a visible seam. Only applies to MiniMax H3 video models (detected from the model architecture metadata). For other models the node is not added.	Подгоняет цвет начала нового видеоклипа под опорный кадр (обычно последний кадр предыдущего клипа), чтобы соединённые клипы стыковались без видимого шва. Работает только с видеомоделями MiniMax H3 (определяется по метаданным архитектуры модели). Для других моделей узел не добавляется.
IntuitiveLLM Instruct	Инструкция IntuitiveLLM
IntuitiveLLM Model	Модель IntuitiveLLM
Model to use, as listed by the server's GET /models endpoint (uses 'name', then 'display_name', then 'id'). Set the server URL in User Settings.	Какую модель использовать, из списка, который сервер отдаёт через GET /models (берётся 'name', затем 'display_name', затем 'id'). URL сервера задаётся в пользовательских настройках.
IntuitiveLLM Cache	Кэш IntuitiveLLM
If enabled, responses are saved in the extension's Cache folder and reused for identical requests.	Если включено, ответы сохраняются в папке Cache расширения и повторно используются для одинаковых запросов.
IntuitiveLLM Include Image Prompt	IntuitiveLLM: передавать изображения промпта
If enabled, the Prompt Images are sent to the LLM (base64 data URLs). Requires a vision-capable model.	Если включено, изображения промпта отправляются в LLM (как base64 data URL). Нужна модель со зрением.
IntuitiveLLM Max Tokens	IntuitiveLLM: макс. токенов
Maximum tokens the LLM may generate. Default 4096 when not enabled.	Максимальное число токенов, которое может сгенерировать LLM. Если не включено — 4096.
IntuitiveLLM Seed	Сид IntuitiveLLM
LLM sampling seed. Default when not enabled: random if Cache is off, 0 if Cache is on.	Сид сэмплинга LLM. Если не включено: случайный при выключенном кэше, 0 при включённом.
IntuitiveLLM Temperature	Температура IntuitiveLLM
LLM sampling temperature. Default 1.0 when not enabled.	Температура сэмплинга LLM. Если не включено — 1.0.
IntuitiveLLM Reasoning Effort	IntuitiveLLM: уровень рассуждений
Reasoning effort level for thinking-capable models (e.g., none, minimal, low, medium, high). Leave disabled to use the model's default. Note: Unsupported on Anthropic API (use OpenRouter instead).	Уровень усилий на рассуждение для моделей с режимом мышления (например, none, minimal, low, medium, high). Оставьте выключенным, чтобы использовать значение модели по умолчанию. Не поддерживается в API Anthropic (используйте OpenRouter).
IntuitiveLLM Prompt Enhancer	IntuitiveLLM (улучшение промптов)
Block Number	Номер блока
The block number to use for the downscale.	Номер блока, к которому применяется уменьшение.
Downscale Factor	Коэффициент уменьшения
The factor to downscale the image by.	Во сколько раз уменьшать изображение.
Start Percent	Начало (%)
The percentage to start the downscale at.	С какого процента начинать уменьшение.
End Percent	Конец (%)
The percentage to end the downscale at.	На каком проценте заканчивать уменьшение.
Downscale Method	Метод уменьшения
The method to use for the downscale.	Какой метод использовать для уменьшения.
Upscale Method	Метод увеличения
The method to use for the upscale.	Какой метод использовать для увеличения.
Downscale After Skip	Уменьшать после пропуска
Whether to downscale after the skip.	Уменьшать ли после пропуска.
Kohya Deep Shrink	Kohya Deep Shrink
[PE] Prompt Upsampler	[PE] Модель улучшения промпта
Which LLM generates the enhanced prompt. 'default' reuses the encoder the selected diffusion model already loads, at no extra VRAM cost - but only works if that encoder is an LLM (Qwen, Gemma, ...). Otherwise pick a file from your text encoders folder.	Какая LLM создаёт улучшенный промпт. 'default' использует энкодер, который уже загружает выбранная диффузионная модель, без дополнительных затрат VRAM, но только если этот энкодер — LLM (Qwen, Gemma, ...). Иначе выберите файл из папки текстовых энкодеров.
[PE] LoRAs	[PE] LoRA
LoRAs applied to the prompt upsampler only (eg Ideogram 4's 'Magic Prompt' LoRA), never to the text encoder that encodes the prompt for the diffusion model. Pick a LoRA to add it to the list, each one with its own strength. Stored as 'name:strength,name:strength'.	LoRA, применяемые только к модели улучшения промпта (например, LoRA 'Magic Prompt' у Ideogram 4), и никогда — к текстовому энкодеру, который кодирует промпт для диффузионной модели. Выберите LoRA, чтобы добавить её в список, у каждой своя сила. Хранится как 'name:strength,name:strength'.
[PE] Decensor	[PE] Снятие цензуры
Makes the prompt upsampler refuse less, never the text encoder that encodes the prompt for the diffusion model. This is how much of the LLM's refusals to remove: 1 removes them entirely, lower values keep more warnings, higher ones may damage the text. The first use of each LLM takes some more seconds, to find what makes it refuse.	Заставляет модель улучшения промпта реже отказываться, не затрагивая текстовый энкодер диффузионной модели. Насколько сильно убирать отказы LLM: 1 убирает их полностью, меньшие значения оставляют больше оговорок, большие могут испортить текст. Первое использование каждой LLM занимает на несколько секунд больше — идёт поиск того, что вызывает отказ.
[PE] System Prompt	[PE] Системный промпт
Which system prompt instructs the prompt upsampler on how to rewrite your prompt. 'None' sends your prompt through the LLM's own default template. Use the 'Edit' button to manage your system prompts.	Какой системный промпт указывает модели, как переписать ваш промпт. 'None' пропускает промпт через собственный шаблон LLM по умолчанию. Кнопка 'Edit' открывает управление системными промптами.
[PE] Use Images	[PE] Использовать изображения
Also show the images of the generation to the prompt upsampler, so it can describe and build on them: the images attached to your prompt first, then the 'Init Image' and the 'Video End Image' (the first and last frames of an image-to-video generation). Only works with vision-capable LLMs (Qwen3-VL, Gemma 3/4, ...). Follows the 'Text Encoded Image' setting for image sizing, except 'None', which is treated as 'Automatic' here.	Также показывать модели улучшения изображения генерации, чтобы она могла их описать и опереться на них: сначала изображения, прикреплённые к промпту, затем 'Init Image' и 'Video End Image' (первый и последний кадры генерации image-to-video). Работает только с LLM со зрением (Qwen3-VL, Gemma 3/4, ...). Размер изображений берётся из настройки 'Text Encoded Image', кроме 'None', который здесь считается 'Automatic'.
[PE] Encoder Type	[PE] Тип энкодера
Which ComfyUI text encoder type to load an explicitly chosen prompt upsampler as. Leave off to use the same type the diffusion model loads its own text encoder with.	Как какой тип текстового энкодера ComfyUI загружать явно выбранную модель улучшения промпта. Оставьте выключенным, чтобы использовать тот же тип, с которым диффузионная модель загружает свой текстовый энкодер.
[PE] Max Length	[PE] Макс. длина
Maximum length in tokens of the enhanced prompt. Leave off for the default, 4096.	Максимальная длина улучшенного промпта в токенах. Оставьте выключенным для значения по умолчанию — 4096.
[PE] Temperature	[PE] Температура
Sampling temperature. Higher is more creative and less predictable. Leave off for the default, 0.7.	Температура сэмплинга. Чем выше, тем креативнее и менее предсказуемо. Оставьте выключенным для значения по умолчанию — 0.7.
[PE] Top P	[PE] Top P
Nucleus sampling cutoff. Leave off for the default, 0.95.	Порог nucleus-сэмплинга. Оставьте выключенным для значения по умолчанию — 0.95.
[PE] Top K	[PE] Top K
How many candidate tokens to sample from. 0 disables. Leave off for the default, 64.	Из скольких токенов-кандидатов выбирать. 0 отключает. Оставьте выключенным для значения по умолчанию — 64.
[PE] Min P	[PE] Min P
Drops candidate tokens less likely than this fraction of the most likely one. 0 disables. Leave off for the default, 0.05.	Отбрасывает токены-кандидаты, вероятность которых меньше этой доли от самого вероятного. 0 отключает. Оставьте выключенным для значения по умолчанию — 0.05.
[PE] Repetition Penalty	[PE] Штраф за повторы
Penalizes tokens that were already generated. 1 disables. Leave off for the default, 1.05.	Штрафует уже сгенерированные токены. 1 отключает. Оставьте выключенным для значения по умолчанию — 1.05.
[PE] Thinking	[PE] Режим рассуждений
Let the prompt upsampler reason before answering, if it supports a thinking mode. The reasoning is saved to the image metadata, separately from the enhanced prompt.	Разрешить модели улучшения рассуждать перед ответом, если она поддерживает режим мышления. Рассуждения сохраняются в метаданные изображения отдельно от улучшенного промпта.
[PE] Process Sub-Prompts	[PE] Обрабатывать подпромпты
Also enhance confined sub-prompts (<region:>, <object:>, <segment:>, <refiner>, <video>, ...) - each one independently. Off by default, as it means one text generation pass per sub-prompt.	Также улучшать вложенные подпромпты (<region:>, <object:>, <segment:>, <refiner>, <video>, ...), каждый отдельно. По умолчанию выключено, так как это означает отдельный проход генерации текста на каждый подпромпт.
Prompt Enhancer	Prompt Enhancer (улучшение промптов)
This will install the Text Decensor ComfyUI node developed by Hippotes, based on freeweights by Jake K. It makes the prompt upsampler refuse less, and is only used when you turn '[PE] Decensor' on. Do you wish to install?	Будет установлен узел ComfyUI Text Decensor от Hippotes, основанный на freeweights от Jake K. Он заставляет модель улучшения промпта реже отказываться и используется только при включённом '[PE] Decensor'. Установить?
RTX Video Upscale (VSR)	RTX Video: апскейл (VSR)
[RTX Video] Upscale the output with RTX Video Super Resolution (temporal AI upscaler, 8-bit SDR pipeline). Runs on the final image batch right before saving. Requires an RTX GPU (20-series+).	[RTX Video] Увеличить результат с помощью RTX Video Super Resolution (ИИ-апскейлер с учётом соседних кадров, 8-битный SDR-конвейер). Применяется к итоговому пакету изображений прямо перед сохранением. Требуется видеокарта RTX (серия 20 и новее).
RTX Video VSR Scale	RTX Video VSR: масштаб
[RTX Video] How much to upscale by.	[RTX Video] Во сколько раз увеличивать.
RTX Video VSR Quality	RTX Video VSR: качество
[RTX Video] Quality level of the upscaler. Higher = better but slower.	[RTX Video] Уровень качества апскейлера. Выше — лучше, но медленнее.
RTX Video HDR (TrueHDR)	RTX Video HDR (TrueHDR)
[RTX Video] Apply RTX Video HDR (TrueHDR): AI SDR-to-HDR mapping, tone-mapped back to SDR (sRGB) so it works with the normal save and displays correctly anywhere. Requires an RTX GPU (20-series+).	[RTX Video] Применить RTX Video HDR (TrueHDR): ИИ-преобразование SDR в HDR с обратным тонмаппингом в SDR (sRGB), чтобы работало обычное сохранение и везде отображалось корректно. Требуется видеокарта RTX (серия 20 и новее).
RTX Video HDR Contrast	RTX Video HDR: контраст
[RTX Video] TrueHDR contrast (100 = neutral).	[RTX Video] Контраст TrueHDR (100 = без изменений).
RTX Video HDR Saturation	RTX Video HDR: насыщенность
[RTX Video] TrueHDR saturation (100 = neutral).	[RTX Video] Насыщенность TrueHDR (100 = без изменений).
RTX Video HDR Middle Gray	RTX Video HDR: средний серый
[RTX Video] Where mid-gray lands in the HDR range (50 = neutral).	[RTX Video] Куда попадает средний серый в диапазоне HDR (50 = без изменений).
RTX Video HDR Max Nits	RTX Video HDR: макс. нит
[RTX Video] Peak luminance (cd/m²) the model may produce. Also anchors the SDR tone mapping.	[RTX Video] Пиковая яркость (кд/м²), которую может выдать модель. Также служит опорой для тонмаппинга в SDR.
RTX Video HDR Tone Map To SDR	RTX Video HDR: тонмаппинг в SDR
[RTX Video] If enabled (default), the HDR result is tone-mapped back to SDR (sRGB) so it displays correctly anywhere. If disabled, the raw HDR10 signal (PQ-encoded BT.2020) goes to the regular save as-is — it will look greyish/washed out on SDR displays, but preserves the HDR signal for HDR-aware tools.	[RTX Video] Если включено (по умолчанию), результат HDR преобразуется обратно в SDR (sRGB), чтобы корректно отображаться везде. Если выключено, исходный сигнал HDR10 (PQ, BT.2020) сохраняется как есть — на SDR-экранах он будет сероватым и блёклым, но сохранит HDR для программ, понимающих HDR.
RTX Video	RTX Video
SeedVR2 Image Tile Size	SeedVR2: размер тайла изображения
Square tile size for both width and height.	Размер квадратного тайла по ширине и высоте.
SeedVR2 Image Mask Blur	SeedVR2: размытие маски тайлов
Tile edge blending amount for tiled image upscaling. 0 keeps maximum detail; higher values smooth seams more aggressively.	Насколько сильно смешиваются края тайлов при тайловом апскейле изображения. 0 сохраняет максимум деталей; большие значения сильнее сглаживают швы.
SeedVR2 Image Tile Overlap	SeedVR2: перекрытие тайлов
Overlap between neighboring tiles in pixels. Higher overlap reduces seam risk but increases processing cost.	Перекрытие соседних тайлов в пикселях. Большее перекрытие снижает риск швов, но увеличивает время обработки.
SeedVR2 Image Tile Upscale Resolution	SeedVR2: разрешение апскейла тайла
Resolution for upscaling each tile.	Разрешение, до которого увеличивается каждый тайл.
SeedVR2 Image Tiling Strategy	SeedVR2: порядок обработки тайлов
Tile processing order for tiled image upscaling. Chess can improve blending consistency; Linear can be faster.	Порядок обработки тайлов при тайловом апскейле. Chess может улучшить равномерность смешивания; Linear может быть быстрее.
SeedVR2 Image Anti-Aliasing Strength	SeedVR2: сила сглаживания
Edge-aware smoothing strength for tiled image output. 0 disables smoothing; small values (0.1-0.3) are typically subtle.	Сила сглаживания с учётом краёв для тайлового результата. 0 отключает сглаживание; небольшие значения (0.1–0.3) обычно дают мягкий эффект.
SeedVR2 Image Blending Method	SeedVR2: метод смешивания
Tile blending algorithm for tiled image upscaling. 'multiband' is highest quality, 'simple' is fastest.	Алгоритм смешивания тайлов при тайловом апскейле. 'multiband' — лучшее качество, 'simple' — самый быстрый.
SeedVR2 Preset Model	SeedVR2: модель из пресета
Which SeedVR2 model to use.	Какую модель SeedVR2 использовать.
SeedVR2 Upscale By	SeedVR2: увеличить в
How much to upscale the final decoded image by before/while running SeedVR2.	Во сколько раз увеличить итоговое декодированное изображение перед запуском SeedVR2 или во время него.
SeedVR2 Resolution	SeedVR2: разрешение
Target resolution for the shortest edge of the output image.	Целевое разрешение короткой стороны итогового изображения.
SeedVR2 Block Swap	SeedVR2: выгрузка блоков
Number of transformer blocks to swap to CPU for VRAM optimization. 0 = disabled, higher = more VRAM savings but slower. 3B model max: 32, 7B model max: 36. Note: Presets auto-configure this value.	Сколько блоков трансформера выгружать в CPU для экономии VRAM. 0 = выключено, больше — больше экономия VRAM, но медленнее. Максимум для модели 3B: 32, для 7B: 36. Пресеты задают это значение автоматически.
SeedVR2 Color Correction	SeedVR2: цветокоррекция
Color correction method for SeedVR2 upscaling. None uses SeedVR2's native output. Other options adjust colors to match the original image.	Метод цветокоррекции при апскейле SeedVR2. None оставляет собственный результат SeedVR2. Другие варианты подгоняют цвета под исходное изображение.
SeedVR2 2-Step Mode	SeedVR2: двухшаговый режим
Enable 2-step upscaling: downscales the image first, then upscales with SeedVR2. This can reduce artifacts by giving SeedVR2 a cleaner input to work with.	Включить двухшаговый апскейл: сначала изображение уменьшается, затем увеличивается через SeedVR2. Это может уменьшить артефакты, давая SeedVR2 более чистый вход.
SeedVR2 2-Step Pre-Downscale	SeedVR2: предварительное уменьшение
Factor to downscale the image before SeedVR2 upscaling (when 2-step mode is enabled). 0.5 means halve the resolution before upscaling.	Во сколько раз уменьшить изображение перед апскейлом SeedVR2 (при включённом двухшаговом режиме). 0.5 — уменьшить разрешение вдвое перед увеличением.
SeedVR2 Tiled VAE	SeedVR2: тайловый VAE
Enable tiled VAE encoding/decoding for large images. Reduces VRAM usage but may be slightly slower. Note: Presets auto-configure this value.	Включить тайловое кодирование/декодирование VAE для больших изображений. Снижает расход VRAM, но может быть чуть медленнее. Пресеты задают это значение автоматически.
SeedVR2 Latent Noise	SeedVR2: шум в латенте
Amount of noise to add in the latent space during upscaling. Can enhance detail generation. 0 = no noise.	Сколько шума добавлять в латентное пространство при апскейле. Может усилить прорисовку деталей. 0 = без шума.
SeedVR2 Input Noise	SeedVR2: шум на входе
Amount of noise to add to the input image before encoding.	Сколько шума добавлять к входному изображению перед кодированием.
SeedVR2 Cache Model	SeedVR2: держать модель в памяти
Keep SeedVR2 models loaded in VRAM between generations. Faster for batch processing but uses more VRAM.	Держать модели SeedVR2 в VRAM между генерациями. Быстрее при пакетной обработке, но занимает больше VRAM.
SeedVR2 Attention Mode	SeedVR2: режим attention
Attention computation backend for the SeedVR2 DiT model.	Бэкенд вычисления attention для DiT-модели SeedVR2.
SeedVR2 Torch Compile	SeedVR2: torch.compile
Enable torch.compile() for the DiT model.	Включить torch.compile() для DiT-модели.
SeedVR2 VAE Offload Device	SeedVR2: устройство выгрузки VAE
Controls the 'offload_device' used by BOTH SeedVR2 model loader nodes (DiT + VAE).	Задаёт 'offload_device', который используют ОБА узла загрузки моделей SeedVR2 (DiT + VAE).
SeedVR2 Video Batch Size	SeedVR2: размер пакета видео
Number of frames to process in each batch for video upscaling. Lower = less VRAM, higher = faster processing. Recommended: 17-33 for most GPUs.	Сколько кадров обрабатывать за один пакет при апскейле видео. Меньше — меньше VRAM, больше — быстрее. Для большинства видеокарт рекомендуется 17–33.
SeedVR2 Temporal Overlap	SeedVR2: перекрытие по времени
Number of overlapping frames between batches for temporal consistency. Higher = smoother transitions but slower.	Сколько кадров перекрывается между пакетами для согласованности по времени. Больше — плавнее переходы, но медленнее.
SeedVR2 Uniform Batch Size	SeedVR2: одинаковый размер пакетов
Use uniform batch sizes for all video chunks. Enable for more consistent results.	Использовать одинаковый размер пакета для всех фрагментов видео. Включите для более стабильного результата.
SeedVR2 Upscale Stage	SeedVR2: этап апскейла
Controls when SeedVR2 upscaling runs in multi-stage pipelines (e.g. Text-to-Image → Image-to-Video).	Определяет, когда выполняется апскейл SeedVR2 в многоэтапных процессах (например, Text-to-Image → Image-to-Video).
SeedVR2 Source EXIF	SeedVR2: EXIF исходника
Which EXIF tags (camera, exposure, date, ...) to copy from the source when upscaling an existing image.	Какие EXIF-теги (камера, экспозиция, дата, ...) копировать из исходника при апскейле существующего изображения.
SeedVR2 Upscaler	SeedVR2 Upscaler (апскейл)
SeedVR2 Image Upscaler Node	SeedVR2: узел апскейла изображений
Image-specific SeedVR2 upscaling with tiling. This is SLOWER but allows you to generate images larger than you normally can.	Апскейл изображений SeedVR2 с тайлингом. Работает МЕДЛЕННЕЕ, но позволяет получать изображения больше, чем обычно.
SharpSplat	SharpSplat (3D-сплаты)
SharpSplat Output Format	SharpSplat: формат вывода
Output format for prompt-tag generation (ply or splat). Set automatically by the SharpSplat UI.	Формат вывода при генерации через тег промпта (ply или splat). Задаётся автоматически интерфейсом SharpSplat.
Open in viewer after generation	Открывать в просмотрщике после генерации
Reconstruction model	Модель реконструкции
Generation steps	Шаги генерации
MoGe output	Вывод MoGe
Textured GLB	GLB с текстурами
Untextured GLB	GLB без текстур
Gaussian PLY	Gaussian PLY
Gaussian SPLAT	Gaussian SPLAT
Resolution level	Уровень разрешения
Refinement steps	Шаги уточнения
Pad images to square	Дополнять изображения до квадрата
Output format	Формат вывода
Generate Repair Prompt button	Кнопка «Создать промпт для исправления»
Lighting	Освещение
Exposure	Экспозиция
Azimuth	Азимут
Elevation	Высота
Reset Lighting	Сбросить освещение
Generate Repair Prompt	Создать промпт для исправления
None (Full)	Нет (полностью)
Custom	Свой
Save to Outputs	Сохранить в Output
If checked, the saved image is the result with the original (Init Image, or else the first Prompt Image) to its left, scaled to the result's height. If the scaled original is wider than twice the result's width, it is center-cropped to that width. Skipped when there is no source image, or for intermediate, animated, or non-image outputs. Note: if you reuse the saved image as an input, it is the combined image.	Если включено, сохраняется результат, слева от которого расположен оригинал (Init Image или первое изображение промпта), масштабированный до высоты результата. Если масштабированный оригинал шире двойной ширины результата, он обрезается по центру до этой ширины. Не применяется, если исходного изображения нет, а также для промежуточных, анимированных и не-графических результатов. Учтите: если использовать сохранённое изображение как вход, это будет объединённая картинка.
SkimmedCFG	SkimmedCFG
This will install the Skimmed_CFG ComfyUI node developed by Extraltodeus. Do you wish to install?	Будет установлен узел ComfyUI Skimmed_CFG от Extraltodeus. Установить?
SnapRef Model	Модель SnapRef
SnapRef Mode	Режим SnapRef
SnapRef Two Characters	SnapRef: два персонажа
SnapRef Strength	Сила SnapRef
SnapRef Character Strength	SnapRef: сила персонажа
SnapRef Style Strength	SnapRef: сила стиля
SnapRef Mix Character Mode	SnapRef: режим персонажа в Mix
SnapRef Mix Character Images	SnapRef: изображения персонажа в Mix
SnapRef Fidelity	Точность SnapRef
SnapRef Megapixels	Мегапиксели SnapRef
SnapRef Background	Фон SnapRef
SnapRef Skip Layer Guidance	SnapRef: Skip Layer Guidance
SnapRef Caption	Подпись SnapRef
SnapRef Embed References	SnapRef: встраивать референсы
SnapRef	SnapRef (референсы)
[Spectrum] W	[Spectrum] W (вес смешивания)
[Spectrum] Blending weight between local Taylor prediction (0) and global Chebyshev spectral forecast (1).	[Spectrum] Вес смешивания между локальным предсказанием Тейлора (0) и глобальным спектральным прогнозом Чебышёва (1).
[Spectrum] M	[Spectrum] M (сложность прогноза)
[Spectrum] Number of Chebyshev polynomial basis functions (forecast complexity).	[Spectrum] Число базисных полиномов Чебышёва (сложность прогноза).
[Spectrum] Lambda	[Spectrum] Lambda (регуляризация)
[Spectrum] Ridge regression regularization strength.	[Spectrum] Сила регуляризации ridge-регрессии.
[Spectrum] Window Size	[Spectrum] Размер окна
[Spectrum] Initial number of denoising steps to skip between real denoiser evaluations.	[Spectrum] Начальное число шагов денойзинга, пропускаемых между реальными вычислениями денойзера.
[Spectrum] Flex Window	[Spectrum] Гибкое окно
[Spectrum] Window size growth added after each real denoiser pass.	[Spectrum] Насколько увеличивается окно после каждого реального прохода денойзера.
[Spectrum] Warmup Steps	[Spectrum] Шаги прогрева
[Spectrum] Full denoiser steps to run before forecasting begins.	[Spectrum] Сколько полных шагов денойзера выполнить до начала прогнозирования.
[Spectrum] Stop Caching Step	[Spectrum] Шаг остановки кэширования
[Spectrum] The step index at which Spectrum stops forecasting and runs only the real denoiser for remaining steps.	[Spectrum] Номер шага, на котором Spectrum прекращает прогнозирование и до конца выполняет только реальный денойзер.
[Spectrum] Calibrated	[Spectrum] Калибровка
[Spectrum] Calibration Strength	[Spectrum] Сила калибровки
[Spectrum] Strength of residual correction in calibrated mode.	[Spectrum] Сила коррекции остатка в режиме калибровки.
[Spectrum] Apply To	[Spectrum] Применять к
[Spectrum] Which model sampling stages Spectrum should accelerate.	[Spectrum] Какие этапы сэмплинга модели ускорять.
Spectrum	Spectrum (ускорение сэмплинга)
Applies Spectrum training-free sampling acceleration to any diffusion model	Применяет к любой диффузионной модели ускорение сэмплинга Spectrum, не требующее обучения
[WD14 Tagger] Model	[WD14 Tagger] Модель
Image tagger model to use for tag generation. Note: 'animetimm' models are gated on HuggingFace \u2013 you must accept each model's terms on its HuggingFace page and be logged in (huggingface-cli login or an HF_TOKEN environment variable) before they can download.	Модель тегирования изображений для генерации тегов. Модели 'animetimm' на HuggingFace требуют принятия условий: нужно принять условия каждой модели на её странице HuggingFace и войти в аккаунт (huggingface-cli login или переменная окружения HF_TOKEN), иначе они не скачаются.
[WD14 Tagger] General Threshold	[WD14 Tagger] Порог общих тегов
Confidence threshold (0.0–1.0) for including general tags. Tags below this score are excluded. Uncheck to disable general tags entirely.	Порог уверенности (0.0–1.0) для включения общих тегов. Теги с оценкой ниже исключаются. Снимите галочку, чтобы полностью отключить общие теги.
[WD14 Tagger] Character Threshold	[WD14 Tagger] Порог тегов персонажей
Confidence threshold (0.0–1.0) for including character tags. Tags below this score are excluded. Uncheck to disable character tags entirely.	Порог уверенности (0.0–1.0) для включения тегов персонажей. Теги с оценкой ниже исключаются. Снимите галочку, чтобы полностью отключить теги персонажей.
[WD14 Tagger] Filter Tags	[WD14 Tagger] Фильтр тегов
[WD14 Tagger] Insert Mode	[WD14 Tagger] Режим вставки
How generated tags are inserted into the prompt: replace the entire prompt, prepend before it, or append after it. Note that the presence of a ' ' prompt tag will always take precedence.	Как сгенерированные теги вставляются в промпт: заменить весь промпт, добавить перед ним или после него. Если в промпте есть специальный тег, он всегда имеет приоритет.
WD14Tagger	WD14 Tagger (тегирование)
WD14 Tagger	WD14 Tagger (тегирование)
Settings for WD14 image tagging (Generate Tags button and prompt tag). Enable this toggle to apply these settings to a generation (for example, so the prompt tag uses your chosen model and thresholds). While the toggle is off, these settings are left out of the generation entirely and will not appear in image metadata. The Generate Tags button always works regardless of this toggle.	Настройки тегирования изображений WD14 (кнопка Generate Tags и тег промпта). Включите переключатель, чтобы применить эти настройки к генерации (например, чтобы тег промпта использовал выбранную модель и пороги). Пока переключатель выключен, эти настройки не участвуют в генерации и не попадают в метаданные изображения. Кнопка Generate Tags работает всегда, независимо от переключателя.
WC Detailer	WC Detailer (доработка деталей)
WC Save Detail Mask Style	WC: сохранять маску деталей
WC Detail Mask Blur	WC: размытие маски деталей
WC Detail Mask Grow	WC: расширение маски деталей
WC Detail Mask Oversize	WC: запас размера маски
WC Detail Feature Threshold	WC: порог объединения областей
WC Detail Threshold Max	WC: верхний порог маски
WC Detail Apply After	WC: применять после
WC Detail Sort Order	WC: порядок сортировки
WC Detail Target Resolution	WC: целевое разрешение деталей
WC Detail Dynamic Target Resolution	WC: динамическое целевое разрешение
WC Detail Param Overrides	WC: переопределение параметров
WC Detail Model	WC: модель доработки
WC Detail Steps	WC: шаги доработки
WC Detail CFG Scale	WC: CFG Scale доработки
Wildcard Importer Prompt Extensions	Wildcard Importer: расширения промпта
Cleanup Prompts	Очистка промптов
AutoBreak	Авторазбиение (AutoBreak)
WaifuEDM	WaifuEDM
Enable Refiner	Включить рефайнер
[WaifuEDM] Enable for refiner model	[WaifuEDM] Включить для модели-рефайнера
Sampling Mode	Режим сэмплинга
[WaifuEDM] Sampling Mode	[WaifuEDM] Режим сэмплинга
Schedule Type	Тип расписания
[WaifuEDM] Schedule Type	[WaifuEDM] Тип расписания
Tan Scaling	Масштабирование tan
[WaifuEDM] Tan Schedule Scaling	[WaifuEDM] Масштабирование расписания tan
Sigma Min	Минимальная сигма
[WaifuEDM] Sigma Min	[WaifuEDM] Минимальная сигма
Sigma Max	Максимальная сигма
[WaifuEDM] Sigma Max	[WaifuEDM] Максимальная сигма
TIPO Prompt Generation	TIPO (генерация промптов)
Use TIPO to upsample prompt.	Использовать TIPO для расширения промпта.
[TIPO] Prompt Type	[TIPO] Тип промпта
Treat main prompt as 'tags' or 'natural language'.	Считать основной промпт 'tags' (тегами) или 'natural language' (обычным текстом).
[TIPO] Banned Tags	[TIPO] Запрещённые теги
Comma-separated list of tags to ban. Regex is supported.	Список запрещённых тегов через запятую. Поддерживаются регулярные выражения.
[TIPO] TIPO Model	[TIPO] Модель TIPO
TIPO model to use. 500m-ft is recommended.	Какую модель TIPO использовать. Рекомендуется 500m-ft.
[TIPO] Format	[TIPO] Формат
TIPO output format string. Extended is natural language.	Строка формата вывода TIPO. Extended — обычный текст.
[TIPO] No Formatting	[TIPO] Без форматирования
Use unformatted TIPO output.	Использовать неформатированный вывод TIPO.
[TIPO] Temperature	[TIPO] Температура
TIPO sampling temperature. Higher = more random outputs	Температура сэмплинга TIPO. Выше — более случайные результаты.
[TIPO] Top P	[TIPO] Top P
TIPO sampling Top P.	Top P сэмплинга TIPO.
[TIPO] Min P	[TIPO] Min P
TIPO sampling Min P.	Min P сэмплинга TIPO.
[TIPO] Top K	[TIPO] Top K
TIPO sampling Top K.	Top K сэмплинга TIPO.
[TIPO] Tag Length	[TIPO] Длина тегов
Target tag length.	Целевая длина тегов.
[TIPO] NL Length	[TIPO] Длина текста
Target natural language length.	Целевая длина текста на естественном языке.
[TIPO] Seed	[TIPO] Сид
TIPO generation seed. Use -1 for random, uses the image generation seed if disabled.	Сид генерации TIPO. -1 — случайный; если выключено, используется сид генерации изображения.
[TIPO] Device	[TIPO] Устройство
Device override for TIPO. Default is cpu because cuda has reproducibility issues.	Устройство для TIPO. По умолчанию cpu, потому что на cuda есть проблемы с воспроизводимостью.
Enable VAE Reflection	Включить reflection-паддинг VAE
Enables reflection padding mode in the conv layers for the VAE loaded. Note: It can cause issues if the VAE wasn't trained with reflection padding.	Включает режим reflection-паддинга в свёрточных слоях загруженного VAE. Может вызвать проблемы, если VAE не обучался с reflection-паддингом.
VAE Reflection	VAE Reflection (паддинг)
Enable Mahiron	Включить Mahiron
Mahiro is so cute she deserves a better guidance function!! (。・ω・。) Enable MaHiRo. Changes CFG's behavior to make it cuter and smarter.	Включить экспериментальный метод MaHiRo. Меняет поведение CFG, делая его мягче и умнее.
Keep Pre-Edit Image	Сохранить изображение до редактирования
Refine Only	Только рефайн
Edit Reference Latents	Референсные латенты редактирования
Edit Control	Сила редактирования
Edit Upscale	Апскейл перед редактированием
Edit Upscale Method	Метод апскейла перед редактированием
Edit Model	Модель редактирования
Edit VAE	VAE редактирования
Edit Steps	Шаги редактирования
Edit CFG Scale	CFG Scale редактирования
Edit Sampler	Сэмплер редактирования
Edit Scheduler	Планировщик редактирования
Base2Edit	Base2Edit (редактирование)
Applies an edit stage to your generated image using the prompt section.	Добавляет этап редактирования сгенерированного изображения, используя соответствующий раздел промпта.
When enabled, saves the image immediately before the edit stage begins.	Если включено, сохраняет изображение непосредственно перед началом этапа редактирования.
When enabled, skips ReferenceLatent for this edit stage and runs a plain refinement pass.	Если включено, пропускает ReferenceLatent на этом этапе редактирования и выполняет обычный рефайн.
Reference latent mode for Krea 2 edits. Auto uses the core Enable Reference Latents setting.	Режим референсных латентов для редактирования Krea 2. Auto использует основную настройку Enable Reference Latents.
Apply Edit After	Применять редактирование после
Where to inject the edit stage.	Куда вставить этап редактирования.
Controls how much of the edit sampling is applied.	Определяет, какая часть сэмплинга редактирования применяется.
Optional upscale of the image before the edit stage.	Необязательное увеличение изображения перед этапом редактирования.
How to upscale the image, if edit upscaling is used.	Как увеличивать изображение, если используется апскейл перед редактированием.
The model to use for the edit stage.	Модель для этапа редактирования.
VAE to use for the edit stage.	VAE для этапа редактирования.
Number of steps for the edit stage.	Число шагов этапа редактирования.
CFG Scale for the edit stage.	CFG Scale для этапа редактирования.
Sampler to use for the edit stage.	Сэмплер для этапа редактирования.
Scheduler to use for the edit stage.	Планировщик для этапа редактирования.
Edit Stages	Этапы редактирования
Additional edit stages	Дополнительные этапы редактирования
H3 Attention	H3 Attention (ускорение)
MiniMax H3 sampling accelerators. JuanAttn supports T2VA, FL2VA, and REF2VA; Sol-Attn and Spectrum are separate optional accelerators.	Ускорители сэмплинга MiniMax H3. JuanAttn поддерживает T2VA, FL2VA и REF2VA; Sol-Attn и Spectrum — отдельные опциональные ускорители.
JuanAttn (BETA)	JuanAttn (БЕТА)
H3 Sol-Attn	H3 Sol-Attn
H3 Spectrum	H3 Spectrum
H3A Window Seconds	H3A: окно, секунды
H3A Window Dense Layers	H3A: плотные слои окна
H3A Refiner Window Seconds	H3A: окно рефайнера, секунды
H3A Refiner Window Dense Layers	H3A: плотные слои окна рефайнера
H3A Window Verbose	H3A: подробный лог окна
H3A Sol Tau	H3A Sol: Tau
H3A Sol Start Percent	H3A Sol: начало (%)
H3A Sol End Percent	H3A Sol: конец (%)
H3A Sol Min Tokens	H3A Sol: мин. токенов
H3A Sol INT8 QK	H3A Sol: INT8 QK
H3A Sol INT8 PV	H3A Sol: INT8 PV
H3A Sol Sink Conditioning	H3A Sol: sink-обусловливание
H3A Sol Morton	H3A Sol: порядок Мортона
H3A Sol Morton Curve	H3A Sol: кривая Мортона
H3A Sol Dense Blocks	H3A Sol: плотные блоки
H3A Sol Tau Profile	H3A Sol: профиль Tau
H3A Sol Block Probe	H3A Sol: проверка блоков
H3A Sol Use TMA	H3A Sol: использовать TMA
H3A Sol Verbose	H3A Sol: подробный лог
H3A Spectrum Blend Weight	H3A Spectrum: вес смешивания
H3A Spectrum Degree	H3A Spectrum: степень
H3A Spectrum Ridge Lambda	H3A Spectrum: ridge lambda
H3A Spectrum Window Size	H3A Spectrum: размер окна
H3A Spectrum Flex Window	H3A Spectrum: гибкое окно
H3A Spectrum Warmup Steps	H3A Spectrum: шаги прогрева
H3A Spectrum Bootstrap First Forecast	H3A Spectrum: начальный прогноз
H3A Spectrum Tail Actual Steps	H3A Spectrum: реальные шаги в конце
H3A Spectrum Max History	H3A Spectrum: макс. история
H3A Spectrum History Storage	H3A Spectrum: хранение истории
H3A Spectrum Debug	H3A Spectrum: отладка
Loading models...	Загрузка моделей...
Chat Instructions	Инструкции чата
Instructions for how the AI should behave in chat conversations. These define the AI's personality and response style.	Инструкции о том, как ИИ должен вести себя в чате. Они задают характер ИИ и стиль ответов.
Define how the AI should behave in chat conversations	Задайте, как ИИ должен вести себя в чате
Configure the AI's chat personality and behavior	Настройте характер и поведение ИИ в чате
Chat LLM Settings	Настройки LLM для чата
Export	Экспорт
Edit	Изменить
Magic Prompt Auto Enable	Автоматически включать Magic Prompt
Automatically use Magic Prompt to rewrite your prompt before generation.	Автоматически использовать Magic Prompt для переписывания промпта перед генерацией.
MP Use Cache	MP: использовать кэш
Cache LLM results for static prompts to avoid repeated requests to LLM.	Кэшировать результаты LLM для неизменных промптов, чтобы не повторять запросы к LLM.
MP Generate Wildcard Seed	MP: новый сид вайлдкардов
Every time you press Generate, a new Wildcard Seed is generated.	При каждом нажатии Generate создаётся новый сид вайлдкардов.
MP Model ID	MP: модель LLM
Select an LLM to use for this batch	Выберите LLM для этого пакета
MP Instructions	MP: инструкция
Select a prompt to use for this batch	Выберите инструкцию для этого пакета
Link Chat & Vision Settings	Связать настройки чата и зрения
LLM Backend	Бэкенд LLM
Base URL	Базовый URL
Timeout (s)	Тайм-аут (с)
Vision Settings	Настройки зрения
Vision Backend	Бэкенд зрения
Vision Model	Модель зрения
Instructions	Инструкции
Create Custom Instruction	Создать свою инструкцию
Edit Instructions	Редактировать инструкции
Instruction Type	Тип инструкции
Feature Associations	Привязка к функциям
Associate specific instructions with each feature in MagicPrompt	Назначьте конкретные инструкции каждой функции MagicPrompt
Enhance Prompt Button	Кнопка «Улучшить промпт»
Magic Vision Button	Кнопка «Описать изображение»
Chat Mode	Режим чата
Vision Mode	Режим зрения
Image Caption	Подпись изображения
Custom Instructions	Свои инструкции
Delete All	Удалить все
No custom instructions yet. Click "Create Custom Instruction" to create one.	Своих инструкций пока нет. Нажмите «Create Custom Instruction», чтобы создать.
Reset to Defaults	Сбросить по умолчанию
Save and Close	Сохранить и закрыть
Manual Entry	Ручной ввод
AI Assisted Creation	Создание с помощью ИИ
Instruction Name*	Название инструкции*
Provide a descriptive name for this instruction (appears in selection options)	Дайте понятное название этой инструкции (оно появится в списках выбора)
Tooltip Description	Описание для подсказки
Brief explanation shown when hovering over this instruction	Краткое пояснение, которое показывается при наведении на эту инструкцию
Applicable Features*	Применимые функции*
Select the features where this instruction can be used	Выберите функции, где можно использовать эту инструкцию
Instruction Content*	Текст инструкции*
Enter the system instructions to send to the AI model	Введите системные инструкции, которые будут отправлены модели ИИ
Describe Your Desired AI Behavior*	Опишите желаемое поведение ИИ*
Provide a detailed description of how you want the AI to behave:	Подробно опишите, как должен вести себя ИИ:
Describe personality, tone, and writing style	Опишите характер, тон и стиль изложения
Specify what topics or tasks it should excel at	Укажите, в каких темах или задачах он должен быть особенно хорош
Include any specific phrases or formats it should use	Укажите конкретные фразы или форматы, которые он должен использовать
Generating your custom instruction...	Создание вашей инструкции...
Generated Instruction	Созданная инструкция
Review the generated instruction and make any desired edits	Проверьте созданную инструкцию и при необходимости отредактируйте
Regenerate	Создать заново
Save Instruction	Сохранить инструкцию
Confirm Delete	Подтвердите удаление
Are you sure you want to delete this custom instruction?	Точно удалить эту инструкцию?
This action cannot be undone.	Это действие нельзя отменить.
Choose a mode and chat with the LLM here...	Выберите режим и общайтесь с LLM здесь...
Enter base URL	Введите базовый URL
Export All Custom Instructions	Экспортировать все свои инструкции
Delete All Custom Instructions	Удалить все свои инструкции
Clear Message	Очистить сообщение
Use as Prompt	Использовать как промпт
Regenerate Image	Перегенерировать изображение
Please upload an image first to use vision mode.	Сначала загрузите изображение, чтобы использовать режим зрения.
Settings saved successfully	Настройки сохранены
-- Select a model --	-- Выберите модель --
-- Select a vision model --	-- Выберите модель зрения --
Select from a set of random words to include	Выбирает случайное слово из набора
Selects multiple options from a set of random words to include	Выбирает несколько случайных слов из набора
Cause multiple different words or phrases to be alternated between.	Чередует несколько разных слов или фраз от шага к шагу.
Have the prompt change after a given timestep.	Меняет промпт после заданного шага.
Change how strongly the model attends to a section of the prompt.	Меняет силу влияния части промпта на модель.
Select a random line from a wildcard file (presaved list of options)	Выбирает случайную строку из файла wildcard (сохранённого списка вариантов)
Select multiple random lines from a wildcard file (presaved list of options) (works same as "random" but for wildcards)	Выбирает несколько случайных строк из файла wildcard (как "random", но для wildcards)
Repeat a value several times	Повторяет значение несколько раз
Forcibly apply a preset onto the current generation (useful eg inside wildcards or other automatic inclusions - normally use the Presets UI tab)	Принудительно применяет пресет к текущей генерации (удобно внутри wildcards; обычно используют вкладку Presets)
Read a raw parameter value.	Читает значение параметра.
Set a raw parameter value directly.	Напрямую задаёт значение параметра.
Use a pretrained CLIP TI Embedding	Использует обученный CLIP TI Embedding
Forcibly apply a pretrained LoRA model (useful eg inside wildcards or other automatic inclusions - normally use the LoRAs UI tab)	Принудительно применяет LoRA (удобно внутри wildcards; обычно используют вкладку LoRAs)
Apply a different prompt to a sub-region within the image	Применяет отдельный промпт к части изображения
Create a JSON bounding box element in the current model's prompt format	Создаёт элемент bounding box в формате JSON для текущей модели
Select a sub-region inside the image and inpaint over it with a different prompt	Выделяет часть изображения и перерисовывает её другим промптом
Use an Image2Video model to extend a video repeatedly	Многократно продлевает видео моделью Image2Video
Automatically segment an area by CLIP matcher and inpaint it (optionally with a unique prompt)	Автоматически находит область через CLIP и перерисовывает её (можно со своим промптом)
Store text for reference later in the prompt	Сохраняет текст, чтобы использовать его дальше в промпте
Reference a previously saved variable later	Подставляет ранее сохранённую переменную
Store raw text for reference later in the prompt	Сохраняет исходный текст, чтобы использовать его дальше в промпте
Reference a previously saved macro	Подставляет ранее сохранённый макрос
Automatically clear part of the image to transparent (by CLIP segmentation matching) (iffy quality, prefer the Remove Background parameter over this)	Автоматически делает часть изображения прозрачной (через CLIP-сегментацию; качество ненадёжное, лучше параметр Remove Background)
Split this prompt across multiple lines of conditioning to the model (helps separate concepts for long prompts).	Разбивает промпт на несколько строк обусловливания (помогает разделять понятия в длинных промптах).
Add a section of prompt text that is only used for the Base pass (excluding refiner/i2v/etc).	Добавляет часть промпта только для базового прохода (без рефайнера, i2v и т. д.).
Add a section of prompt text that is only used for the Refine/Upscale pass.	Добавляет часть промпта только для прохода рефайна/апскейла.
Add a section of prompt text that is only used for the PiD pixel-decoder upscale pass.	Добавляет часть промпта только для апскейла пиксельным декодером PiD.
Add a section of prompt text that replaces the prompt for the image-to-video generation pass.	Добавляет текст, который заменяет промпт на этапе image-to-video.
Add a section of prompt text that replaces the prompt for the image-to-video Swap pass (eg Wan 2.2 lownoise).	Добавляет текст, который заменяет промпт на этапе Swap image-to-video (например, Wan 2.2 lownoise).
Automatically fills with the current model or LoRA's trigger phrase(s), if any.	Автоматически подставляет триггер-фразы текущей модели или LoRA, если они есть.
Add a discarded personal comment. Will not be treated as part of the 'real prompt'.	Добавляет личный комментарий, который не считается частью промпта.
# ===== Prompt toolbar and MagicPrompt Feature Settings =====
Feature Settings	Настройки функций
Enhance Prompt Instruction:	Инструкция для улучшения промпта:
Choose which instruction set to use when enhancing prompts	Выберите набор инструкций, по которым будет улучшаться промпт
Magic Vision Instruction:	Инструкция для описания изображения:
Choose which instruction set to use for image analysis	Выберите набор инструкций для анализа изображения
Enhance Prompt (Default)	Улучшение промпта (по умолчанию)
Vision (Default)	Анализ изображения (по умолчанию)
Chat (Default)	Чат (по умолчанию)
Caption (Default)	Описание изображения (по умолчанию)
Undo	Отмена
# ===== Workspaces extension (v2.6.0) =====
Workspaces	Рабочие пространства
A workspace saves your whole Generate tab so you can switch setups in one step: every setting, which settings and groups are switched on, and which presets are active. Choosing one replaces what you have now. It is not a merge like a preset.	Рабочее пространство сохраняет всю вкладку Generate, чтобы можно было переключать наборы настроек одним шагом: все параметры, какие параметры и группы включены и какие пресеты активны. При выборе пространства текущие настройки заменяются. Это не слияние, как у пресета.
Dropdown	Выпадающий список
choose a saved workspace to load it.	выберите сохранённое рабочее пространство, чтобы загрузить его.
store your current settings in the selected workspace. With none selected, it asks for a name and creates one. Shortcut: Shift+S.	сохраняет текущие настройки в выбранное рабочее пространство. Если ничего не выбрано, спросит имя и создаст новое. Горячая клавиша: Shift+S.
your settings differ from the saved workspace. Save keeps the changes. Choosing another workspace or Reload Saved Version throws them away, after asking.	настройки отличаются от сохранённого рабочего пространства. Save сохраняет изменения. Если выбрать другое пространство или Reload Saved Version, изменения будут отброшены, но сначала появится вопрос.
Save As New Workspace	Сохранить как новое рабочее пространство
copy your current settings into a new workspace, leaving the selected one as it is.	копирует текущие настройки в новое рабочее пространство, а выбранное оставляет без изменений.
Reload Saved Version	Перезагрузить сохранённую версию
discard your unsaved changes and go back to the saved settings.	отбрасывает несохранённые изменения и возвращает сохранённые настройки.
Rename Workspace	Переименовать рабочее пространство
change its name.	меняет его название.
Star Workspace	Добавить в избранное
mark it as a favorite, so it is listed first in the dropdown, under Starred.	помечает пространство как избранное, чтобы оно было в начале списка, в разделе Starred.
Unstar Workspace	Убрать из избранного
Load Part of Workspace	Загрузить часть рабочего пространства
apply only some parts of a workspace (for example just the model, or just one group) and leave everything else as it is.	применяет только выбранные части рабочего пространства (например, только модель или только одну группу), а всё остальное оставляет как есть.
Delete Workspace	Удалить рабочее пространство
remove the saved workspace. Your current settings stay as they are.	удаляет сохранённое рабочее пространство. Текущие настройки остаются как есть.
Save the current settings as a new workspace, keeping this one as it is	Сохранить текущие настройки как новое рабочее пространство, не меняя это
Throw away unsaved changes and load the latest saved version of this workspace	Отбросить несохранённые изменения и загрузить последнюю сохранённую версию этого рабочего пространства
Starred workspaces are listed first	Избранные рабочие пространства показываются первыми
Load only some parts of a workspace and leave everything else as it is	Загрузить только некоторые части рабочего пространства, а всё остальное оставить как есть
Delete this workspace. Your current settings stay as they are	Удалить это рабочее пространство. Текущие настройки останутся как есть
No workspace	Без рабочего пространства
Other workspaces	Другие рабочие пространства
Choose a workspace to load	Выберите рабочее пространство для загрузки
More workspace actions	Другие действия с рабочими пространствами
The settings differ from the saved workspace	Настройки отличаются от сохранённого рабочего пространства
Save the current settings (Shift+S)	Сохранить текущие настройки (Shift+S)
Save the current settings as a new workspace (Shift+S)	Сохранить текущие настройки как новое рабочее пространство (Shift+S)
Save the current settings to this workspace (Shift+S)	Сохранить текущие настройки в это рабочее пространство (Shift+S)
Name for the new workspace:	Название нового рабочего пространства:
New name for this workspace:	Новое название этого рабочего пространства:
`;
