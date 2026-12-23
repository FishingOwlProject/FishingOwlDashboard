"""Seed protected_catches table

Revision ID: ff4d1b44469b
Revises: 66006af6dbc8
Create Date: 2026-12-17 14:25:10.878207

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

from utils import get_current_time


# revision identifiers, used by Alembic.
revision: str = 'ff4d1b44469b'
down_revision: Union[str, Sequence[str], None] = '66006af6dbc8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    now = get_current_time()

    op.add_column(
        "protected_catches",
        sa.Column(
            "order_number",
            sa.Integer(),
            nullable=False,
            server_default="0",
        ),
    )
    

    protected_catches_table = sa.table(
        'protected_catches',
        sa.Column('language', sa.Text),
        sa.Column('is_published', sa.Boolean),
        sa.Column('section_title', sa.Text),
        sa.Column('section_content', sa.Text),
        sa.Column('created_at', sa.DateTime(timezone=True)),
        sa.Column('modified_at', sa.DateTime(timezone=True)),
        sa.Column('order_number', sa.Integer)
    )

    op.bulk_insert(
        protected_catches_table,
        [
            {
                'language': 'pl',
                'is_published': True,
                'section_title': 'CO ROBIĆ, GDY ZŁOWISZ GATUNEK CHRONIONY',
                'section_content':
                    """Ryby chronione to są ryby zagrożone wyginięciem lub stanowią unikalny element rodzimej ichtiofauny. Ich celowe łowienie, niszczenie siedlisk czy tarlisk jest surowo zabronione.\nPrzykładowe ryby chronione w Polsce: \n• Jesiotr ostronosy (zachodni) – potężna, wręcz legendarna ryba dwuśrodowiskowa, która po latach całkowitego wyginięcia w polskich rzekach jest obecnie intensywnie reintrodukowana. \n• Strzebla błotna – niewielka, reliktowa rybka żyjąca w silnie zarastających, małych zbiornikach i torfowiskach. \n• Koza złotawa – mały, skryty gatunek denny, niezwykle wrażliwy na zanieczyszczenia wód. \n• Minóg (np. minóg strumieniowy, rzeczny, morski) – choć systematycznie to nie ryby, a bezszczękowce, żyją w tych samych środowiskach i wszystkie są objęte ścisłą ochroną\n• Piekielnica – ryba z rodziny karpiowatych, charakterystyczna ze względu na podwójną, ciemną linię boczną. Żyje w czystych, szybko płynących rzekach. • Różanka – unikalna ryba, która do rozrodu potrzebuje małży (skójek lub szczeżui), w których wnętrzu składa ikrę.\n• Ciosa – ryba o specyficznym, szablastym kształcie ciała, chroniona we wszystkich wodach śródlądowych (z wyjątkiem określonych przepisami wód Zalewu Wiślanego).\n• Głowacz białopłetwy i pręgopłetwy – małe ryby denne, zasiedlające czyste, dobrze natlenione potoki górskie i rzeki pogórza.\n• Koza pospolita, śliz, piskorz – popularne ryby małych cieków wodnych, często mylone przez początkujących z rybami żywcowymi.
                    """,
                'created_at':  now,
                'modified_at': None,
                'order_number': 1
            },

            {
                'language': 'pl',
                'is_published': True,
                'section_title': 'CO ROBIĆ',
                'section_content':
                    """1. Natychmiastowe uwolnienie ryby\n\n• Zrezygnuj z mierzenia i ważenia ryby. Każda sekunda poza wodą zmniejsza jej szanse na przeżycie\n• Kategorycznie zabrania się wkładania ryby do siatki – musi wrócić do wody natychmiast po odhaczeniu.\n2. Bezpieczne podebranie i manipulacja\nSposób, w jaki obchodzisz się z rybą, decyduje o jej przetrwaniu:\n• Mokre ręce to podstawa: Zanim dotkniesz ryby, zawsze zmocz dłonie w wodzie. Sucha skóra uszkadza warstwę śluzu ryby, co wystawia ją na śmiertelne infekcje grzybicze i bakteryjne.\n• Używaj podbieraka z miękką siatką: Najlepiej sprawdza się siatka gumowana, która nie rani łusek.\n• Nie kładź ryby na suchym piasku, ziemi ani trawie: Użyj specjalnej maty karpiowej (wcześniej zmoczonej) lub odhaczaj rybę bezpośrednio w wodzie.\n3. Delikatne odhaczanie\n• Użyj narzędzi: Wyciągaj haczyk za pomocą szczypiec, peanu lub wypychacza. Rób to zdecydowanie, ale delikatnie.\n• Głębokie połknięcie: Jeśli ryba głęboko połknęła haczyk lub kotwiczkę, nie szarp za żyłkę i nie wyciągaj jej na siłę. Odetnij żyłkę jak najbliżej pyska ryby. Soki trawienne ryby często radzą sobie z metalem, a rany po szarpaniu bywają śmiertelne.\n4. Prawidłowa reanimacja i wypuszczenie\nNigdy nie wrzucaj ryby do wody „z impetem”.\n• Przytrzymaj rybę w wodzie: Skieruj ją głową pod prąd (jeśli łowisz w rzece). Woda musi swobodnie przepływać przez skrzela.\n• Czekaj, aż nabierze sił: Trzymaj rybę delikatnie pod brzuch i za nasadę ogona, aż sama odzyska siły i energicznym ruchem odpłynie z Twoich rąk.
                    """,
                'created_at': now,
                'modified_at': None,
                'order_number': 2
            },
            {
                'language': 'pl',
                'is_published': True,
                'section_title': 'CO ROBIĆ, GDY ZŁOWISZ RYBĘ ZNAKOWANĄ',
                'section_content':
                    """Naukowcy oznakowali znaczkami zewnętrznymi i wypuścili do dorzecza Wisły oraz rzek pomorskich 20 tysięcy sztuk troci wędrownej. Oraz 700 sztuk narybku jesiotra ostronosego, do dorzecza Odry.\nInformacje o złowionych oznakowanych rybach mogą pomóc w określeniu efektów zarybień, oraz pomóc określić tempo wzrostu ryb i dostarczyć informacji o trasach ich wędrówek.
                    """,
                'created_at': now,
                'modified_at': None,
                'order_number': 3
            },

            {
                'language': 'pl',
                'is_published': True,
                'section_title': 'CO ROBIĆ W PRZYPADKU KAŻEJ RYBY ZNAKOWANEJ',
                'section_content':
                    """• Zanotuj datę i miejsce złowienia.\n\n• Zmierz długość ryby - od początku zamkniętego pyska do końca najdłuższego promienia płetwy ogonowej.\n• Zapisz masę ciała ryby oraz zanotuj jej płeć (jeśli potrafisz rozróżnić).\n• Zrób zdjęcie znaczka ichtiologicznego i wraz z opisem ryby wyślij do Morskiego Instytutu Rybackiego w Gdyni.\nWażne! W przypadku złowienia oznakowanego jesiotra ostronosego należy zrobić zdjęcie znaczka z widocznym numerem. A następnie jak najszybciej, delikatnie wypuścić rybę z powrotem do wody.
                    """,
                'created_at': now,
                'modified_at': None,
                'order_number': 4
            },
        ]
    )
    


def downgrade() -> None:
    conn = op.get_bind()

    conn.execute(
        """
            DELETE * FROM protected_catches
            WHERE section_title in ("CO ROBIĆ, GDY ZŁOWISZ GATUNEK CHRONIONY", "CO ROBIĆ", "CO ROBIĆ, GDY ZŁOWISZ RYBĘ ZNAKOWAN", "CO ROBIĆ W PRZYPADKU KAŻEJ RYBY ZNAKOWANEJ")
        """
    )

