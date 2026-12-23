"""empty message

Revision ID: 8b0e7a23bfe6
Revises: 27d0bd0a91cb, 6674e58d093e
Create Date: 2026-12-23 13:12:48.283807

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '8b0e7a23bfe6'
down_revision: Union[str, Sequence[str], None] = ('27d0bd0a91cb', '6674e58d093e')
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
