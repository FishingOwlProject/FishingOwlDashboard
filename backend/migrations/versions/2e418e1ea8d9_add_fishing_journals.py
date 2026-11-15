"""Add fishing journals and journal catches.

Revision ID: 2e418e1ea8d9
Revises: f38a912d710a
"""

from alembic import op
import sqlalchemy as sa


revision = "2e418e1ea8d9"
down_revision = "f38a912d710a"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "fishing_journals",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id"), nullable=True),
        sa.Column("fished_on", sa.Date(), nullable=False),
        sa.Column("fishing_spot", sa.String(), nullable=False),
        sa.Column("started_at", sa.String(length=5), nullable=True),
        sa.Column("ended_at", sa.String(length=5), nullable=True),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("image_url", sa.String(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("modified_at", sa.DateTime(timezone=True), nullable=True),
    )
    op.create_table(
        "journal_catches",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("journal_id", sa.Integer(), sa.ForeignKey("fishing_journals.id", ondelete="CASCADE"), nullable=False),
        sa.Column("fish_id", sa.Integer(), sa.ForeignKey("fish.id"), nullable=True),
        sa.Column("fish_name", sa.String(), nullable=False),
        sa.Column("count", sa.Integer(), nullable=False),
        sa.Column("total_length", sa.Float(), nullable=True),
        sa.Column("weight", sa.Float(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("modified_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint("count > 0", name="ck_journal_catches_count_positive"),
    )
    op.create_index("ix_fishing_journals_fished_on", "fishing_journals", ["fished_on"])
    op.create_index("ix_journal_catches_journal_id", "journal_catches", ["journal_id"])


def downgrade():
    op.drop_index("ix_journal_catches_journal_id", table_name="journal_catches")
    op.drop_index("ix_fishing_journals_fished_on", table_name="fishing_journals")
    op.drop_table("journal_catches")
    op.drop_table("fishing_journals")
