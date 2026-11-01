"""Add admin support

Revision ID: 003_add_admin_support
Revises: 002_implement_mvp_database_models
Create Date: 2025-10-25

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = '003_add_admin_support'
down_revision = '002_implement_mvp_database_models'
branch_labels = None
depends_on = None


def upgrade():
    # Add is_admin column to users
    op.add_column('users', sa.Column('is_admin', sa.Boolean(), nullable=False, server_default='false'))
    op.create_index('ix_users_is_admin', 'users', ['is_admin'])

    # Add parent_id column to categories
    op.add_column('categories', sa.Column('parent_id', postgresql.UUID(as_uuid=True), nullable=True))
    op.create_index('ix_categories_parent_id', 'categories', ['parent_id'])
    op.create_foreign_key('fk_categories_parent_id', 'categories', 'categories', ['parent_id'], ['id'], ondelete='SET NULL')

    # Create admin_roles table
    op.create_table(
        'admin_roles',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('name', sa.String(50), nullable=False),
        sa.Column('description', sa.String(255), nullable=True),
        sa.Column('is_active', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False, server_default=sa.text('now()')),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False, server_default=sa.text('now()')),
    )
    op.create_index('ix_admin_roles_name', 'admin_roles', ['name'])

    # Create admin_permissions table
    op.create_table(
        'admin_permissions',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('resource', sa.String(50), nullable=False),
        sa.Column('action', sa.String(50), nullable=False),
        sa.Column('description', sa.String(255), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False, server_default=sa.text('now()')),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False, server_default=sa.text('now()')),
    )
    op.create_index('ix_admin_permissions_name', 'admin_permissions', ['name'])
    op.create_index('ix_admin_permissions_resource', 'admin_permissions', ['resource'])

    # Create user_roles many-to-many table
    op.create_table(
        'user_roles',
        sa.Column('user_id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('role_id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['role_id'], ['admin_roles.id'], ondelete='CASCADE'),
    )

    # Create role_permissions many-to-many table
    op.create_table(
        'role_permissions',
        sa.Column('role_id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('permission_id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.ForeignKeyConstraint(['role_id'], ['admin_roles.id'], ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['permission_id'], ['admin_permissions.id'], ondelete='CASCADE'),
    )


def downgrade():
    # Drop many-to-many tables
    op.drop_table('role_permissions')
    op.drop_table('user_roles')

    # Drop admin tables
    op.drop_index('ix_admin_permissions_resource', 'admin_permissions')
    op.drop_index('ix_admin_permissions_name', 'admin_permissions')
    op.drop_table('admin_permissions')

    op.drop_index('ix_admin_roles_name', 'admin_roles')
    op.drop_table('admin_roles')

    # Drop category parent relationship
    op.drop_constraint('fk_categories_parent_id', 'categories')
    op.drop_index('ix_categories_parent_id', 'categories')
    op.drop_column('categories', 'parent_id')

    # Drop is_admin from users
    op.drop_index('ix_users_is_admin', 'users')
    op.drop_column('users', 'is_admin')
