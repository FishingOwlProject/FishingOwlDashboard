
"""Seed articles

Revision ID: c23dd9180360
Revises: d3dfd45c1b35
Create Date: 2026-12-25 18:07:09.779366
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


revision: str = 'c23dd9180360'
down_revision: Union[str, Sequence[str], None] = 'd3dfd45c1b35'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


articles = sa.table(
    "articles",
    sa.column("id", sa.Integer),
    sa.column("title", sa.String),
    sa.column("language", sa.String),
    sa.column("content", postgresql.JSONB),
    sa.column("is_published", sa.Boolean),
)

article_tags = sa.table(
    "article_tags",
    sa.column("id", sa.Integer),
    sa.column("name", sa.String),
    sa.column("language", sa.String),
)

article_tag_articles = sa.table(
    "article_tag_articles",
    sa.column("article_id", sa.Integer),
    sa.column("tag_id", sa.Integer),
)


def text(value):
    return {"type": "text", "text": value}


def paragraph(*children):
    return {"type": "paragraph", "content": list(children)}


def heading(value, level=2):
    return {
        "type": "heading",
        "attrs": {"level": level},
        "content": [text(value)],
    }


def bold(value):
    return {"type": "text", "text": value, "marks": [{"type": "bold"}]}


def bullet_list(*items):
    return {
        "type": "bulletList",
        "content": [
            {
                "type": "listItem",
                "content": [paragraph(text(item))],
            }
            for item in items
        ],
    }


def doc(*content):
    return {"type": "doc", "content": list(content)}


SEED_ARTICLES = [
    {
        "title": "Sustainable Fishing: Protecting Our Waters",
        "language": "en",
        "tags": ["eco"],
        "content": doc(
            paragraph(
                bold("Sustainable fishing"),
                text(
                    " is about enjoying our waters while protecting "
                    "the delicate ecosystems that make fishing possible. "
                    "Every responsible angler can help preserve fish "
                    "populations and natural habitats."
                ),
            ),
            heading("Why sustainable fishing matters"),
            paragraph(
                text(
                    "Healthy aquatic ecosystems depend on a careful "
                    "balance between fish populations, water quality, "
                    "and natural habitats. Responsible fishing helps "
                    "maintain this balance for future generations."
                )
            ),
            heading("How to become a responsible angler"),
            bullet_list(
                "Respect local catch limits and minimum size requirements.",
                "Follow seasonal restrictions and protected-area regulations.",
                "Avoid disturbing spawning grounds and sensitive habitats.",
                "Release unwanted catches carefully and minimize handling time.",
                "Take all rubbish and discarded fishing line home.",
            ),
            paragraph(
                bold("Remember: "),
                text(
                    "small decisions made by individual anglers can "
                    "make a significant difference to the future of "
                    "our waters."
                ),
            ),
        ),
    },
    {
        "title": "A Beginner's Guide to Spinning",
        "language": "en",
        "tags": ["spinning"],
        "content": doc(
            paragraph(
                text("Spinning is one of the most accessible and "),
                bold("versatile fishing techniques"),
                text(
                    " for anglers of all experience levels. "
                    "It involves casting artificial lures and retrieving "
                    "them to imitate the movement of natural prey."
                ),
            ),
            heading("Choosing your first spinning setup"),
            paragraph(
                text(
                    "You don't need expensive equipment to get started. "
                    "A balanced rod and reel combination will make "
                    "learning much easier."
                ),
            ),
            bullet_list(
                "Choose a rod with a casting weight suited to your lures.",
                "Match the reel size to the rod for comfortable handling.",
                "Use a suitable fishing line for your target species.",
                "Start with a small selection of proven artificial lures.",
            ),
            heading("Learning the basics"),
            paragraph(
                text(
                    "Practice smooth casting movements and focus on "
                    "controlling your lure during retrieval. Different "
                    "retrieval speeds and pauses can produce very "
                    "different results."
                ),
            ),
            heading("Experiment and learn"),
            paragraph(
                bold("Patience is key. "),
                text(
                    "Try different lure sizes, colours, and retrieval "
                    "styles. Observe the water and adjust your approach "
                    "to the conditions."
                ),
            ),
        ),
    },
    {
        "title": "Eco-Friendly Spinning: Fish Responsibly",
        "language": "en",
        "tags": ["eco", "spinning"],
        "content": doc(
            paragraph(
                text(
                    "Spinning can be an environmentally responsible "
                    "way to enjoy fishing. With a few thoughtful choices, "
                    "anglers can reduce their impact on the environment "
                    "without giving up the excitement of the sport."
                )
            ),
            heading("Make environmentally conscious choices"),
            bullet_list(
                "Invest in durable equipment that lasts longer.",
                "Use barbless hooks where appropriate to make releasing fish easier.",
                "Avoid leaving fishing line, hooks, or packaging behind.",
                "Choose lures that are less likely to become lost in the water.",
                "Carry a small rubbish bag during every fishing trip.",
            ),
            heading("Handle fish with care"),
            paragraph(
                text(
                    "When practising catch and release, keep fish in "
                    "the water whenever possible. Wet your hands before "
                    "handling them and avoid touching their gills."
                ),
            ),
            paragraph(
                bold("A better fishing future starts with us. "),
                text(
                    "Respecting nature today helps ensure that future "
                    "generations can enjoy healthy waters and memorable "
                    "fishing experiences."
                ),
            ),
        ),
    },
    {
        "title": "Zrównoważone wędkarstwo – jak chronić nasze wody",
        "language": "pl",
        "tags": ["eko"],
        "content": doc(
            paragraph(
                bold("Zrównoważone wędkarstwo"),
                text(
                    " polega na odpowiedzialnym korzystaniu z zasobów "
                    "wodnych i dbaniu o środowisko naturalne. Każdy "
                    "wędkarz może mieć realny wpływ na ochronę ryb, "
                    "czystość wód oraz zachowanie naturalnych siedlisk."
                ),
            ),
            heading("Dlaczego warto łowić odpowiedzialnie?"),
            paragraph(
                text(
                    "Ekosystemy wodne wymagają równowagi. Nadmierna "
                    "presja wędkarska, zanieczyszczenia i niszczenie "
                    "siedlisk mogą negatywnie wpływać na populacje ryb. "
                    "Odpowiedzialne podejście pomaga ograniczyć te "
                    "zagrożenia."
                ),
            ),
            heading("Zasady odpowiedzialnego wędkarza"),
            bullet_list(
                "Przestrzegaj limitów połowowych i wymiarów ochronnych.",
                "Respektuj okresy ochronne oraz lokalne regulaminy.",
                "Unikaj ingerowania w tarliska i miejsca bytowania ryb.",
                "Ostrożnie obchodź się z rybami przeznaczonymi do wypuszczenia.",
                "Zabieraj ze sobą wszystkie śmieci, żyłki i opakowania.",
            ),
            paragraph(
                bold("Pamiętaj: "),
                text(
                    "ochrona wód zaczyna się od codziennych decyzji. "
                    "Nawet niewielkie działania mają znaczenie, "
                    "jeśli podejmuje je cała społeczność wędkarska."
                ),
            ),
        ),
    },
    {
        "title": "Spinning od podstaw – poradnik dla początkujących",
        "language": "pl",
        "tags": ["spinning"],
        "content": doc(
            paragraph(
                text("Spinning to jedna z najbardziej "),
                bold("uniwersalnych metod wędkarskich"),
                text(
                    ". Polega na rzucaniu sztuczną przynętą i prowadzeniu "
                    "jej w taki sposób, aby przypominała naturalny pokarm "
                    "drapieżników."
                ),
            ),
            heading("Jaki sprzęt wybrać na początek?"),
            paragraph(
                text(
                    "Nie musisz od razu inwestować w drogi sprzęt. "
                    "Najważniejsze jest odpowiednie dopasowanie "
                    "wędziska, kołowrotka i przynęt."
                ),
            ),
            bullet_list(
                "Wybierz wędzisko o ciężarze wyrzutowym dopasowanym do przynęt.",
                "Dobierz kołowrotek odpowiedni do długości i mocy wędki.",
                "Zastosuj żyłkę lub plecionkę odpowiednią do łowiska.",
                "Na początek wystarczy kilka sprawdzonych przynęt sztucznych.",
            ),
            heading("Poznaj podstawy prowadzenia przynęty"),
            paragraph(
                text(
                    "Ćwicz płynne rzuty i eksperymentuj z tempem "
                    "prowadzenia. Czasami skuteczne okazują się "
                    "jednostajne zwijanie, a innym razem krótkie "
                    "przyspieszenia i przerwy."
                ),
            ),
            paragraph(
                bold("Najważniejsza jest praktyka. "),
                text(
                    "Obserwuj wodę, wyciągaj wnioski z kolejnych "
                    "wypraw i stopniowo rozwijaj swoje umiejętności."
                ),
            ),
        ),
    },
    {
        "title": "Ekologiczny spinning – łów z poszanowaniem natury",
        "language": "pl",
        "tags": ["eko", "spinning"],
        "content": doc(
            paragraph(
                text(
                    "Spinning może być metodą wędkowania przyjazną "
                    "środowisku. Wystarczy pamiętać o kilku zasadach, "
                    "które pomagają ograniczyć negatywny wpływ "
                    "na przyrodę."
                ),
            ),
            heading("Jak łowić bardziej ekologicznie?"),
            bullet_list(
                "Wybieraj trwały sprzęt, który posłuży przez wiele sezonów.",
                "Stosuj haki bezzadziorowe, jeśli są odpowiednie do danej metody.",
                "Nie pozostawiaj nad wodą żyłek, opakowań ani innych odpadów.",
                "Dbaj o przynęty i przechowuj je tak, aby ograniczyć ich gubienie.",
                "Zabieraj ze sobą worek na śmieci i pozostawiaj łowisko czyste.",
            ),
            heading("Prawidłowe obchodzenie się z rybami"),
            paragraph(
                text(
                    "Jeżeli wypuszczasz złowioną rybę, ogranicz czas "
                    "jej przebywania poza wodą. Zwilż dłonie przed "
                    "dotknięciem ryby i unikaj kontaktu ze skrzelami."
                ),
            ),
            paragraph(
                bold("Dbajmy o przyszłość naszych łowisk. "),
                text(
                    "Odpowiedzialne wędkowanie pozwala cieszyć się "
                    "pasją, jednocześnie chroniąc przyrodę dla "
                    "kolejnych pokoleń."
                ),
            ),
        ),
    },
]


def upgrade() -> None:
    connection = op.get_bind()

    tag_ids = {}

    tags_by_language = {
        "en": ["eco", "spinning"],
        "pl": ["eko", "spinning"],
    }

    for language, tag_names in tags_by_language.items():
        for tag_name in tag_names:
            connection.execute(
                sa.text("""
                    INSERT INTO article_tags (name, language)
                    VALUES (:name, :language)
                    ON CONFLICT (name, language) DO NOTHING
                """),
                {"name": tag_name, "language": language},
            )

            tag_id = connection.execute(
                sa.select(article_tags.c.id).where(
                    article_tags.c.name == tag_name,
                    article_tags.c.language == language,
                )
            ).scalar_one()

            tag_ids[(tag_name, language)] = tag_id

    for article in SEED_ARTICLES:
        article_id = connection.execute(
            sa.insert(articles)
            .values(
                title=article["title"],
                language=article["language"],
                content=article["content"],
                is_published=True,
            )
            .returning(articles.c.id)
        ).scalar_one()

        connection.execute(
            sa.insert(article_tag_articles),
            [
                {
                    "article_id": article_id,
                    "tag_id": tag_ids[(tag, article["language"])],
                }
                for tag in article["tags"]
            ],
        )


def downgrade() -> None:
    connection = op.get_bind()

    connection.execute(
        sa.delete(articles).where(
            articles.c.title.in_(
                [article["title"] for article in SEED_ARTICLES]
            ),
            articles.c.language.in_(["en", "pl"]),
        )
    )
