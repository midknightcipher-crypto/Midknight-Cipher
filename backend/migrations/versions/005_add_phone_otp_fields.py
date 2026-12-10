"""Add phone OTP fields to users table

Revision ID: 005_add_phone_otp_fields
Revises: 004_add_wishlist_coupons_reviews
Create Date: 2026-12-08
"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = '005_add_phone_otp_fields'
down_revision = '004_add_wishlist_coupons_reviews'
branch_labels = None
depends_on = None


def upgrade():
    op.add_column('users', sa.Column('phone_otp', sa.String(6), nullable=True))
    op.add_column('users', sa.Column('phone_otp_expires_at', sa.DateTime(timezone=True), nullable=True))
    op.add_column('users', sa.Column('phone_verified', sa.Boolean(), nullable=False, server_default='false'))


def downgrade():
    op.drop_column('users', 'phone_verified')
    op.drop_column('users', 'phone_otp_expires_at')
    op.drop_column('users', 'phone_otp')
