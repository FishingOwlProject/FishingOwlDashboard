"""Upate fish is_published rows to true

Revision ID: 6094e812c0c6
Revises: 23deb14dae64
Create Date: 2026-12-07 13:54:49.167276

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '6094e812c0c6'
down_revision: Union[str, Sequence[str], None] = '23deb14dae64'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute(
        """
        UPDATE fish_en_translations
        SET is_published = TRUE
        """
    )

    op.execute(
        """
        UPDATE fish_pl_translations
        SET is_published = TRUE
        """
    )
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
