from typing import Optional
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail, Email, To, Content
from app.core.config import settings


class EmailService:
    def __init__(self):
        self.client = SendGridAPIClient(api_key=settings.SENDGRID_API_KEY) if settings.SENDGRID_API_KEY else None
    
    def send_email(self, to_email: str, subject: str, html_content: str) -> bool:
        if not self.client:
            print(f"Email service not configured. Would send to {to_email}: {subject}")
            return True
        
        try:
            from_email = Email(settings.SENDGRID_FROM_EMAIL)
            to = To(to_email)
            content = Content("text/html", html_content)
            mail = Mail(from_email, to, subject, content)
            
            response = self.client.send(mail)
            return response.status_code == 202
        except Exception as e:
            print(f"Failed to send email: {e}")
            return False
    
    def send_verification_email(self, to_email: str, verification_token: str) -> bool:
        verification_url = f"{settings.FRONTEND_URL}/auth/verify-email?token={verification_token}"
        html_content = f"""
        <h2>Email Verification</h2>
        <p>Please click the link below to verify your email:</p>
        <a href="{verification_url}">Verify Email</a>
        <p>This link will expire in 24 hours.</p>
        """
        return self.send_email(to_email, "Verify Your Email", html_content)
    
    def send_password_reset_email(self, to_email: str, reset_token: str) -> bool:
        reset_url = f"{settings.FRONTEND_URL}/auth/reset-password?token={reset_token}"
        html_content = f"""
        <h2>Password Reset</h2>
        <p>Please click the link below to reset your password:</p>
        <a href="{reset_url}">Reset Password</a>
        <p>This link will expire in 1 hour.</p>
        """
        return self.send_email(to_email, "Reset Your Password", html_content)
    
    def send_order_confirmation(self, to_email: str, order_number: str) -> bool:
        html_content = f"""
        <h2>Order Confirmation</h2>
        <p>Thank you for your order!</p>
        <p>Order Number: {order_number}</p>
        <p>You will receive another email when your order ships.</p>
        """
        return self.send_email(to_email, f"Order Confirmation - {order_number}", html_content)


email_service = EmailService()
