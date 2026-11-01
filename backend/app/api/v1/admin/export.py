from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
import csv
from io import StringIO

from app.core.deps import get_db, get_current_admin_user
from app.modules.auth.models import User
from app.modules.orders.models import Order

router = APIRouter()


@router.get("/orders")
async def export_orders_csv(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Export orders as CSV."""
    orders = db.query(Order).all()
    
    output = StringIO()
    writer = csv.writer(output)
    
    writer.writerow([
        "Order Number", "Status", "Total Amount", "Payment Method",
        "Created At", "User ID"
    ])
    
    for order in orders:
        writer.writerow([
            order.order_number,
            order.status.value,
            float(order.total_amount),
            order.payment_method,
            order.created_at.isoformat(),
            str(order.user_id) if order.user_id else "Guest"
        ])
    
    output.seek(0)
    
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=orders.csv"}
    )


@router.get("/products")
async def export_products_csv(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    """Export products as CSV."""
    from app.modules.catalog.models import Product
    
    products = db.query(Product).all()
    
    output = StringIO()
    writer = csv.writer(output)
    
    writer.writerow([
        "Name", "Slug", "Category ID", "Is Active",
        "Is Featured", "Is New", "Is Bestseller", "Created At"
    ])
    
    for product in products:
        writer.writerow([
            product.name,
            product.slug,
            str(product.category_id),
            product.is_active,
            product.is_featured,
            product.is_new,
            product.is_bestseller,
            product.created_at.isoformat()
        ])
    
    output.seek(0)
    
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=products.csv"}
    )
