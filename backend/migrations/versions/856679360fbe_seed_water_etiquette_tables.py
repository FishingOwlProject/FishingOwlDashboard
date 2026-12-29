"""Seed water etiquette tables

Revision ID: 856679360fbe
Revises: c3a9e1f6d420
Create Date: 2026-12-29 18:19:37.636949

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '856679360fbe'
down_revision: Union[str, Sequence[str], None] = 'c3a9e1f6d420'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


EN = 'en'
PL = 'pl'

TIPS = [
    ('Take your litter home',
     'Leave the bank cleaner than you found it. Take all rubbish with you, especially fishing line, hooks and bait packaging, which can trap and injure birds and other animals.',
     'Zabierz śmieci ze sobą',
     'Zostaw brzeg czystszy, niż go zastałeś. Zabierz wszystkie odpady, zwłaszcza żyłki, haczyki i opakowania po przynętach, w które mogą zaplątać się i zranić ptaki oraz inne zwierzęta.'),
    ('Handle fish gently',
     'Wet your hands before touching a fish you plan to release, support its body and keep it out of the water as briefly as possible.',
     'Obchodź się z rybą delikatnie',
     'Zanim dotkniesz ryby, którą chcesz wypuścić, zmocz dłonie. Podtrzymuj jej ciało i trzymaj ją poza wodą jak najkrócej.'),
    ('Use fish-friendly tackle',
     'Choose barbless hooks and lead-free weights. Carry a tool for removing hooks quickly and safely.',
     'Używaj sprzętu przyjaznego rybom',
     'Wybieraj haczyki bezzadziorowe i ciężarki bez ołowiu. Miej przy sobie przyrząd do szybkiego i bezpiecznego wyjmowania haczyków.'),
    ('Know the rules',
     'Before fishing, check permits, closed seasons, size limits, daily limits and protected areas. Release protected and undersized fish straight away.',
     'Poznaj przepisy',
     'Przed wędkowaniem sprawdź wymagane zezwolenia, okresy ochronne, wymiary i limity połowu oraz obszary chronione. Ryby chronione i niewymiarowe wypuść od razu.'),
    ('Respect wildlife and plants',
     'Keep your distance from nests and spawning grounds, avoid trampling reeds and keep noise low.',
     'Szanuj zwierzęta i rośliny',
     'Trzymaj się z dala od gniazd i tarlisk, nie depcz trzcin i zachowuj ciszę.'),
    ('Stop invasive species',
     'Check, clean and dry your boots, nets and boat before moving to another water. Never move live fish, plants or water between lakes and rivers.',
     'Powstrzymaj gatunki inwazyjne',
     'Przed zmianą łowiska sprawdź, wyczyść i wysusz buty, siatki i łódź. Nigdy nie przenoś żywych ryb, roślin ani wody między jeziorami i rzekami.'),
    ('Wear a life jacket',
     'Always wear a life jacket on a boat, and consider one when wading or fishing from steep or slippery banks.',
     'Noś kamizelkę asekuracyjną',
     'Na łodzi zawsze noś kamizelkę. Warto ją założyć także podczas brodzenia oraz łowienia ze stromych lub śliskich brzegów.'),
    ('Plan for the weather',
     'Check the forecast and tell someone where you are going and when you will return. Leave the water if a storm approaches, and never go onto ice unless you know it is safe.',
     'Sprawdź pogodę',
     'Sprawdź prognozę i powiedz komuś, dokąd idziesz i kiedy wrócisz. Gdy zbliża się burza, zejdź z wody. Nigdy nie wchodź na lód, jeśli nie masz pewności, że jest bezpieczny.'),
]

translations = sa.table(
    'water_etiquette_translation',
    sa.column('water_etiquette_id', sa.Integer),
    sa.column('language', sa.String),
    sa.column('title', sa.String),
    sa.column('description', sa.Text),
    sa.column('is_published', sa.Boolean),
)


def upgrade() -> None:
    bind = op.get_bind()
    for en_title, en_text, pl_title, pl_text in TIPS:
        tip_id = bind.execute(
            sa.text('INSERT INTO water_etiquette DEFAULT VALUES RETURNING id')
        ).scalar_one()
        op.bulk_insert(translations, [
            {'water_etiquette_id': tip_id, 'language': lang, 'title': title,
             'description': text, 'is_published': True}
            for lang, title, text in ((EN, en_title, en_text), (PL, pl_title, pl_text))
        ])


def downgrade() -> None:
    op.get_bind().execute(
        sa.text(
            'DELETE FROM water_etiquette WHERE id IN ('
            'SELECT water_etiquette_id FROM water_etiquette_translation '
            'WHERE language = :lang AND title IN :titles)'
        ).bindparams(sa.bindparam('titles', expanding=True)),
        {'lang': EN, 'titles': [tip[0] for tip in TIPS]},
    )
