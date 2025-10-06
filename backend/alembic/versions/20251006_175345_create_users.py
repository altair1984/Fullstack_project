from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision = '20251006_175345'
down_revision = None
branch_labels = None
depends_on = None

def upgrade():
    op.create_table(
        'users',
        sa.Column('id', sa.Integer, primary_key=True),
        sa.Column('email', sa.String(length=255), nullable=False, unique=True),
        sa.Column('hashed_password', sa.String(length=255), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=True)
    )

def downgrade():
    op.drop_table('users')
