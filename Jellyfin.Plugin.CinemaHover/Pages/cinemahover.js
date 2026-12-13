(function () {
    "use strict";

    const PAGE_ID =
        "cinemaHoverConfigPage";

    const configUrl = () => window.ApiClient.getUrl("CinemaHover/config");

    const I18N = {
        "fr": {
            "title": "CineHover",
            "tabs": {
                "general": "Général",
                "trailers": "Bandes-annonces",
                "performance": "Performances",
                "language": "Langue",
                "advanced": "Avancé"
            },
            "enabled": "Activer CineHover",
            "darkMode": "Thème sombre des fiches de survol",
            "disableTouch": "Désactiver sur les appareils tactiles",
            "disableUnderWidth": "Désactiver sous cette largeur (px)",
            "disableUnderWidthHelp": "Saisis 0 pour ignorer ce seuil.",
            "enableLocalTrailers": "Activer les bandes-annonces locales",
            "enableYouTubeTrailers": "Activer les bandes-annonces YouTube",
            "preferLocalTrailers": "Privilégier les bandes-annonces locales",
            "videoPreloadMode": "Préchargement vidéo",
            "none": "Aucun",
            "metadata": "Métadonnées",
            "auto": "Automatique",
            "openDelay": "Délai d’ouverture (ms)",
            "closeDelay": "Délai de fermeture (ms)",
            "cardToHoverGrace": "Délai de passage de l’affiche à la fiche (ms)",
            "localTrailerCooldown": "Intervalle entre les recherches de bandes-annonces locales (ms)",
            "youtubeRevealDelay": "Délai d’affichage de YouTube (ms)",
            "interfaceLanguage": "Langue de l’interface",
            "nativeLanguage": "Langue des pistes",
            "nativeLanguageHelp": "Les badges indiquent les pistes audio et les sous-titres disponibles dans cette langue.",
            "languageSeparator": "Séparateur des badges",
            "hoverSafeMargin": "Marge autour de la fiche (px)",
            "bridgeHoldDelay": "Délai de maintien entre l’affiche et la fiche (ms)",
            "hoverZIndex": "Ordre de superposition",
            "debug": "Journal de débogage",
            "autoRegisterWithJavaScriptInjector": "Charger CineHover via JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "Redémarre Jellyfin après avoir modifié cette option.",
            "save": "Enregistrer",
            "saved": "Réglages enregistrés. Recharge Jellyfin Web.",
            "loadError": "Chargement impossible. Vérifie ta connexion et recharge la page.",
            "saveError": "Échec de l’enregistrement. Vérifie ta connexion et tes droits d’administration."
        },
        "en": {
            "title": "CineHover",
            "tabs": {
                "general": "General",
                "trailers": "Trailers",
                "performance": "Performance",
                "language": "Language",
                "advanced": "Advanced"
            },
            "enabled": "Enable CineHover",
            "darkMode": "Dark hover panels",
            "disableTouch": "Disable on touch devices",
            "disableUnderWidth": "Disable below this width (px)",
            "disableUnderWidthHelp": "Set to 0 to ignore this threshold.",
            "enableLocalTrailers": "Enable local trailers",
            "enableYouTubeTrailers": "Enable YouTube trailers",
            "preferLocalTrailers": "Prefer local trailers",
            "videoPreloadMode": "Video preload",
            "none": "None",
            "metadata": "Metadata",
            "auto": "Automatic",
            "openDelay": "Open delay (ms)",
            "closeDelay": "Close delay (ms)",
            "cardToHoverGrace": "Time to move from poster to panel (ms)",
            "localTrailerCooldown": "Interval between local trailer lookups (ms)",
            "youtubeRevealDelay": "YouTube display delay (ms)",
            "interfaceLanguage": "Interface language",
            "nativeLanguage": "Track language",
            "nativeLanguageHelp": "Badges show audio and subtitles available in this language.",
            "languageSeparator": "Badge separator",
            "hoverSafeMargin": "Panel margin (px)",
            "bridgeHoldDelay": "Time to keep the panel open across the gap (ms)",
            "hoverZIndex": "Stacking order",
            "debug": "Debug logging",
            "autoRegisterWithJavaScriptInjector": "Load CineHover via JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "Restart Jellyfin after changing this option.",
            "save": "Save",
            "saved": "Settings saved. Reload Jellyfin Web.",
            "loadError": "Unable to load settings. Check your connection and reload the page.",
            "saveError": "Unable to save. Check your connection and administrator permissions."
        },
        "es": {
            "title": "CineHover",
            "tabs": {
                "general": "General",
                "trailers": "Tráilers",
                "performance": "Rendimiento",
                "language": "Idioma",
                "advanced": "Avanzado"
            },
            "enabled": "Activar CineHover",
            "darkMode": "Tema oscuro para las fichas",
            "disableTouch": "Desactivar en dispositivos táctiles",
            "disableUnderWidth": "Desactivar por debajo de este ancho (px)",
            "disableUnderWidthHelp": "Usa 0 para ignorar este límite.",
            "enableLocalTrailers": "Activar tráilers locales",
            "enableYouTubeTrailers": "Activar tráilers de YouTube",
            "preferLocalTrailers": "Preferir tráilers locales",
            "videoPreloadMode": "Precarga de vídeo",
            "none": "Ninguna",
            "metadata": "Metadatos",
            "auto": "Automática",
            "openDelay": "Retardo de apertura (ms)",
            "closeDelay": "Retardo de cierre (ms)",
            "cardToHoverGrace": "Tiempo para pasar del cartel a la ficha (ms)",
            "localTrailerCooldown": "Intervalo entre búsquedas de tráilers locales (ms)",
            "youtubeRevealDelay": "Retardo de YouTube (ms)",
            "interfaceLanguage": "Idioma de la interfaz",
            "nativeLanguage": "Idioma de las pistas",
            "nativeLanguageHelp": "Las etiquetas indican el audio y los subtítulos disponibles en este idioma.",
            "languageSeparator": "Separador de etiquetas",
            "hoverSafeMargin": "Margen de la ficha (px)",
            "bridgeHoldDelay": "Tiempo de espera entre cartel y ficha (ms)",
            "hoverZIndex": "Orden de superposición",
            "debug": "Registro de depuración",
            "autoRegisterWithJavaScriptInjector": "Cargar CineHover mediante JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "Reinicia Jellyfin después de cambiar esta opción.",
            "save": "Guardar",
            "saved": "Ajustes guardados. Recarga Jellyfin Web.",
            "loadError": "No se pudieron cargar los ajustes. Comprueba la conexión y recarga la página.",
            "saveError": "No se pudo guardar. Comprueba la conexión y los permisos de administración."
        },
        "de": {
            "title": "CineHover",
            "tabs": {
                "general": "Allgemein",
                "trailers": "Trailer",
                "performance": "Leistung",
                "language": "Sprache",
                "advanced": "Erweitert"
            },
            "enabled": "CineHover aktivieren",
            "darkMode": "Dunkle Vorschaukarten",
            "disableTouch": "Auf Touchgeräten deaktivieren",
            "disableUnderWidth": "Unterhalb dieser Breite deaktivieren (px)",
            "disableUnderWidthHelp": "Mit 0 wird dieser Grenzwert ignoriert.",
            "enableLocalTrailers": "Lokale Trailer aktivieren",
            "enableYouTubeTrailers": "YouTube-Trailer aktivieren",
            "preferLocalTrailers": "Lokale Trailer bevorzugen",
            "videoPreloadMode": "Video vorladen",
            "none": "Aus",
            "metadata": "Metadaten",
            "auto": "Automatisch",
            "openDelay": "Verzögerung beim Öffnen (ms)",
            "closeDelay": "Verzögerung beim Schließen (ms)",
            "cardToHoverGrace": "Zeit für den Wechsel vom Poster zur Vorschau (ms)",
            "localTrailerCooldown": "Abstand zwischen lokalen Trailer-Suchen (ms)",
            "youtubeRevealDelay": "Verzögerung für YouTube (ms)",
            "interfaceLanguage": "Oberflächensprache",
            "nativeLanguage": "Sprache der Spuren",
            "nativeLanguageHelp": "Die Symbole zeigen verfügbare Tonspuren und Untertitel in dieser Sprache an.",
            "languageSeparator": "Trennzeichen",
            "hoverSafeMargin": "Abstand zur Vorschau (px)",
            "bridgeHoldDelay": "Haltezeit zwischen Poster und Vorschau (ms)",
            "hoverZIndex": "Stapelreihenfolge",
            "debug": "Debug-Protokoll",
            "autoRegisterWithJavaScriptInjector": "CineHover über JavaScript Injector laden",
            "autoRegisterWithJavaScriptInjectorHelp": "Starte Jellyfin nach einer Änderung dieser Option neu.",
            "save": "Speichern",
            "saved": "Einstellungen gespeichert. Lade Jellyfin Web neu.",
            "loadError": "Laden fehlgeschlagen. Prüfe die Verbindung und lade die Seite neu.",
            "saveError": "Speichern fehlgeschlagen. Prüfe die Verbindung und deine Administratorrechte."
        },
        "it": {
            "title": "CineHover",
            "tabs": {
                "general": "Generale",
                "trailers": "Trailer",
                "performance": "Prestazioni",
                "language": "Lingua",
                "advanced": "Avanzate"
            },
            "enabled": "Attiva CineHover",
            "darkMode": "Tema scuro per le schede",
            "disableTouch": "Disattiva sui dispositivi touch",
            "disableUnderWidth": "Disattiva sotto questa larghezza (px)",
            "disableUnderWidthHelp": "Usa 0 per ignorare la soglia.",
            "enableLocalTrailers": "Attiva i trailer locali",
            "enableYouTubeTrailers": "Attiva i trailer di YouTube",
            "preferLocalTrailers": "Preferisci i trailer locali",
            "videoPreloadMode": "Precaricamento video",
            "none": "Nessuno",
            "metadata": "Metadati",
            "auto": "Automatico",
            "openDelay": "Ritardo di apertura (ms)",
            "closeDelay": "Ritardo di chiusura (ms)",
            "cardToHoverGrace": "Tempo per passare dalla locandina alla scheda (ms)",
            "localTrailerCooldown": "Intervallo tra le ricerche di trailer locali (ms)",
            "youtubeRevealDelay": "Ritardo di YouTube (ms)",
            "interfaceLanguage": "Lingua dell’interfaccia",
            "nativeLanguage": "Lingua delle tracce",
            "nativeLanguageHelp": "Le etichette indicano audio e sottotitoli disponibili in questa lingua.",
            "languageSeparator": "Separatore delle etichette",
            "hoverSafeMargin": "Margine della scheda (px)",
            "bridgeHoldDelay": "Tempo di attesa tra locandina e scheda (ms)",
            "hoverZIndex": "Ordine di sovrapposizione",
            "debug": "Registro di debug",
            "autoRegisterWithJavaScriptInjector": "Carica CineHover tramite JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "Riavvia Jellyfin dopo aver modificato questa opzione.",
            "save": "Salva",
            "saved": "Impostazioni salvate. Ricarica Jellyfin Web.",
            "loadError": "Caricamento non riuscito. Verifica la connessione e ricarica la pagina.",
            "saveError": "Salvataggio non riuscito. Verifica la connessione e i privilegi di amministratore."
        },
        "pt": {
            "title": "CineHover",
            "tabs": {
                "general": "Geral",
                "trailers": "Trailers",
                "performance": "Desempenho",
                "language": "Idioma",
                "advanced": "Avançado"
            },
            "enabled": "Ativar CineHover",
            "darkMode": "Tema escuro para os cartões",
            "disableTouch": "Desativar em dispositivos com tela sensível ao toque",
            "disableUnderWidth": "Desativar abaixo desta largura (px)",
            "disableUnderWidthHelp": "Use 0 para ignorar este limite.",
            "enableLocalTrailers": "Ativar trailers locais",
            "enableYouTubeTrailers": "Ativar trailers do YouTube",
            "preferLocalTrailers": "Preferir trailers locais",
            "videoPreloadMode": "Pré-carregamento de vídeo",
            "none": "Nenhum",
            "metadata": "Metadados",
            "auto": "Automático",
            "openDelay": "Atraso na abertura (ms)",
            "closeDelay": "Atraso no fechamento (ms)",
            "cardToHoverGrace": "Tempo para passar do pôster ao cartão (ms)",
            "localTrailerCooldown": "Intervalo entre buscas de trailers locais (ms)",
            "youtubeRevealDelay": "Atraso do YouTube (ms)",
            "interfaceLanguage": "Idioma da interface",
            "nativeLanguage": "Idioma das faixas",
            "nativeLanguageHelp": "Os indicadores mostram o áudio e as legendas disponíveis neste idioma.",
            "languageSeparator": "Separador de indicadores",
            "hoverSafeMargin": "Margem do cartão (px)",
            "bridgeHoldDelay": "Tempo de espera entre o pôster e o cartão (ms)",
            "hoverZIndex": "Ordem de sobreposição",
            "debug": "Registro de depuração",
            "autoRegisterWithJavaScriptInjector": "Carregar o CineHover via JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "Reinicie o Jellyfin após alterar esta opção.",
            "save": "Salvar",
            "saved": "Configurações salvas. Recarregue o Jellyfin Web.",
            "loadError": "Falha ao carregar. Verifique a conexão e recarregue a página.",
            "saveError": "Falha ao salvar. Verifique a conexão e as permissões de administrador."
        },
        "nl": {
            "title": "CineHover",
            "tabs": {
                "general": "Algemeen",
                "trailers": "Trailers",
                "performance": "Prestaties",
                "language": "Taal",
                "advanced": "Geavanceerd"
            },
            "enabled": "CineHover inschakelen",
            "darkMode": "Donkere voorbeeldkaarten",
            "disableTouch": "Uitschakelen op aanraakschermen",
            "disableUnderWidth": "Uitschakelen onder deze breedte (px)",
            "disableUnderWidthHelp": "Gebruik 0 om deze grens te negeren.",
            "enableLocalTrailers": "Lokale trailers inschakelen",
            "enableYouTubeTrailers": "YouTube-trailers inschakelen",
            "preferLocalTrailers": "Voorkeur voor lokale trailers",
            "videoPreloadMode": "Video vooraf laden",
            "none": "Geen",
            "metadata": "Metagegevens",
            "auto": "Automatisch",
            "openDelay": "Vertraging bij openen (ms)",
            "closeDelay": "Vertraging bij sluiten (ms)",
            "cardToHoverGrace": "Tijd om van poster naar kaart te gaan (ms)",
            "localTrailerCooldown": "Interval tussen zoekacties naar lokale trailers (ms)",
            "youtubeRevealDelay": "Vertraging voor YouTube (ms)",
            "interfaceLanguage": "Interfacetaal",
            "nativeLanguage": "Taal van de sporen",
            "nativeLanguageHelp": "Labels tonen welke audio en ondertiteling in deze taal beschikbaar zijn.",
            "languageSeparator": "Scheidingsteken",
            "hoverSafeMargin": "Marge rond de kaart (px)",
            "bridgeHoldDelay": "Wachttijd tussen poster en kaart (ms)",
            "hoverZIndex": "Stapelvolgorde",
            "debug": "Foutopsporingslogboek",
            "autoRegisterWithJavaScriptInjector": "CineHover laden via JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "Herstart Jellyfin nadat je deze optie hebt gewijzigd.",
            "save": "Opslaan",
            "saved": "Instellingen opgeslagen. Herlaad Jellyfin Web.",
            "loadError": "Laden mislukt. Controleer de verbinding en herlaad de pagina.",
            "saveError": "Opslaan mislukt. Controleer de verbinding en je beheerdersrechten."
        },
        "pl": {
            "title": "CineHover",
            "tabs": {
                "general": "Ogólne",
                "trailers": "Zwiastuny",
                "performance": "Wydajność",
                "language": "Język",
                "advanced": "Zaawansowane"
            },
            "enabled": "Włącz CineHover",
            "darkMode": "Ciemne karty podglądu",
            "disableTouch": "Wyłącz na urządzeniach dotykowych",
            "disableUnderWidth": "Wyłącz poniżej tej szerokości (px)",
            "disableUnderWidthHelp": "Wpisz 0, aby pominąć ten próg.",
            "enableLocalTrailers": "Włącz lokalne zwiastuny",
            "enableYouTubeTrailers": "Włącz zwiastuny z YouTube",
            "preferLocalTrailers": "Preferuj lokalne zwiastuny",
            "videoPreloadMode": "Wstępne ładowanie wideo",
            "none": "Brak",
            "metadata": "Metadane",
            "auto": "Automatyczne",
            "openDelay": "Opóźnienie otwierania (ms)",
            "closeDelay": "Opóźnienie zamykania (ms)",
            "cardToHoverGrace": "Czas na przejście z plakatu na kartę (ms)",
            "localTrailerCooldown": "Odstęp między wyszukiwaniami lokalnych zwiastunów (ms)",
            "youtubeRevealDelay": "Opóźnienie wyświetlania YouTube (ms)",
            "interfaceLanguage": "Język interfejsu",
            "nativeLanguage": "Język ścieżek",
            "nativeLanguageHelp": "Etykiety wskazują dostępne ścieżki audio i napisy w tym języku.",
            "languageSeparator": "Separator etykiet",
            "hoverSafeMargin": "Margines karty (px)",
            "bridgeHoldDelay": "Czas oczekiwania między plakatem a kartą (ms)",
            "hoverZIndex": "Kolejność warstw",
            "debug": "Dziennik debugowania",
            "autoRegisterWithJavaScriptInjector": "Wczytaj CineHover przez JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "Po zmianie tej opcji uruchom ponownie Jellyfin.",
            "save": "Zapisz",
            "saved": "Zapisano ustawienia. Odśwież Jellyfin Web.",
            "loadError": "Nie udało się wczytać ustawień. Sprawdź połączenie i odśwież stronę.",
            "saveError": "Nie udało się zapisać ustawień. Sprawdź połączenie i uprawnienia administratora."
        },
        "ru": {
            "title": "CineHover",
            "tabs": {
                "general": "Общие",
                "trailers": "Трейлеры",
                "performance": "Производительность",
                "language": "Язык",
                "advanced": "Дополнительно"
            },
            "enabled": "Включить CineHover",
            "darkMode": "Тёмная тема карточек",
            "disableTouch": "Отключить на сенсорных устройствах",
            "disableUnderWidth": "Отключить при ширине меньше указанной (px)",
            "disableUnderWidthHelp": "Укажите 0, чтобы не учитывать этот порог.",
            "enableLocalTrailers": "Включить локальные трейлеры",
            "enableYouTubeTrailers": "Включить трейлеры YouTube",
            "preferLocalTrailers": "Предпочитать локальные трейлеры",
            "videoPreloadMode": "Предзагрузка видео",
            "none": "Нет",
            "metadata": "Метаданные",
            "auto": "Автоматически",
            "openDelay": "Задержка открытия (ms)",
            "closeDelay": "Задержка закрытия (ms)",
            "cardToHoverGrace": "Время перехода от постера к карточке (ms)",
            "localTrailerCooldown": "Интервал поиска локальных трейлеров (ms)",
            "youtubeRevealDelay": "Задержка показа YouTube (ms)",
            "interfaceLanguage": "Язык интерфейса",
            "nativeLanguage": "Язык дорожек",
            "nativeLanguageHelp": "Метки показывают доступные звуковые дорожки и субтитры на этом языке.",
            "languageSeparator": "Разделитель меток",
            "hoverSafeMargin": "Отступ вокруг карточки (px)",
            "bridgeHoldDelay": "Время ожидания между постером и карточкой (ms)",
            "hoverZIndex": "Порядок наложения",
            "debug": "Журнал отладки",
            "autoRegisterWithJavaScriptInjector": "Загружать CineHover через JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "После изменения этого параметра перезапустите Jellyfin.",
            "save": "Сохранить",
            "saved": "Настройки сохранены. Обновите Jellyfin Web.",
            "loadError": "Не удалось загрузить настройки. Проверьте подключение и обновите страницу.",
            "saveError": "Не удалось сохранить настройки. Проверьте подключение и права администратора."
        },
        "ar": {
            "title": "CineHover",
            "tabs": {
                "general": "عام",
                "trailers": "المقاطع الدعائية",
                "performance": "الأداء",
                "language": "اللغة",
                "advanced": "متقدم"
            },
            "enabled": "تفعيل CineHover",
            "darkMode": "المظهر الداكن لبطاقات المعاينة",
            "disableTouch": "تعطيل على الأجهزة اللمسية",
            "disableUnderWidth": "تعطيل إذا كان العرض أقل من هذه القيمة (px)",
            "disableUnderWidthHelp": "أدخل 0 لتجاهل هذا الحد.",
            "enableLocalTrailers": "تفعيل المقاطع الدعائية المحلية",
            "enableYouTubeTrailers": "تفعيل المقاطع الدعائية من YouTube",
            "preferLocalTrailers": "تفضيل المقاطع الدعائية المحلية",
            "videoPreloadMode": "التحميل المسبق للفيديو",
            "none": "بدون",
            "metadata": "البيانات الوصفية",
            "auto": "تلقائي",
            "openDelay": "تأخير الفتح (ms)",
            "closeDelay": "تأخير الإغلاق (ms)",
            "cardToHoverGrace": "مهلة الانتقال من الملصق إلى البطاقة (ms)",
            "localTrailerCooldown": "الفاصل بين عمليات البحث عن المقاطع المحلية (ms)",
            "youtubeRevealDelay": "تأخير عرض YouTube (ms)",
            "interfaceLanguage": "لغة الواجهة",
            "nativeLanguage": "لغة المسارات",
            "nativeLanguageHelp": "تُظهر الشارات الصوت والترجمة المتاحين بهذه اللغة.",
            "languageSeparator": "الفاصل بين الشارات",
            "hoverSafeMargin": "هامش البطاقة (px)",
            "bridgeHoldDelay": "مهلة الانتظار بين الملصق والبطاقة (ms)",
            "hoverZIndex": "ترتيب الطبقات",
            "debug": "سجل تصحيح الأخطاء",
            "autoRegisterWithJavaScriptInjector": "تحميل CineHover عبر JavaScript Injector",
            "autoRegisterWithJavaScriptInjectorHelp": "أعد تشغيل Jellyfin بعد تغيير هذا الخيار.",
            "save": "حفظ",
            "saved": "حُفظت الإعدادات. أعد تحميل Jellyfin Web.",
            "loadError": "تعذّر تحميل الإعدادات. تحقّق من الاتصال وأعد تحميل الصفحة.",
            "saveError": "تعذّر الحفظ. تحقّق من الاتصال وصلاحيات المسؤول."
        },
        "zh": {
            "title": "CineHover",
            "tabs": {
                "general": "常规",
                "trailers": "预告片",
                "performance": "性能",
                "language": "语言",
                "advanced": "高级"
            },
            "enabled": "启用 CineHover",
            "darkMode": "深色预览卡片",
            "disableTouch": "在触屏设备上禁用",
            "disableUnderWidth": "低于此宽度时禁用 (px)",
            "disableUnderWidthHelp": "设为 0 可忽略此限制。",
            "enableLocalTrailers": "启用本地预告片",
            "enableYouTubeTrailers": "启用 YouTube 预告片",
            "preferLocalTrailers": "优先使用本地预告片",
            "videoPreloadMode": "视频预加载",
            "none": "不预加载",
            "metadata": "元数据",
            "auto": "自动",
            "openDelay": "打开延迟 (ms)",
            "closeDelay": "关闭延迟 (ms)",
            "cardToHoverGrace": "从海报移到卡片的宽限时间 (ms)",
            "localTrailerCooldown": "本地预告片搜索间隔 (ms)",
            "youtubeRevealDelay": "YouTube 显示延迟 (ms)",
            "interfaceLanguage": "界面语言",
            "nativeLanguage": "音轨和字幕语言",
            "nativeLanguageHelp": "标签显示该语言的可用音轨和字幕。",
            "languageSeparator": "标签分隔符",
            "hoverSafeMargin": "卡片边距 (px)",
            "bridgeHoldDelay": "海报与卡片之间的等待时间 (ms)",
            "hoverZIndex": "堆叠顺序",
            "debug": "调试日志",
            "autoRegisterWithJavaScriptInjector": "通过 JavaScript Injector 加载 CineHover",
            "autoRegisterWithJavaScriptInjectorHelp": "更改此选项后请重启 Jellyfin。",
            "save": "保存",
            "saved": "设置已保存。请刷新 Jellyfin Web。",
            "loadError": "加载失败。请检查连接并刷新页面。",
            "saveError": "保存失败。请检查连接和管理员权限。"
        },
        "ja": {
            "title": "CineHover",
            "tabs": {
                "general": "一般",
                "trailers": "予告編",
                "performance": "パフォーマンス",
                "language": "言語",
                "advanced": "詳細設定"
            },
            "enabled": "CineHover を有効にする",
            "darkMode": "プレビューカードをダーク表示にする",
            "disableTouch": "タッチ端末では無効にする",
            "disableUnderWidth": "この幅未満では無効にする (px)",
            "disableUnderWidthHelp": "0 にするとこの制限を無視します。",
            "enableLocalTrailers": "ローカルの予告編を有効にする",
            "enableYouTubeTrailers": "YouTube の予告編を有効にする",
            "preferLocalTrailers": "ローカルの予告編を優先する",
            "videoPreloadMode": "動画の先読み",
            "none": "なし",
            "metadata": "メタデータ",
            "auto": "自動",
            "openDelay": "表示までの遅延 (ms)",
            "closeDelay": "閉じるまでの遅延 (ms)",
            "cardToHoverGrace": "ポスターからカードに移動する猶予時間 (ms)",
            "localTrailerCooldown": "ローカルの予告編を検索する間隔 (ms)",
            "youtubeRevealDelay": "YouTube の表示遅延 (ms)",
            "interfaceLanguage": "表示言語",
            "nativeLanguage": "音声と字幕の言語",
            "nativeLanguageHelp": "この言語で利用できる音声と字幕をバッジで示します。",
            "languageSeparator": "バッジの区切り文字",
            "hoverSafeMargin": "カードの余白 (px)",
            "bridgeHoldDelay": "ポスターとカードの間での待機時間 (ms)",
            "hoverZIndex": "重なり順",
            "debug": "デバッグログ",
            "autoRegisterWithJavaScriptInjector": "JavaScript Injector で CineHover を読み込む",
            "autoRegisterWithJavaScriptInjectorHelp": "変更後は Jellyfin を再起動してください。",
            "save": "保存",
            "saved": "設定を保存しました。Jellyfin Web を再読み込みしてください。",
            "loadError": "読み込めませんでした。接続を確認し、ページを再読み込みしてください。",
            "saveError": "保存できませんでした。接続と管理者権限を確認してください。"
        },
        "ko": {
            "title": "CineHover",
            "tabs": {
                "general": "일반",
                "trailers": "예고편",
                "performance": "성능",
                "language": "언어",
                "advanced": "고급"
            },
            "enabled": "CineHover 사용",
            "darkMode": "어두운 미리보기 카드",
            "disableTouch": "터치 기기에서 비활성화",
            "disableUnderWidth": "이 너비 미만에서 비활성화 (px)",
            "disableUnderWidthHelp": "0으로 설정하면 이 제한을 무시합니다.",
            "enableLocalTrailers": "로컬 예고편 사용",
            "enableYouTubeTrailers": "YouTube 예고편 사용",
            "preferLocalTrailers": "로컬 예고편 우선",
            "videoPreloadMode": "동영상 미리 불러오기",
            "none": "없음",
            "metadata": "메타데이터",
            "auto": "자동",
            "openDelay": "열기 지연 (ms)",
            "closeDelay": "닫기 지연 (ms)",
            "cardToHoverGrace": "포스터에서 카드로 이동할 수 있는 시간 (ms)",
            "localTrailerCooldown": "로컬 예고편 검색 간격 (ms)",
            "youtubeRevealDelay": "YouTube 표시 지연 (ms)",
            "interfaceLanguage": "인터페이스 언어",
            "nativeLanguage": "트랙 언어",
            "nativeLanguageHelp": "이 언어로 제공되는 오디오와 자막이 배지에 표시됩니다.",
            "languageSeparator": "배지 구분 기호",
            "hoverSafeMargin": "카드 여백 (px)",
            "bridgeHoldDelay": "포스터와 카드 사이의 대기 시간 (ms)",
            "hoverZIndex": "겹침 순서",
            "debug": "디버그 로그",
            "autoRegisterWithJavaScriptInjector": "JavaScript Injector로 CineHover 불러오기",
            "autoRegisterWithJavaScriptInjectorHelp": "이 옵션을 변경한 후 Jellyfin을 다시 시작하세요.",
            "save": "저장",
            "saved": "설정이 저장되었습니다. Jellyfin Web을 새로 고치세요.",
            "loadError": "불러오지 못했습니다. 연결을 확인하고 페이지를 새로 고치세요.",
            "saveError": "저장하지 못했습니다. 연결과 관리자 권한을 확인하세요."
        }
    };

    function getPage() {
        return document.getElementById(
            PAGE_ID
        );
    }

    function getLang(config) {
        const value = config?.InterfaceLanguage;
        if (Object.hasOwn(I18N, value)) return value;
        const locale = document.documentElement.lang || navigator.language || "en";
        const code = locale.toLowerCase().split(/[-_]/)[0];
        return Object.hasOwn(I18N, code) ? code : "en";
    }

    function getText(dict, key) {
        return key
            .split(".")
            .reduce(
                (value, part) => value?.[part],
                dict
            );
    }

    function applyLanguage(page, config) {
        const lang =
            getLang(config);

        page.lang = lang;
        page.dir = lang === "ar" ? "rtl" : "ltr";
        const dict =
            I18N[lang];

        page
            .querySelectorAll("[data-i18n]")
            .forEach(el => {
                const key =
                    el.getAttribute("data-i18n");

                const value =
                    getText(dict, key);

                if (value) {
                    el.textContent =
                        value;
                }
            });
    }

    function setValue(page, id, value) {
        const el =
            page.querySelector(`#${id}`);

        if (!el) {
            return;
        }

        if (el.type === "checkbox") {
            el.checked =
                Boolean(value);

            return;
        }

        el.value =
            value ?? "";
    }

    function getBool(page, id) {
        return Boolean(
            page.querySelector(`#${id}`)?.checked
        );
    }

    function getString(page, id, fallback = "") {
        const value =
            page.querySelector(`#${id}`)?.value;

        return value ?? fallback;
    }

    function getNumber(page, id, fallback = 0) {
        const value =
            Number(
                page.querySelector(`#${id}`)?.value
            );

        return Number.isFinite(value)
            ? value
            : fallback;
    }

    function loadConfig() {
        return window.ApiClient.getJSON(configUrl());
    }

    function saveConfig(config) {
        return window.ApiClient.ajax({
            type: "POST",
            url: configUrl(),
            contentType: "application/json",
            data: JSON.stringify(config)
        });
    }

    function fillForm(page, config) {
        setValue(page, "Enabled", config.Enabled);
        setValue(page, "DarkMode", config.DarkMode === true);
        setValue(page, "DisableOnTouchDevices", config.DisableOnTouchDevices);
        setValue(page, "DisableUnderWidth", config.DisableUnderWidth);

        setValue(page, "EnableLocalTrailers", config.EnableLocalTrailers);
        setValue(page, "EnableYouTubeTrailers", config.EnableYouTubeTrailers);
        setValue(page, "PreferLocalTrailers", config.PreferLocalTrailers);
        setValue(page, "VideoPreloadMode", config.VideoPreloadMode || "none");

        setValue(page, "OpenDelay", config.OpenDelay);
        setValue(page, "CloseDelay", config.CloseDelay);
        setValue(page, "CardToHoverGrace", config.CardToHoverGrace);
        setValue(page, "LocalTrailerCooldownMs", config.LocalTrailerCooldownMs);
        setValue(page, "YouTubeRevealDelay", config.YouTubeRevealDelay);

        setValue(page, "InterfaceLanguage", config.InterfaceLanguage || "auto");
        setValue(page, "NativeLanguage", config.NativeLanguage || "auto");
        setValue(page, "LanguageSeparator", config.LanguageSeparator || " • ");

        setValue(page, "HoverSafeMargin", config.HoverSafeMargin);
        setValue(page, "BridgeHoldDelay", config.BridgeHoldDelay);
        setValue(page, "HoverZIndex", config.HoverZIndex);
        setValue(page, "Debug", config.Debug);
        setValue(page, "AutoRegisterWithJavaScriptInjector", config.AutoRegisterWithJavaScriptInjector !== false);

        applyLanguage(
            page,
            config
        );
    }

    function readForm(page, currentConfig) {
        const config = {
            ...currentConfig
        };

        config.Enabled =
            getBool(page, "Enabled");

        config.DarkMode = getBool(page, "DarkMode");

        config.DisableOnTouchDevices =
            getBool(page, "DisableOnTouchDevices");

        config.DisableUnderWidth =
            getNumber(page, "DisableUnderWidth", 0);

        config.EnableLocalTrailers =
            getBool(page, "EnableLocalTrailers");

        config.EnableYouTubeTrailers =
            getBool(page, "EnableYouTubeTrailers");

        config.PreferLocalTrailers =
            getBool(page, "PreferLocalTrailers");

        config.VideoPreloadMode =
            getString(page, "VideoPreloadMode", "none");

        config.OpenDelay =
            getNumber(page, "OpenDelay", 180);

        config.CloseDelay =
            getNumber(page, "CloseDelay", 120);

        config.CardToHoverGrace =
            getNumber(page, "CardToHoverGrace", 420);

        config.LocalTrailerCooldownMs =
            getNumber(page, "LocalTrailerCooldownMs", 800);

        config.YouTubeRevealDelay =
            getNumber(page, "YouTubeRevealDelay", 950);

        config.InterfaceLanguage = getString(page, "InterfaceLanguage", "auto");
        config.NativeLanguage = getString(page, "NativeLanguage", "auto");

        config.LanguageSeparator =
            getString(page, "LanguageSeparator", " • ") || " • ";

        config.HoverSafeMargin =
            getNumber(page, "HoverSafeMargin", 70);

        config.BridgeHoldDelay =
            getNumber(page, "BridgeHoldDelay", 520);

        config.HoverZIndex =
            getNumber(page, "HoverZIndex", 999999);

        config.AutoRegisterWithJavaScriptInjector = getBool(page, "AutoRegisterWithJavaScriptInjector");

        config.Debug =
            getBool(page, "Debug");

        return config;
    }

    function bindTabs(page) {
        if (page.dataset.cinemaHoverTabsBound === "true") {
            return;
        }

        page.dataset.cinemaHoverTabsBound =
            "true";

        const buttons =
            page.querySelectorAll(
                ".cinemaHoverTabButton"
            );

        const panels =
            page.querySelectorAll(
                ".cinemaHoverTabPanel"
            );

        buttons.forEach(button => {
            button.addEventListener(
                "click",
                () => {
                    const tab =
                        button.getAttribute("data-tab");

                    buttons.forEach(btn =>
                        btn.classList.toggle(
                            "active",
                            btn === button
                        )
                    );

                    panels.forEach(panel =>
                        panel.classList.toggle(
                            "active",
                            panel.getAttribute("data-panel") === tab
                        )
                    );
                }
            );
        });
    }

    async function init() {
        const page =
            getPage();

        if (!page) {
            return;
        }

        if (page.dataset.cinemaHoverInitialized === "true") {
            return;
        }

        page.dataset.cinemaHoverInitialized =
            "true";

        bindTabs(
            page
        );

        const status = page.querySelector("#cinemaHoverStatus");
        const submit = page.querySelector("button[type=submit]");
        submit.disabled = true;
        let config;
        try {
            config = await loadConfig();
        } catch {
            status.textContent = I18N[getLang()].loadError;
            delete page.dataset.cinemaHoverInitialized;
            return;
        }
        submit.disabled = false;
        page.querySelector("#InterfaceLanguage").addEventListener("change", event => {
            applyLanguage(page, { InterfaceLanguage: event.target.value });
            status.textContent = "";
        });

        fillForm(
            page,
            config
        );

        page
            .querySelector("#cinemaHoverConfigForm")
            ?.addEventListener(
                "submit",
                async event => {
                    event.preventDefault();

                    const newConfig =
                        readForm(
                            page,
                            config
                        );

                    submit.disabled = true;
                    status.textContent = "";
                    try {
                        await saveConfig(newConfig);
                    } catch {
                        status.textContent = I18N[getLang(config)].saveError;
                        return;
                    } finally {
                        submit.disabled = false;
                    }

                    config =
                        newConfig;

                    applyLanguage(
                        page,
                        config
                    );

                    status.textContent = I18N[getLang(config)].saved;
                },
                { passive: false }
            );
    }

    document.addEventListener(
        "viewshow",
        event => {
            if (
                event.target &&
                event.target.id === PAGE_ID
            ) {
                init();
            }
        }
    );

    if (document.readyState !== "loading") {
        init();
    } else {
        document.addEventListener(
            "DOMContentLoaded",
            init,
            { once: true }
        );
    }
})();