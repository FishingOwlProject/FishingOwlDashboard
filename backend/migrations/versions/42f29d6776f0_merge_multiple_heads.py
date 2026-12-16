"""merge multiple heads

Revision ID: 42f29d6776f0
Revises: c18e33efa598, da120d853064
Create Date: 2026-12-15 22:01:41.040726

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '42f29d6776f0'
down_revision: Union[str, Sequence[str], None] = ('c18e33efa598', 'da120d853064')
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
