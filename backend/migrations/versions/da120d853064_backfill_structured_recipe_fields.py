"""backfill structured recipe fields

Revision ID: da120d853064
Revises: 2e8739626f68
Create Date: 2026-12-11 13:03:21.737979

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
import re


# revision identifiers, used by Alembic.
revision: str = 'da120d853064'
down_revision: Union[str, Sequence[str], None] = '2e8739626f68'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


FIELDS = ("fish", "ingredients", "preparation", "how_to_use")

HEADINGS_BY_TABLE = {
    "recipes_pl_translations": (
        "Polecana na", "Składniki", "Przygotowanie", "Sposób użycia"
    ),
    "recipes_en_translations": (
        "Recommended for", "Ingredients", "Preparation", "How to use"
    ),
}


def upgrade() -> None:
    connection = op.get_bind()

    for table_name, headings in HEADINGS_BY_TABLE.items():
        table = sa.table(
            table_name,
            sa.column("id"),
            sa.column("content"),
            *(sa.column(field) for field in FIELDS),
        )

        heading_pattern = "|".join(re.escape(heading) for heading in headings)
        pattern = re.compile(
            rf"^[ \t]*({heading_pattern})[ \t]*:[ \t]*",
            re.IGNORECASE | re.MULTILINE,
        )

        rows = connection.execute(
            sa.select(table.c.id, table.c.content).where(
                *(table.c[field].is_(None) for field in FIELDS)
            )
        ).mappings().all()

        for row in rows:
            content = row["content"] or ""
            matches = list(pattern.finditer(content))

            if [match.group(1).casefold() for match in matches] != [
                heading.casefold() for heading in headings
            ]:
                continue

            values = {}
            for index, field in enumerate(FIELDS):
                start = matches[index].end()
                end = (
                    matches[index + 1].start()
                    if index + 1 < len(matches)
                    else len(content)
                )
                values[field] = content[start:end].strip()

            connection.execute(
                table.update().where(table.c.id == row["id"]).values(**values)
            )


def downgrade() -> None:
    pass
