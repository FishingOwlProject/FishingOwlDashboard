"""Seed fishing methods and fishing techniques

Revision ID: b80b495170c7
Revises: 856679360fbe
Create Date: 2026-12-30 23:29:48.938773

"""
from typing import Sequence, Union
from datetime import datetime, timezone

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b80b495170c7'
down_revision: Union[str, Sequence[str], None] = '856679360fbe'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

SEED_DATE = datetime(2026, 12, 30, 12, 0, tzinfo=timezone.utc)

METHODS = [
    {
        "pl": (
            "Wędkarstwo spławikowe",
            "Wędkarstwo spławikowe polega na podawaniu przynęty "
            "na określonej głębokości przy użyciu spławika, który "
            "jednocześnie pełni funkcję sygnalizatora brań. "
            "Metoda pozwala na precyzyjne obserwowanie zachowania "
            "ryb podczas pobierania pokarmu.\n\n"
            "Sprawdza się zarówno na wodach stojących, jak i "
            "płynących. Jest szczególnie popularna podczas połowu "
            "płoci, leszczy, karasi i linów.\n\n"
            "Przed rozpoczęciem łowienia warto dokładnie zbadać "
            "głębokość łowiska i dostosować do niej położenie "
            "spławika. Zmiana głębokości prowadzenia przynęty "
            "może znacząco wpłynąć na liczbę brań.",
        ),
        "en": (
            "Float fishing",
            "Float fishing involves presenting bait at a selected "
            "depth using a float that also acts as a bite indicator. "
            "The method allows anglers to observe subtle movements "
            "caused by fish taking the bait.\n\n"
            "It is suitable for both still and moving waters. "
            "Common target species include roach, bream, crucian "
            "carp and tench.\n\n"
            "Before fishing, measure the depth of the swim and "
            "adjust the float accordingly. Changing the depth "
            "at which the bait is presented can significantly "
            "improve the number of bites.",
        ),
        "techniques": [
            {
                "pl": (
                    "Łowienie batem",
                    "Bat to wędka bez kołowrotka, w której żyłka "
                    "przymocowana jest bezpośrednio do szczytówki. "
                    "Pozwala na szybkie i dokładne podawanie "
                    "przynęty w wybranym miejscu.\n\n"
                    "Technika sprawdza się podczas połowu niewielkich "
                    "ryb w pobliżu brzegu. Jest dobrym wyborem dla "
                    "początkujących ze względu na prostotę obsługi.",
                ),
                "en": (
                    "Whip fishing",
                    "A whip is a fishing rod without a reel, with "
                    "the line attached directly to the rod tip. "
                    "It allows quick and accurate bait presentation "
                    "in a selected area.\n\n"
                    "This technique is particularly effective for "
                    "catching smaller fish close to the bank. Its "
                    "simplicity makes it suitable for beginners.",
                ),
            },
            {
                "pl": (
                    "Metoda odległościowa",
                    "Metoda odległościowa umożliwia łowienie ryb "
                    "znajdujących się daleko od brzegu. Wykorzystuje "
                    "się wędkę z kołowrotkiem oraz spławik typu "
                    "waggler, mocowany dolnym końcem do żyłki.\n\n"
                    "Istotnym elementem techniki jest zatopienie "
                    "żyłki po wykonaniu rzutu, co ogranicza wpływ "
                    "wiatru na położenie spławika.",
                ),
                "en": (
                    "Waggler fishing",
                    "Waggler fishing allows anglers to reach fish "
                    "feeding farther from the bank. It uses a rod "
                    "and reel together with a float attached to "
                    "the line at its lower end.\n\n"
                    "Sinking the line after casting helps reduce "
                    "the effect of wind on the position of the float.",
                ),
            },
            {
                "pl": (
                    "Przepływanka",
                    "Przepływanka polega na prowadzeniu przynęty "
                    "zgodnie z nurtem rzeki. Spławik przemieszcza "
                    "się wraz z wodą, pozwalając przynęcie pokonywać "
                    "kolejne fragmenty łowiska.\n\n"
                    "Ważne jest kontrolowanie napięcia żyłki oraz "
                    "prędkości spływania przynęty. Technika sprawdza "
                    "się między innymi podczas połowu kleni i jazi.",
                ),
                "en": (
                    "Trotting",
                    "Trotting involves allowing the bait to travel "
                    "downstream with the current. The float moves "
                    "along the river, covering different parts "
                    "of the swim.\n\n"
                    "Controlling line tension and the speed of "
                    "the drifting bait is important. This technique "
                    "is useful when targeting chub and ide.",
                ),
            },
        ],
    },
    {
        "pl": (
            "Wędkarstwo gruntowe",
            "Wędkarstwo gruntowe polega na umieszczeniu przynęty "
            "na dnie zbiornika wodnego lub w jego bezpośrednim "
            "sąsiedztwie. Do utrzymania przynęty w wybranym miejscu "
            "wykorzystuje się ciężarek lub koszyczek zanętowy.\n\n"
            "Brania można obserwować za pomocą szczytówki wędki "
            "lub dodatkowych sygnalizatorów. Metoda jest często "
            "stosowana podczas połowu karpi, leszczy i brzan.\n\n"
            "Duże znaczenie ma wybór odpowiedniego miejsca, "
            "regularne nęcenie oraz dostosowanie ciężaru obciążenia "
            "do głębokości i siły nurtu.",
        ),
        "en": (
            "Bottom fishing",
            "Bottom fishing involves presenting bait on or near "
            "the bottom of a body of water. A weight or feeder "
            "keeps the bait in the selected position.\n\n"
            "Bites can be detected through movements of the rod "
            "tip or additional bite indicators. This method is "
            "commonly used for carp, bream and barbel.\n\n"
            "Choosing the right location, feeding consistently "
            "and adjusting the weight to the depth and current "
            "are important factors.",
        ),
        "techniques": [
            {
                "pl": (
                    "Feeder klasyczny",
                    "Feeder wykorzystuje koszyczek zanętowy oraz "
                    "elastyczną szczytówkę sygnalizującą brania. "
                    "Koszyczek dostarcza zanętę w pobliże przynęty "
                    "umieszczonej na haczyku.\n\n"
                    "Regularne rzuty w ten sam punkt pozwalają "
                    "stopniowo budować łowisko i utrzymywać ryby "
                    "w obszarze żerowania.",
                ),
                "en": (
                    "Cage feeder fishing",
                    "Cage feeder fishing uses a feeder and a "
                    "sensitive rod tip to indicate bites. The "
                    "feeder delivers groundbait close to the "
                    "baited hook.\n\n"
                    "Repeated casts to the same spot gradually "
                    "build up a feeding area and help keep fish "
                    "interested.",
                ),
            },
            {
                "pl": (
                    "Method feeder",
                    "Method feeder wykorzystuje płaski podajnik, "
                    "na którym formuje się porcję zanęty lub pelletu. "
                    "Przynęta haczykowa znajduje się w jej "
                    "bezpośrednim sąsiedztwie.\n\n"
                    "Przed zarzuceniem warto sprawdzić konsystencję "
                    "zanęty. Powinna utrzymać się podczas rzutu "
                    "i stopniowo rozpadać po opadnięciu na dno.",
                ),
                "en": (
                    "Method feeder fishing",
                    "Method feeder fishing uses a flatbed feeder "
                    "carrying a portion of groundbait or pellets. "
                    "The hookbait is positioned close to the feed.\n\n"
                    "Check the consistency of the mixture before "
                    "casting. It should remain attached during "
                    "the cast and gradually break down on the bottom.",
                ),
            },
            {
                "pl": (
                    "Gruntówka z ciężarkiem przelotowym",
                    "W tej technice żyłka może swobodnie przesuwać "
                    "się przez element obciążający. Dzięki temu "
                    "ryba podczas pobierania przynęty początkowo "
                    "odczuwa mniejszy opór ciężarka.\n\n"
                    "Po zarzuceniu należy delikatnie napiąć żyłkę "
                    "i obserwować sygnalizator brań. Zarówno jego "
                    "uniesienie, jak i opadnięcie może oznaczać branie.",
                ),
                "en": (
                    "Running ledger",
                    "In this technique, the main line slides freely "
                    "through a running weight or ring. This reduces "
                    "the initial resistance felt by a fish taking "
                    "the bait.\n\n"
                    "After casting, gently tighten the line and "
                    "watch the bite indicator. Both rising and "
                    "falling movements may indicate a bite.",
                ),
            },
        ],
    },
    {
        "pl": (
            "Spinning",
            "Spinning jest aktywną metodą połowu polegającą na "
            "wielokrotnym zarzucaniu i prowadzeniu sztucznej "
            "przynęty. Jej ruch ma przypominać naturalny pokarm "
            "ryb drapieżnych lub prowokować je do ataku.\n\n"
            "Do popularnych przynęt należą gumy, woblery, "
            "błystki obrotowe i wahadłowe. Najczęściej poławiane "
            "gatunki to szczupak, okoń, sandacz i boleń.\n\n"
            "Podczas łowienia warto zmieniać tempo prowadzenia, "
            "głębokość oraz kierunek rzutów. Szczególną uwagę "
            "należy zwrócić na okolice roślinności, zatopionych "
            "przeszkód i zmian ukształtowania dna.",
        ),
        "en": (
            "Spinning",
            "Spinning is an active fishing method based on "
            "repeatedly casting and retrieving artificial lures. "
            "Their movement is designed to imitate natural prey "
            "or provoke predatory fish into striking.\n\n"
            "Popular lures include soft plastics, plugs, spinners "
            "and spoons. Common target species include pike, "
            "perch, zander and asp.\n\n"
            "Try varying the retrieve speed, fishing depth and "
            "casting direction. Pay particular attention to "
            "vegetation, submerged structures and changes "
            "in bottom depth.",
        ),
        "techniques": [
            {
                "pl": (
                    "Jigowanie",
                    "Jigowanie polega na skokowym prowadzeniu "
                    "przynęty wyposażonej w obciążenie. Wędkarz "
                    "unosi przynętę, a następnie pozwala jej "
                    "swobodnie lub w sposób kontrolowany opadać.\n\n"
                    "Wiele brań następuje podczas opadu. Warto "
                    "obserwować linkę i reagować na jej nagłe "
                    "zatrzymanie lub nietypowe poluzowanie.",
                ),
                "en": (
                    "Jigging",
                    "Jigging involves moving a weighted lure "
                    "in a series of lifts and drops. The angler "
                    "raises the lure and allows it to sink freely "
                    "or under controlled tension.\n\n"
                    "Many bites occur during the drop. Watch "
                    "the line for sudden stops or unexpected slack.",
                ),
            },
            {
                "pl": (
                    "Twitching",
                    "Twitching polega na wykonywaniu krótkich "
                    "szarpnięć szczytówką wędki podczas prowadzenia "
                    "woblera. Przynęta wykonuje nieregularne ruchy "
                    "na boki, przypominające zachowanie osłabionej ryby.\n\n"
                    "Ważnym elementem są przerwy pomiędzy "
                    "szarpnięciami. To właśnie podczas zatrzymania "
                    "przynęty drapieżnik często decyduje się na atak.",
                ),
                "en": (
                    "Twitching",
                    "Twitching involves making short movements "
                    "with the rod tip while retrieving a lure. "
                    "The lure darts from side to side, imitating "
                    "the movements of an injured fish.\n\n"
                    "Pauses between twitches are important. "
                    "Predators often strike when the lure stops.",
                ),
            },
            {
                "pl": (
                    "Drop shot",
                    "Drop shot to technika, w której ciężarek "
                    "znajduje się na końcu linki, a haczyk z "
                    "przynętą jest zamocowany powyżej niego.\n\n"
                    "Delikatne ruchy szczytówki pozwalają animować "
                    "przynętę bez znacznego przemieszczania ciężarka. "
                    "Technika sprawdza się podczas precyzyjnego "
                    "obławiania niewielkich obszarów.",
                ),
                "en": (
                    "Drop shot fishing",
                    "Drop shot fishing uses a weight attached "
                    "to the end of the line, with the baited hook "
                    "positioned above it.\n\n"
                    "Gentle rod tip movements animate the lure "
                    "without significantly moving the weight. "
                    "This technique is useful for targeting "
                    "small areas precisely.",
                ),
            },
        ],
    },
    {
        "pl": (
            "Wędkarstwo muchowe",
            "Wędkarstwo muchowe polega na wykorzystaniu sztucznych "
            "much imitujących owady, ich stadia rozwojowe oraz "
            "inne organizmy stanowiące pokarm ryb. Podczas rzutu "
            "wykorzystywana jest masa specjalnej linki muchowej.\n\n"
            "Metoda kojarzona jest przede wszystkim z połowem "
            "pstrągów i lipieni, jednak pozwala również na "
            "skuteczne łowienie innych gatunków ryb.\n\n"
            "Dobór odpowiedniej muchy zależy od aktywności ryb, "
            "warunków panujących nad wodą oraz rodzaju dostępnego "
            "pokarmu.",
        ),
        "en": (
            "Fly fishing",
            "Fly fishing uses artificial flies that imitate "
            "insects, their developmental stages and other "
            "organisms eaten by fish. The weight of a specialised "
            "fly line carries the fly during the cast.\n\n"
            "This method is particularly associated with trout "
            "and grayling fishing, although it can also be used "
            "to catch many other species.\n\n"
            "Choosing the right fly depends on fish activity, "
            "water conditions and the available food sources.",
        ),
        "techniques": [
            {
                "pl": (
                    "Sucha mucha",
                    "Sucha mucha imituje owady znajdujące się "
                    "na powierzchni wody. Wędkarz obserwuje "
                    "przynętę i reaguje na moment jej pobrania "
                    "przez rybę.\n\n"
                    "Kluczowe znaczenie ma naturalny spływ muchy "
                    "z nurtem oraz ograniczenie wpływu linki "
                    "na jej ruch.",
                ),
                "en": (
                    "Dry fly fishing",
                    "A dry fly imitates insects resting on the "
                    "water surface. The angler watches the fly "
                    "and reacts when a fish takes it.\n\n"
                    "A natural drift is essential. The influence "
                    "of the fly line on the movement of the fly "
                    "should be kept to a minimum.",
                ),
            },
            {
                "pl": (
                    "Nimfa",
                    "Nimfa imituje wodne stadia rozwojowe owadów. "
                    "Przynęta prowadzona jest pod powierzchnią "
                    "wody, często w pobliżu dna.\n\n"
                    "Technika wymaga dostosowania obciążenia muchy "
                    "do głębokości i prędkości nurtu oraz uważnej "
                    "obserwacji zmian napięcia przyponu.",
                ),
                "en": (
                    "Nymph fishing",
                    "A nymph imitates the immature aquatic stages "
                    "of insects. The fly is presented below the "
                    "surface, often close to the riverbed.\n\n"
                    "The weight of the fly should be adjusted "
                    "to the depth and current. Changes in leader "
                    "tension can indicate a bite.",
                ),
            },
            {
                "pl": (
                    "Streamer",
                    "Streamer to sztuczna mucha imitująca niewielką "
                    "rybę, pijawkę lub inny ruchliwy organizm wodny. "
                    "Stosowana jest przede wszystkim podczas połowu "
                    "ryb drapieżnych.\n\n"
                    "Przynętę można prowadzić krótkimi lub długimi "
                    "pociągnięciami linki, zmieniając tempo i długość "
                    "przerw pomiędzy ruchami.",
                ),
                "en": (
                    "Streamer fishing",
                    "A streamer is an artificial fly that imitates "
                    "a small fish, leech or another moving aquatic "
                    "organism. It is commonly used to target "
                    "predatory fish.\n\n"
                    "Retrieve the fly using short or long strips "
                    "of line, varying the speed and the duration "
                    "of pauses between movements.",
                ),
            },
        ],
    },
    {
        "pl": (
            "Trolling",
            "Trolling polega na holowaniu przynęty za poruszającą "
            "się łodzią. Pozwala na przeszukiwanie rozległych "
            "obszarów zbiornika oraz prowadzenie przynęty "
            "na różnych głębokościach.\n\n"
            "Metoda wykorzystywana jest między innymi podczas "
            "połowu szczupaków, sandaczy i sumów. O pracy przynęty "
            "decydują jej konstrukcja, prędkość łodzi oraz długość "
            "wypuszczonej linki.\n\n"
            "Przed rozpoczęciem połowu należy sprawdzić regulamin "
            "danego łowiska i upewnić się, że stosowanie trollingu "
            "jest na nim dozwolone.",
        ),
        "en": (
            "Trolling",
            "Trolling involves pulling a lure behind a moving "
            "boat. It allows anglers to cover large areas of "
            "water and present lures at different depths.\n\n"
            "This method is used to target species such as pike, "
            "zander and catfish. Lure design, boat speed and "
            "the length of line released influence lure action.\n\n"
            "Before fishing, check the regulations of the selected "
            "water to make sure that trolling is permitted.",
        ),
        "techniques": [
            {
                "pl": (
                    "Trolling z wolną linką",
                    "Przynęta holowana jest bezpośrednio za łodzią "
                    "bez dodatkowych urządzeń zagłębiających. "
                    "Głębokość jej pracy zależy między innymi "
                    "od konstrukcji przynęty i długości linki.\n\n"
                    "Warto obserwować drgania szczytówki, które "
                    "mogą pomóc w rozpoznaniu nieprawidłowej pracy "
                    "przynęty lub zaczepienia roślinności.",
                ),
                "en": (
                    "Flatline trolling",
                    "The lure is pulled directly behind the boat "
                    "without additional diving devices. Its running "
                    "depth depends on factors such as lure design "
                    "and the length of line released.\n\n"
                    "Watching rod tip vibrations can help detect "
                    "changes in lure action or vegetation caught "
                    "on the hooks.",
                ),
            },
            {
                "pl": (
                    "Trolling z planerem bocznym",
                    "Planer boczny umożliwia odsunięcie linki "
                    "z przynętą od toru poruszającej się łodzi. "
                    "Pozwala to zwiększyć szerokość obławianego "
                    "obszaru.\n\n"
                    "Podczas wykonywania zakrętów należy pamiętać, "
                    "że przynęty po zewnętrznej stronie łuku "
                    "poruszają się szybciej niż po stronie wewnętrznej.",
                ),
                "en": (
                    "Planer board trolling",
                    "A planer board moves the fishing line away "
                    "from the path of the boat. This increases "
                    "the width of the area covered while trolling.\n\n"
                    "When turning, remember that lures on the "
                    "outside of the turn travel faster than those "
                    "on the inside.",
                ),
            },
            {
                "pl": (
                    "Trolling z downriggerem",
                    "Downrigger to urządzenie umożliwiające "
                    "prowadzenie przynęty na wybranej głębokości "
                    "za pomocą ciężarka opuszczanego na osobnej "
                    "lince.\n\n"
                    "Żyłka wędki umieszczona jest w specjalnym "
                    "klipsie, który powinien zwolnić ją podczas "
                    "brania. Dzięki temu możliwy jest hol ryby "
                    "bez dodatkowego obciążenia downriggera.",
                ),
                "en": (
                    "Downrigger trolling",
                    "A downrigger is a device that allows a lure "
                    "to be presented at a selected depth using "
                    "a weight lowered on a separate cable.\n\n"
                    "The fishing line is attached to a release "
                    "clip that should open when a fish strikes. "
                    "The angler can then fight the fish without "
                    "the additional downrigger weight.",
                ),
            },
        ],
    },
]



