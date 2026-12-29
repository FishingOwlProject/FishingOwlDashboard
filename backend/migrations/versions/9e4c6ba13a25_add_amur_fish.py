"""add amur fish

Revision ID: 9e4c6ba13a25
Revises: seed_example_data
Create Date: 2026-06-10 10:53:04.004327

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '9e4c6ba13a25'
down_revision: Union[str, Sequence[str], None] = 'seed_example_data'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade():
   pass


def downgrade():
    pass