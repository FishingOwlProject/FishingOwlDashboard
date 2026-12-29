"""Add recipes seed

Revision ID: 123846c69417
Revises: 910e200af7fe
Create Date: 2026-07-17 23:11:57.933952

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from utils import get_current_time


# revision identifiers, used by Alembic.
revision: str = '123846c69417'
down_revision: Union[str, Sequence[str], None] = '910e200af7fe'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    pass

def downgrade():
   pass