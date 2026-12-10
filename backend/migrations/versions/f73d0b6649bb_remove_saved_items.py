"""Remove saved items

Revision ID: f73d0b6649bb
Revises: 6094e812c0c6
Create Date: 2026-12-07 19:15:30.822474

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'f73d0b6649bb'
down_revision: Union[str, Sequence[str], None] = '6094e812c0c6'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
