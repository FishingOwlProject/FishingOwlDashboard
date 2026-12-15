"""Drop user_roles table

Revision ID: c18e33efa598
Revises: b1d9639bf77e
Create Date: 2026-12-13 17:27:26.682062

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'c18e33efa598'
down_revision: Union[str, Sequence[str], None] = 'b1d9639bf77e'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_table('users_roles')
    op.drop_table('roles')
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
