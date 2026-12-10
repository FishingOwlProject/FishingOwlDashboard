"""Dodanie właścicieli ulubionych i zapisanych pozycji."""

from alembic import op
import sqlalchemy as sa


revision = "f38a912d710a"
down_revision = "82a2c4278f79"
branch_labels = None
depends_on = None


def timestamps():
    return [
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
        ),
        sa.Column(
            "modified_at",
            sa.DateTime(timezone=True),
            nullable=True,
        ),
    ]


def upgrade():
    pass


def downgrade():
    op.drop_table("saved_items")
    op.drop_table("favorite_owners")