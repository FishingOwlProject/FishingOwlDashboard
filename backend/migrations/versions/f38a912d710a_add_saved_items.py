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
    op.create_table(
        "favorite_owners",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column(
            "token_hash",
            sa.String(64),
            nullable=False,
            unique=True,
        ),
        sa.Column(
            "user_id",
            sa.Integer(),
            sa.ForeignKey("users.id"),
            nullable=True,
        ),
        *timestamps(),
    )

    op.create_table(
        "saved_items",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column(
            "owner_id",
            sa.Integer(),
            sa.ForeignKey("favorite_owners.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "fish_id",
            sa.Integer(),
            sa.ForeignKey("fish.id", ondelete="CASCADE"),
            nullable=True,
        ),
        sa.Column(
            "material_id",
            sa.Integer(),
            sa.ForeignKey("education_materials.id", ondelete="CASCADE"),
            nullable=True,
        ),
        *timestamps(),
        sa.CheckConstraint(
            "(fish_id IS NOT NULL AND material_id IS NULL) OR "
            "(fish_id IS NULL AND material_id IS NOT NULL)",
            name="ck_saved_item_target",
        ),
        sa.UniqueConstraint(
            "owner_id",
            "fish_id",
            name="uq_saved_fish",
        ),
        sa.UniqueConstraint(
            "owner_id",
            "material_id",
            name="uq_saved_material",
        ),
    )

    op.create_index(
        "ix_saved_items_owner_id",
        "saved_items",
        ["owner_id"],
    )


def downgrade():
    op.drop_table("saved_items")
    op.drop_table("favorite_owners")