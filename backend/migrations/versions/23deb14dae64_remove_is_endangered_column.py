"""Remove is_endangered column

Revision ID: 23deb14dae64
Revises: 1b3c3694c704
Create Date: 2026-12-07 13:43:33.614466

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '23deb14dae64'
down_revision: Union[str, Sequence[str], None] = '1b3c3694c704'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    with op.batch_alter_table("fish") as alter_table_fish_operation:
        alter_table_fish_operation.drop_column("is_endangered")
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
