"""add order number to protected catches

Revision ID: 27d0bd0a91cb
Revises: cfd473f09565
Create Date: 2026-12-22 20:23:05.757032

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision: str = '27d0bd0a91cb'
down_revision: Union[str, Sequence[str], None] = 'cfd473f09565'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    pass


def downgrade():
    pass
