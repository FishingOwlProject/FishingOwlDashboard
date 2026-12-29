"""Add education materials

Revision ID: 82a2c4278f79
Revises: 123846c69417
Create Date: 2026-10-05 11:59:33.261919

"""
import os
from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

from utils import get_current_time


# revision identifiers, used by Alembic.
revision: str = "82a2c4278f79"
down_revision: Union[str, Sequence[str], None] = "123846c69417"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


PUBLIC_MEDIA_URL = "/materials"


MATERIALS = [
    {
        "type": "pdf",
        "title": "Dobór sprzętu wędkarskiego",
        "description": "Przykładowy poradnik PDF dla początkujących.",
        "content": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non dui id augue ultricies ullamcorper.",
        "title_en": "Choosing fishing equipment",
        "description_en": "A sample PDF guide for beginners.",
        "content_en": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non dui id augue ultricies ullamcorper.",
        "file_url": f"{PUBLIC_MEDIA_URL}/pdfs/dobor-sprzetu-wedkarskiego.pdf",
        "levels": ["beginner"],
    },
    {
        "type": "pdf",
        "title": "Przepisy na zanęty i przynęty",
        "description": "Przykładowy materiał PDF z prostymi mieszankami.",
        "content": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ante ipsum primis in faucibus.",
        "title_en": "Groundbait and bait recipes",
        "description_en": "A sample PDF with simple mixes.",
        "content_en": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ante ipsum primis in faucibus.",
        "file_url": f"{PUBLIC_MEDIA_URL}/pdfs/przepisy-na-zanety-i-przynety.pdf",
        "levels": ["beginner"],
    },
    {
        "type": "video",
        "title": "Film: podstawy wędkowania",
        "description": "Krótki materiał demonstracyjny odtwarzany bezpośrednio w aplikacji.",
        "content": "Przykładowy film FishingOwl. Zastąpimy go później właściwą lekcją wideo.",
        "title_en": "Video: fishing basics",
        "description_en": "A short demonstration video played directly in the app.",
        "content_en": "A sample FishingOwl video. It will later be replaced with a full video lesson.",
        "image_url": f"{PUBLIC_MEDIA_URL}/images/podstawy-wedkarstwa-thumbnail.png",
        "file_url": f"{PUBLIC_MEDIA_URL}/videos/podstawy-wedkarstwa.mp4",
        "duration_minutes": 1,
        "levels": ["beginner"],
    },
    {
        "type": "quiz",
        "title": "Quiz: pierwsze kroki nad wodą",
        "description": "Trzy krótkie pytania dla osób rozpoczynających wędkowanie.",
        "content": "Sprawdź podstawy odpowiedzialnego zachowania nad wodą.",
        "title_en": "Quiz: first steps by the water",
        "description_en": "Three short questions for people starting their fishing adventure.",
        "content_en": "Check the basics of responsible behavior by the water.",
        "file_url": None,
        "levels": ["beginner"],
        "quiz": {
            "passing_score": 67,
            "questions": [
                {
                    "content": "Co należy zrobić z odpadkami po wędkowaniu?",
                    "content_en": "What should you do with waste after fishing?",
                    "options": [
                        (
                            "Zabrać je ze sobą i wyrzucić w odpowiednim miejscu",
                            "Take it with you and dispose of it properly",
                            True,
                        ),
                        (
                            "Zostawić je przy stanowisku",
                            "Leave it by the fishing spot",
                            False,
                        ),
                        (
                            "Wrzuć je do wody",
                            "Throw it into the water",
                            False,
                        ),
                    ],
                },
                {
                    "content": "Jak najlepiej obchodzić się z rybą przed jej wypuszczeniem?",
                    "content_en": "How should you handle a fish before releasing it?",
                    "options": [
                        (
                            "Zwilżyć dłonie i ograniczyć czas poza wodą",
                            "Wet your hands and minimize time out of the water",
                            True,
                        ),
                        (
                            "Położyć ją na suchym piasku",
                            "Place it on dry sand",
                            False,
                        ),
                        (
                            "Trzymać ją jak najdłużej do zdjęcia",
                            "Hold it as long as possible for a photo",
                            False,
                        ),
                    ],
                },
                {
                    "content": "Po co warto znać regulamin łowiska?",
                    "content_en": "Why is it worth knowing the fishery rules?",
                    "options": [
                        (
                            "Aby znać zasady i chronić ryby oraz środowisko",
                            "To know the rules and protect fish and the environment",
                            True,
                        ),
                        (
                            "Tylko po to, aby wybrać przynętę",
                            "Only to choose bait",
                            False,
                        ),
                        (
                            "Regulamin nie ma znaczenia",
                            "The rules do not matter",
                            False,
                        ),
                    ],
                },
            ],
        },
    },
    {
        "type": "quiz",
        "title": "Quiz: świadome wędkowanie",
        "description": "Przykładowy quiz dla bardziej doświadczonych wędkarzy.",
        "content": "Sprawdź, czy pamiętasz dobre praktyki nad wodą.",
        "title_en": "Quiz: mindful fishing",
        "description_en": "A sample quiz for more experienced anglers.",
        "content_en": "Check whether you remember good practices by the water.",
        "file_url": None,
        "levels": ["advanced"],
        "quiz": {
            "passing_score": 67,
            "questions": [
                {
                    "content": "Które działanie najmniej ingeruje w brzeg łowiska?",
                    "content_en": "Which action interferes least with the fishery bank?",
                    "options": [
                        (
                            "Korzystanie z istniejącego dojścia",
                            "Using an existing access path",
                            True,
                        ),
                        (
                            "Wycinanie roślinności przy stanowisku",
                            "Cutting vegetation at the fishing spot",
                            False,
                        ),
                        (
                            "Rozpalanie ogniska w trzcinach",
                            "Lighting a fire in the reeds",
                            False,
                        ),
                    ],
                },
                {
                    "content": "Co należy zrobić, gdy zauważysz zanieczyszczenie wody?",
                    "content_en": "What should you do if you notice water pollution?",
                    "options": [
                        (
                            "Zgłosić je odpowiednim służbom lub gospodarzowi łowiska",
                            "Report it to the relevant authorities or the fishery manager",
                            True,
                        ),
                        ("Zignorować je", "Ignore it", False),
                        (
                            "Przenieść je w inne miejsce nad brzegiem",
                            "Move it to another place on the bank",
                            False,
                        ),
                    ],
                },
                {
                    "content": "Dlaczego warto używać maty do odhaczania ryby?",
                    "content_en": "Why is it worth using an unhooking mat?",
                    "options": [
                        (
                            "Chroni rybę przed urazami",
                            "It protects the fish from injury",
                            True,
                        ),
                        (
                            "Ułatwia ważenie sprzętu",
                            "It makes weighing equipment easier",
                            False,
                        ),
                        (
                            "Zastępuje podbierak",
                            "It replaces a landing net",
                            False,
                        ),
                    ],
                },
            ],
        },
    },
    {
        "type": "quiz",
        "title": "Quiz: podstawy sprzętu wędkarskiego",
        "description": "Krótki quiz o podstawowym wyposażeniu początkującego wędkarza.",
        "content": "Sprawdź, czy rozpoznajesz najważniejsze elementy zestawu wędkarskiego.",
        "title_en": "Quiz: fishing equipment basics",
        "description_en": "A short quiz about basic equipment for a beginner angler.",
        "content_en": "Check whether you recognize the most important parts of a fishing setup.",
        "file_url": None,
        "levels": ["beginner"],
        "quiz": {
            "passing_score": 67,
            "questions": [
                {
                    "content": "Który element zestawu służy do nawinięcia żyłki?",
                    "content_en": "Which part of the setup holds the fishing line?",
                    "options": [
                        ("Kołowrotek", "Reel", True),
                        ("Podbierak", "Landing net", False),
                        ("Mata do odhaczania", "Unhooking mat", False),
                    ],
                },
                {
                    "content": "Do czego służy spławik?",
                    "content_en": "What is a float used for?",
                    "options": [
                        ("Sygnalizuje branie ryby", "It signals a fish bite", True),
                        ("Przechowuje przynętę", "It stores bait", False),
                        ("Czyści żyłkę", "It cleans the fishing line", False),
                    ],
                },
                {
                    "content": "Który element umieszcza się na końcu zestawu, aby zapiąć przynętę?",
                    "content_en": "Which item is placed at the end of the setup to attach bait?",
                    "options": [
                        ("Haczyk", "Hook", True),
                        ("Szczytówkę", "Rod tip", False),
                        ("Korbek kołowrotka", "Reel handle", False),
                    ],
                },
            ],
        },
    },
]


