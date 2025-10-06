
"""merge two heads

Revision ID: 518e9bd5c03d
Revises: 20251006_175345, 20251006_180810
Create Date: 2025-10-06 19:41:35.361675

"""
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision = '518e9bd5c03d'
down_revision = ('20251006_175345', '20251006_180810')
branch_labels = None
depends_on = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
