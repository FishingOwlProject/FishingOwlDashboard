"""Update users tables

Revision ID: b1d9639bf77e
Revises: 67c5b2164eb8
Create Date: 2026-12-13 17:15:12.631306

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b1d9639bf77e'
down_revision: Union[str, Sequence[str], None] = '67c5b2164eb8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_column('users', 'login')
    op.drop_column('users', 'birthday')
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