def upgrade() -> None:
    bind = op.get_bind()

    for method in METHODS:
        existing_method_ids = bind.execute(
            sa.text("""
                SELECT DISTINCT fishing_method_id
                FROM fishing_method_translations
                WHERE
                    (language = 'pl' AND LOWER(TRIM(title)) = LOWER(:title_pl))
                    OR
                    (language = 'en' AND LOWER(TRIM(title)) = LOWER(:title_en))
            """),
            {
                "title_pl": method["pl"][0],
                "title_en": method["en"][0],
            },
        ).scalars().all()

        if len(existing_method_ids) > 1:
            raise RuntimeError(
                f"Multiple matching fishing methods: {method['pl'][0]}"
            )

        if existing_method_ids:
            method_id = existing_method_ids[0]

        else:
            method_id = bind.execute(
                sa.text("""
                    INSERT INTO fishing_methods (
                        created_at,
                        modified_at
                    )
                    VALUES (
                        :created_at,
                        NULL
                    )
                    RETURNING id
                """),
                {"created_at": SEED_DATE},
            ).scalar_one()

            for language in ("pl", "en"):
                title, content = method[language]

                bind.execute(
                    sa.text("""
                        INSERT INTO fishing_method_translations (
                            fishing_method_id,
                            title,
                            content,
                            language,
                            is_published,
                            created_at,
                            modified_at
                        )
                        VALUES (
                            :method_id,
                            :title,
                            :content,
                            :language,
                            TRUE,
                            :created_at,
                            NULL
                        )
                    """),
                    {
                        "method_id": method_id,
                        "title": title,
                        "content": content,
                        "language": language,
                        "created_at": SEED_DATE,
                    },
                )

        for technique in method["techniques"]:
            existing_technique = bind.execute(
                sa.text("""
                    SELECT ft.id
                    FROM fishing_techniques ft
                    JOIN fishing_technique_translations ftt
                        ON ftt.fishing_technique_id = ft.id
                    WHERE ft.fishing_method_id = :method_id
                    AND (
                        (
                            ftt.language = 'pl'
                            AND LOWER(TRIM(ftt.title)) = LOWER(:title_pl)
                        )
                        OR
                        (
                            ftt.language = 'en'
                            AND LOWER(TRIM(ftt.title)) = LOWER(:title_en)
                        )
                    )
                    LIMIT 1
                """),
                {
                    "method_id": method_id,
                    "title_pl": technique["pl"][0],
                    "title_en": technique["en"][0],
                },
            ).scalar_one_or_none()

            if existing_technique is not None:
                continue

            technique_id = bind.execute(
                sa.text("""
                    INSERT INTO fishing_techniques (
                        fishing_method_id,
                        created_at,
                        modified_at
                    )
                    VALUES (
                        :method_id,
                        :created_at,
                        NULL
                    )
                    RETURNING id
                """),
                {
                    "method_id": method_id,
                    "created_at": SEED_DATE,
                },
            ).scalar_one()

            for language in ("pl", "en"):
                title, content = technique[language]

                bind.execute(
                    sa.text("""
                        INSERT INTO fishing_technique_translations (
                            fishing_technique_id,
                            title,
                            content,
                            language,
                            is_published,
                            created_at,
                            modified_at
                        )
                        VALUES (
                            :technique_id,
                            :title,
                            :content,
                            :language,
                            TRUE,
                            :created_at,
                            NULL
                        )
                    """),
                    {
                        "technique_id": technique_id,
                        "title": title,
                        "content": content,
                        "language": language,
                        "created_at": SEED_DATE,
                    },
                )