def insert_returning(conn, sql, params):
    result = conn.execute(sa.text(sql), params)
    return result.scalar_one()


def insert_material(conn, item, now):
    return insert_returning(
        conn,
        """
        INSERT INTO education_materials (
            material_type,
            image_url,
            file_url,
            duration_minutes,
            is_published,
            created_at,
            modified_at
        )
        VALUES (
            :material_type,
            :image_url,
            :file_url,
            :duration_minutes,
            :is_published,
            :created_at,
            :modified_at
        )
        RETURNING id
        """,
        {
            "material_type": item["type"],
            "image_url": item.get("image_url"),
            "file_url": item.get("file_url"),
            "duration_minutes": item.get("duration_minutes"),
            "is_published": True,
            "created_at": now,
            "modified_at": None,
        },
    )


def insert_material_translations(conn, material_id, item, now):
    conn.execute(
        sa.text(
            """
            INSERT INTO education_material_translations (
                material_id,
                language,
                title,
                description,
                content,
                created_at,
                modified_at
            )
            VALUES (
                :material_id,
                :language,
                :title,
                :description,
                :content,
                :created_at,
                :modified_at
            )
            """
        ),
        [
            {
                "material_id": material_id,
                "language": "pl",
                "title": item["title"],
                "description": item["description"],
                "content": item["content"],
                "created_at": now,
                "modified_at": None,
            },
            {
                "material_id": material_id,
                "language": "en",
                "title": item["title_en"],
                "description": item["description_en"],
                "content": item["content_en"],
                "created_at": now,
                "modified_at": None,
            },
        ],
    )


