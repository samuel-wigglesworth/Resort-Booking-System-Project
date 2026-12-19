from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from bookings.models import Booking
from .models import Payment


def make_payment(request, booking_id):
    booking = get_object_or_404(Booking, pk=booking_id)
    if request.method == "POST":
        method = request.POST.get("method", "card") or "card"
        Payment.objects.create(
            booking=booking,
            amount=booking.total_price,
            method=method,
            status="paid",
        )
        booking.status = "confirmed"
        booking.save(update_fields=["status"])
        messages.success(request, "Payment received. Booking confirmed.")
        return redirect("dashboard")
    return render(request, "payments/payment.html", {"booking": booking})