def downgrade() -> None:
    bind = op.get_bind()

    for method in METHODS:
        for technique in method["techniques"]:
            bind.execute(
                sa.text("""
                    DELETE FROM fishing_techniques ft
                    WHERE ft.created_at = :created_at
                    AND ft.modified_at IS NULL
                    AND (
                        SELECT COUNT(*)
                        FROM fishing_technique_translations ftt
                        WHERE ftt.fishing_technique_id = ft.id
                        AND ftt.modified_at IS NULL
                        AND ftt.is_published IS TRUE
                        AND (
                            (
                                ftt.language = 'pl'
                                AND ftt.title = :title_pl
                                AND ftt.content = :content_pl
                            )
                            OR
                            (
                                ftt.language = 'en'
                                AND ftt.title = :title_en
                                AND ftt.content = :content_en
                            )
                        )
                    ) = 2
                """),
                {
                    "created_at": SEED_DATE,
                    "title_pl": technique["pl"][0],
                    "content_pl": technique["pl"][1],
                    "title_en": technique["en"][0],
                    "content_en": technique["en"][1],
                },
            )

    for method in METHODS:
        bind.execute(
            sa.text("""
                DELETE FROM fishing_methods fm
                WHERE fm.created_at = :created_at
                AND fm.modified_at IS NULL
                AND NOT EXISTS (
                    SELECT 1
                    FROM fishing_techniques ft
                    WHERE ft.fishing_method_id = fm.id
                )
                AND (
                    SELECT COUNT(*)
                    FROM fishing_method_translations fmt
                    WHERE fmt.fishing_method_id = fm.id
                    AND fmt.modified_at IS NULL
                    AND fmt.is_published IS TRUE
                    AND (
                        (
                            fmt.language = 'pl'
                            AND fmt.title = :title_pl
                            AND fmt.content = :content_pl
                        )
                        OR
                        (
                            fmt.language = 'en'
                            AND fmt.title = :title_en
                            AND fmt.content = :content_en
                        )
                    )
                ) = 2
            """),
            {
                "created_at": SEED_DATE,
                "title_pl": method["pl"][0],
                "content_pl": method["pl"][1],
                "title_en": method["en"][0],
                "content_en": method["en"][1],
            },
        )