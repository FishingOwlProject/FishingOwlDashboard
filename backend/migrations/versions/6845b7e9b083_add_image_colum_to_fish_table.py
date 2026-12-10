"""Add image colum to fish table

Revision ID: 6845b7e9b083
Revises: cab8b989bab5
Create Date: 2026-12-09 15:09:25.818719

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '6845b7e9b083'
down_revision: Union[str, Sequence[str], None] = 'cab8b989bab5'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        'fish', 
        sa.Column(
            'image', 
            sa.String(), 
            nullable=False,
            server_default=''
        )
    )


def downgrade() -> None:
    op.drop_column('fish', 'image')
