"""Udpate the article feature

Revision ID: d3dfd45c1b35
Revises: dcdfd141902c
Create Date: 2026-12-25 15:24:38.738029

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = 'd3dfd45c1b35'
down_revision: Union[str, Sequence[str], None] = 'dcdfd141902c'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "articles",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("language", sa.String(3), nullable=False),
        sa.Column(
            "content",
            postgresql.JSONB(astext_type=sa.Text()),
            nullable=False,
        ),
        sa.Column(
            "is_published",
            sa.Boolean(),
            nullable=False,
            server_default=sa.false(),
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "modified_at",
            sa.DateTime(timezone=True),
            nullable=True,
        ),
    )

    op.create_table(
        "article_tags",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("name", sa.String(length=100), nullable=False),
        sa.Column("language", sa.String(3), nullable=False),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "modified_at",
            sa.DateTime(timezone=True),
            nullable=True,
        ),
        sa.UniqueConstraint(
            "name",
            "language",
            name="uq_article_tags_name_language",
        ),
    )

    op.create_table(
        "article_tag_articles",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column(
            "article_id",
            sa.Integer(),
            sa.ForeignKey("articles.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "tag_id",
            sa.Integer(),
            sa.ForeignKey("article_tags.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
        sa.Column(
            "modified_at",
            sa.DateTime(timezone=True),
            nullable=True,
        ),
        sa.UniqueConstraint(
            "article_id",
            "tag_id",
            name="uq_article_tag",
        ),
    )

    op.create_index(
        "ix_article_tag_articles_article_id",
        "article_tag_articles",
        ["article_id"],
    )

    op.create_index(
        "ix_article_tag_articles_tag_id",
        "article_tag_articles",
        ["tag_id"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_article_tag_articles_tag_id",
        table_name="article_tag_articles",
    )

    op.drop_index(
        "ix_article_tag_articles_article_id",
        table_name="article_tag_articles",
    )

    op.drop_table("article_tag_articles")
    op.drop_table("article_tags")
    op.drop_table("articles")
