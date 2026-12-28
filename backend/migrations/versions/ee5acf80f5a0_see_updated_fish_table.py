"""see_updated_fish_table

Revision ID: ee5acf80f5a0
Revises: b5d285948db9
Create Date: 2026-12-28 11:43:07.629260

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'ee5acf80f5a0'
down_revision: Union[str, Sequence[str], None] = 'b5d285948db9'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


fish_table = sa.table(
    "fish",
    sa.column("id", sa.Integer),
    sa.column("latin_name", sa.String),
    sa.column("is_invasive", sa.Boolean),
    sa.column("min_protection_length", sa.Numeric),
    sa.column("max_protection_length", sa.Numeric),
    sa.column("image", sa.String),
    sa.column("created_at", sa.DateTime),
    sa.column("modified_at", sa.DateTime),
)

translation_table = sa.table(
    "fish_translations",
    sa.column("fish_id", sa.Integer),
    sa.column("language", sa.String),
    sa.column("name", sa.String),
    sa.column("family", sa.String),
    sa.column("habitat_type", sa.String),
    sa.column("description", sa.Text),
    sa.column("is_published", sa.Boolean),
    sa.column("created_at", sa.DateTime),
    sa.column("modified_at", sa.DateTime),
)

# (latin_name, is_invasive, min_length_cm, {language: (name, family, habitat, description)})
FISH = [
    ("Esox lucius", False, 45, {
        "pl": ("Szczupak", "szczupakowate", "jeziora, starorzecza i wolne rzeki z roślinnością",
               "Drapieżnik o wydłużonym ciele i szerokim, spłaszczonym pysku. Zwykle czeka w ukryciu wśród roślin i atakuje z zaskoczenia."),
        "en": ("Northern pike", "Esocidae", "lakes, oxbows and slow rivers with vegetation",
               "A long-bodied predator with a broad, flat snout. It usually waits hidden among plants and strikes by surprise."),
    }),
    ("Sander lucioperca", False, 45, {
        "pl": ("Sandacz", "okoniowate", "duże rzeki, jeziora i zbiorniki zaporowe",
               "Drapieżnik z dwiema płetwami grzbietowymi i wyraźnymi kłami. Dobrze radzi sobie przy słabym świetle i w mętnej wodzie."),
        "en": ("Zander", "Percidae", "large rivers, lakes and dam reservoirs",
               "A predator with two dorsal fins and prominent canine teeth. It copes well in low light and murky water."),
    }),
    ("Silurus glanis", False, 70, {
        "pl": ("Sum", "sumowate", "duże rzeki, jeziora i zbiorniki zaporowe",
               "Bardzo duża ryba bez łusek, z szeroką głową i wąsami. Najaktywniejsza o zmierzchu i w nocy."),
        "en": ("Wels catfish", "Siluridae", "large rivers, lakes and dam reservoirs",
               "A very large scaleless fish with a wide head and barbels. It is most active at dusk and at night."),
    }),
    ("Leuciscus aspius", False, 40, {
        "pl": ("Boleń", "karpiowate", "średnie i duże rzeki oraz zbiorniki przepływowe",
               "Smukła, srebrzysta ryba polująca na drobne ryby, często tuż pod powierzchnią, co słychać jako głośne pluski."),
        "en": ("Asp", "Cyprinidae", "medium and large rivers and flow-through reservoirs",
               "A slender silvery fish that hunts small fish, often just below the surface with loud splashes."),
    }),
    ("Tinca tinca", False, 25, {
        "pl": ("Lin", "karpiowate", "płytkie, zarośnięte jeziora i starorzecza",
               "Krępa ryba o oliwkowym ubarwieniu, drobnych łuskach i śluzowatej skórze. Żeruje głównie przy dnie."),
        "en": ("Tench", "Cyprinidae", "shallow weedy lakes and oxbows",
               "A stocky olive fish with tiny scales and slimy skin. It feeds mainly near the bottom."),
    }),
    ("Thymallus thymallus", False, 30, {
        "pl": ("Lipień", "łososiowate", "czyste, chłodne i dobrze natlenione rzeki",
               "Rozpoznasz go po wysokiej płetwie grzbietowej. Jest wrażliwy na zanieczyszczenie wody."),
        "en": ("Grayling", "Salmonidae", "clean, cool and well-oxygenated rivers",
               "Recognisable by its tall dorsal fin. It is sensitive to water pollution."),
    }),
    ("Salmo trutta m. fario", False, 30, {
        "pl": ("Pstrąg potokowy", "łososiowate", "chłodne potoki i rzeki o kamienistym dnie",
               "Ryba z ciemnymi i czerwonymi kropkami na bokach. W dorzeczach górnej Wisły, Sanu i części dorzecza Odry wymiar ochronny wynosi 25 cm."),
        "en": ("Brown trout", "Salmonidae", "cold streams and rivers with stony beds",
               "A fish with dark and red spots on its sides. In the upper Vistula, San and parts of the Oder basin the minimum size is 25 cm."),
    }),
    ("Perca fluviatilis", False, None, {
        "pl": ("Okoń", "okoniowate", "jeziora, rzeki i stawy",
               "Ma ciemne pionowe pasy i czerwonawe płetwy brzuszne. Młode osobniki często pływają w stadach."),
        "en": ("European perch", "Percidae", "lakes, rivers and ponds",
               "It has dark vertical bars and reddish pelvic fins. Young fish often swim in shoals."),
    }),
    ("Cyprinus carpio", False, None, {
        "pl": ("Karp", "karpiowate", "ciepłe stawy, jeziora i wolne rzeki",
               "Masywna ryba z dwiema parami wąsików. W Polsce od wieków hodowana w stawach."),
        "en": ("Common carp", "Cyprinidae", "warm ponds, lakes and slow rivers",
               "A heavy-bodied fish with two pairs of barbels. It has been farmed in Polish ponds for centuries."),
    }),
    ("Pseudorasbora parva", True, None, {
        "pl": ("Czebaczek amurski", "karpiowate", "stawy, kanały i wolne rzeki",
               "Mała ryba pochodząca z Azji, która szybko się rozmnaża. Gatunek inwazyjny: nie przenoś go do innych wód."),
        "en": ("Topmouth gudgeon", "Cyprinidae", "ponds, canals and slow rivers",
               "A small fish from Asia that breeds quickly. Invasive species: do not move it to other waters."),
    }),
    ("Perccottus glenii", True, None, {
        "pl": ("Trawianka", "Odontobutidae", "płytkie, zarośnięte zbiorniki i starorzecza",
               "Niewielki drapieżnik z dużą głową, odporny na niedobór tlenu. Gatunek inwazyjny: nie przenoś go do innych wód."),
        "en": ("Amur sleeper", "Odontobutidae", "shallow weedy ponds and oxbows",
               "A small large-headed predator that tolerates low oxygen. Invasive species: do not move it to other waters."),
    }),
    ("Ameiurus nebulosus", True, None, {
        "pl": ("Sumik karłowaty", "sumikowate", "stawy, jeziora i wolne rzeki",
               "Mała ryba z wąsami, sprowadzona z Ameryki Północnej. Ma ostre kolce w płetwach. Gatunek inwazyjny."),
        "en": ("Brown bullhead", "Ictaluridae", "ponds, lakes and slow rivers",
               "A small barbelled fish introduced from North America, with sharp fin spines. Invasive species."),
    }),
    ("Lepomis gibbosus", True, None, {
        "pl": ("Bass słoneczny", "bassowate", "ciepłe, płytkie wody z roślinnością",
               "Niewielka, kolorowa ryba z Ameryki Północnej. Zjada ikrę i narybek. Gatunek inwazyjny."),
        "en": ("Pumpkinseed", "Centrarchidae", "warm shallow waters with vegetation",
               "A small colourful fish from North America that eats eggs and fry. Invasive species."),
    }),
]


def upgrade() -> None:
    connection = op.get_bind()

    for latin_name, is_invasive, min_length, translations in FISH:
        fish_id = connection.execute(
            fish_table.insert()
            .values(
                latin_name=latin_name,
                is_invasive=is_invasive,
                min_protection_length=min_length,
                max_protection_length=None,
                image="",
                created_at=sa.func.now(),
                modified_at=sa.func.now(),
            )
            .returning(fish_table.c.id)
        ).scalar_one()

        for language, (name, family, habitat_type, description) in translations.items():
            connection.execute(
                translation_table.insert().values(
                    fish_id=fish_id,
                    language=language,
                    name=name,
                    family=family,
                    habitat_type=habitat_type,
                    description=description,
                    is_published=True,
                    created_at=sa.func.now(),
                    modified_at=sa.func.now(),
                )
            )


def downgrade() -> None:
    seeded_ids = sa.select(fish_table.c.id).where(
        fish_table.c.latin_name.in_([fish[0] for fish in FISH])
    )
    op.execute(translation_table.delete().where(translation_table.c.fish_id.in_(seeded_ids)))
    op.execute(fish_table.delete().where(fish_table.c.latin_name.in_([fish[0] for fish in FISH])))
