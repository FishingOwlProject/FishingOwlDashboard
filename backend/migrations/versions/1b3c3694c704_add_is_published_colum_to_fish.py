"""Add is_published colum to fish

Revision ID: 1b3c3694c704
Revises: 2e418e1ea8d9
Create Date: 2026-12-07 13:35:05.065976

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '1b3c3694c704'
down_revision: Union[str, Sequence[str], None] = '2e418e1ea8d9'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    with op.batch_alter_table("fish_en_translations") as alter_table_fisn_en_operation:
        alter_table_fisn_en_operation.add_column(
            (
                sa.Column(
                    "is_published", 
                    sa.Boolean, 
                    nullable=False, 
                    server_default=sa.false()
                )
            )
        )

    with op.batch_alter_table("fish_pl_translations") as alter_table_fisn_pl_operation:
        alter_table_fisn_pl_operation.add_column(
            (
                sa.Column(
                    "is_published", 
                    sa.Boolean, 
                    nullable=False, 
                    server_default=sa.false()
                )
            )
        )


def downgrade() -> None:
    """Downgrade schema."""
    pass
