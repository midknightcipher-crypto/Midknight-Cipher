from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import func, and_
from datetime import datetime, timedelta

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.catalog.models import Product
from app.modules.orders.models import Order, Payment, OrderStatus, PaymentStatus

router = APIRouter()


class DashboardStats(BaseModel):
    total_revenue: float
    total_orders: int
    total_customers: int
    total_products: int
    pending_orders: int
    pending_payments: int
    completed_payments: int
    cancelled_orders: int


@router.get("/analytics")
async def get_analytics(
    date_range: str = "30d",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Get detailed analytics data for charts."""
    from datetime import datetime, timedelta
    from sqlalchemy import func, and_
    from app.modules.orders.models import Order, Payment, PaymentStatus, OrderStatus
    from app.modules.catalog.models import Product
    from app.modules.auth.models import User

    now = datetime.utcnow()
    if date_range == "7d":
        start_date = now - timedelta(days=7)
    elif date_range == "30d":
        start_date = now - timedelta(days=30)
    elif date_range == "90d":
        start_date = now - timedelta(days=90)
    else:
        start_date = now - timedelta(days=30)

    # Daily revenue over period
    daily_revenue = db.query(
        func.date(Payment.created_at).label('date'),
        func.sum(Payment.amount).label('revenue')
    ).join(Order).filter(
        Payment.status == PaymentStatus.COMPLETED,
        Payment.created_at >= start_date
    ).group_by(func.date(Payment.created_at)).all()

    # Top products by revenue
    top_products = db.query(
        Product.name,
        func.sum(Payment.amount).label('revenue')
    ).join(OrderItem, OrderItem.variant_id == ProductVariant.id).join(
        ProductVariant, ProductVariant.product_id == Product.id
    ).join(Order, Order.id == OrderItem.order_id).join(
        Payment, Payment.order_id == Order.id
    ).filter(
        Payment.status == PaymentStatus.COMPLETED,
        Payment.created_at >= start_date
    ).group_by(Product.id).order_by(func.sum(Payment.amount).desc()).limit(10).all()

    # Order status distribution
    status_distribution = db.query(
        Order.status,
        func.count(Order.id).label('count')
    ).filter(Order.created_at >= start_date).group_by(Order.status).all()

    # New customers over period
    new_customers = db.query(
        func.date(User.created_at).label('date'),
        func.count(User.id).label('count')
    ).filter(User.created_at >= start_date).group_by(func.date(User.created_at)).all()

    return {
        "daily_revenue": [{"date": str(r[0]), "revenue": float(r[1] or 0)} for r in daily_revenue],
        "top_products": [{"name": p[0], "revenue": float(p[1] or 0)} for p in top_products],
        "status_distribution": [{"status": s[0].value, "count": s[1]} for s in status_distribution],
        "new_customers": [{"date": str(c[0]), "count": c[1]} for c in new_customers]
    }
