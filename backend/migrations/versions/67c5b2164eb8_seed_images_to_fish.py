"""Seed images to fish

Revision ID: 67c5b2164eb8
Revises: 6845b7e9b083
Create Date: 2026-12-09 15:14:08.420533

"""
from pathlib import Path
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '67c5b2164eb8'
down_revision: Union[str, Sequence[str], None] = '6845b7e9b083'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    fish_dir = "/fish/fish.jpg"
    
    op.execute(
        f"""
        UPDATE fish
        set image = '{fish_dir}'
        """
    )
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
