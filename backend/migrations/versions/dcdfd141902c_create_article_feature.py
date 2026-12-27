"""create_article_feature

Revision ID: dcdfd141902c
Revises: 8b0e7a23bfe6
Create Date: 2026-12-25 14:57:56.417767

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from typing import Sequence, Union
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = 'dcdfd141902c'
down_revision: Union[str, Sequence[str], None] = '8b0e7a23bfe6'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


article_content_type = postgresql.ENUM(
    "text",
    "image",
    "youtube",
    name="article_content_type",
    create_type=False
)

article_language = postgresql.ENUM(
    'pl',
    'en',
    name='article_language',
    create_type=False
)


def upgrade() -> None:
    pass


def downgrade() -> None:

    op.drop_index(
        "ix_article_tag_articles_tag_id",
        table_name="article_tag_articles"
    )

    op.drop_index(
        "ix_article_tag_articles_article_id",
        table_name="article_tag_articles"
    )

    op.drop_index(
        "ix_article_sections_article_id",
        table_name="article_sections"
    )

    # Drop tables
    op.drop_table("article_tag_articles")
    op.drop_table("article_tags")
    op.drop_table("article_sections")
    op.drop_table("articles")

    # Drop ENUM types
    article_content_type.drop(
        op.get_bind(),
        checkfirst=True
    )

    article_language.drop(
        op.get_bind(),
        checkfirst=True
    )