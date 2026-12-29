"""Seed recipe_translations table

Revision ID: 508b5ab73291
Revises: b776685cea26
Create Date: 2026-12-15 22:57:35.161908

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '508b5ab73291'
down_revision: Union[str, Sequence[str], None] = 'b776685cea26'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

from utils import get_current_time

def format_section(text):
    if not text:
        return None

    lines = [
        line.strip()
        for line in text.splitlines()
        if line.strip()
    ]

    return r"\n".join(lines)


def split_recipe_content(content, language):
    headers = {
        "fish": "Polecana na:" if language == "pl" else "Recommended for:",
        "ingredients": "Składniki:" if language == "pl" else "Ingredients:",
        "preparation": "Przygotowanie:" if language == "pl" else "Preparation:",
        "how_to_use": "Sposób użycia:" if language == "pl" else "How to use:",
    }

    sections = {key: [] for key in headers}
    current_section = None

    for line in content.splitlines():
        stripped = line.strip()

        matched_header = next(
            (key for key, header in headers.items() if stripped == header),
            None
        )

        if matched_header:
            current_section = matched_header
            continue

        if current_section is not None and stripped:
            sections[current_section].append(stripped)

    return {
        key: format_section("\n".join(lines))
        for key, lines in sections.items()
    }

def upgrade():
    pass

def downgrade():
    pass