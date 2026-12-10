"""Remove old fish translations tables

Revision ID: cab8b989bab5
Revises: 404f6555ce2d
Create Date: 2026-12-08 14:59:32.938762

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'cab8b989bab5'
down_revision: Union[str, Sequence[str], None] = '404f6555ce2d'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_table('fish_en_translations')
    op.drop_table('fish_pl_translations')
        

def downgrade() -> None:
    """Downgrade schema."""
    pass