def insert_material_levels(conn, material_id, levels, now):
    conn.execute(
        sa.text(
            """
            INSERT INTO education_material_levels (
                material_id,
                level,
                created_at,
                modified_at
            )
            VALUES (
                :material_id,
                :level,
                :created_at,
                :modified_at
            )
            """
        ),
        [
            {
                "material_id": material_id,
                "level": level,
                "created_at": now,
                "modified_at": None,
            }
            for level in levels
        ],
    )


def insert_quiz(conn, material_id, quiz_data, now):
    return insert_returning(
        conn,
        """
        INSERT INTO education_quizzes (
            material_id,
            passing_score,
            created_at,
            modified_at
        )
        VALUES (
            :material_id,
            :passing_score,
            :created_at,
            :modified_at
        )
        RETURNING id
        """,
        {
            "material_id": material_id,
            "passing_score": quiz_data["passing_score"],
            "created_at": now,
            "modified_at": None,
        },
    )


def insert_question(conn, quiz_id, question_data, position, now):
    question_id = insert_returning(
        conn,
        """
        INSERT INTO education_quiz_questions (
            quiz_id,
            position,
            created_at,
            modified_at
        )
        VALUES (
            :quiz_id,
            :position,
            :created_at,
            :modified_at
        )
        RETURNING id
        """,
        {
            "quiz_id": quiz_id,
            "position": position,
            "created_at": now,
            "modified_at": None,
        },
    )

    conn.execute(
        sa.text(
            """
            INSERT INTO education_quiz_question_translations (
                question_id,
                language,
                content,
                created_at,
                modified_at
            )
            VALUES (
                :question_id,
                :language,
                :content,
                :created_at,
                :modified_at
            )
            """
        ),
        [
            {
                "question_id": question_id,
                "language": "pl",
                "content": question_data["content"],
                "created_at": now,
                "modified_at": None,
            },
            {
                "question_id": question_id,
                "language": "en",
                "content": question_data["content_en"],
                "created_at": now,
                "modified_at": None,
            },
        ],
    )

    for option_position, (
        content,
        content_en,
        is_correct,
    ) in enumerate(question_data["options"], start=1):
        insert_option(
            conn,
            question_id,
            option_position,
            content,
            content_en,
            is_correct,
            now,
        )


def insert_option(
    conn,
    question_id,
    position,
    content,
    content_en,
    is_correct,
    now,
):
    option_id = insert_returning(
        conn,
        """
        INSERT INTO education_quiz_options (
            question_id,
            position,
            is_correct,
            created_at,
            modified_at
        )
        VALUES (
            :question_id,
            :position,
            :is_correct,
            :created_at,
            :modified_at
        )
        RETURNING id
        """,
        {
            "question_id": question_id,
            "position": position,
            "is_correct": is_correct,
            "created_at": now,
            "modified_at": None,
        },
    )

    conn.execute(
        sa.text(
            """
            INSERT INTO education_quiz_option_translations (
                option_id,
                language,
                content,
                created_at,
                modified_at
            )
            VALUES (
                :option_id,
                :language,
                :content,
                :created_at,
                :modified_at
            )
            """
        ),
        [
            {
                "option_id": option_id,
                "language": "pl",
                "content": content,
                "created_at": now,
                "modified_at": None,
            },
            {
                "option_id": option_id,
                "language": "en",
                "content": content_en,
                "created_at": now,
                "modified_at": None,
            },
        ],
    )


def insert_quiz_data(conn, material_id, quiz_data, now):
    quiz_id = insert_quiz(
        conn,
        material_id,
        quiz_data,
        now,
    )

    for position, question_data in enumerate(
        quiz_data["questions"],
        start=1,
    ):
        insert_question(
            conn,
            quiz_id,
            question_data,
            position,
            now,
        )


def insert_material_data(conn, item, now):
    material_id = insert_material(
        conn,
        item,
        now,
    )

    insert_material_translations(
        conn,
        material_id,
        item,
        now,
    )

    insert_material_levels(
        conn,
        material_id,
        item["levels"],
        now,
    )

    if item.get("quiz"):
        insert_quiz_data(
            conn,
            material_id,
            item["quiz"],
            now,
        )


def upgrade() -> None:
    conn = op.get_bind()
    now = get_current_time()

    for item in MATERIALS:
        insert_material_data(
            conn,
            item,
            now,
        )


def downgrade() -> None:
    pass