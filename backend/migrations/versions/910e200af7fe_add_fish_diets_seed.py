"""Add fish diets seed

Revision ID: 910e200af7fe
Revises: c554f6cc5c4a
Create Date: 2026-07-17 14:11:37.326136

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '910e200af7fe'
down_revision: Union[str, Sequence[str], None] = 'c554f6cc5c4a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    pass


def downgrade():
    pass