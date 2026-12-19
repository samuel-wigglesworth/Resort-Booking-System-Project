from django.contrib.auth.decorators import user_passes_test
from django.db.models import Q
from django.shortcuts import render
from bookings.models import Booking, Guest


def _is_staff(user):
    return user.is_authenticated and (user.is_staff or user.is_superuser)


@user_passes_test(_is_staff, login_url="/login/")
def dashboard(request):
    bookings = Booking.objects.select_related("guest", "room").all()
    guests = Guest.objects.all()

    status = (request.GET.get("status") or "").strip()
    q = (request.GET.get("q") or "").strip()
    gq = (request.GET.get("gq") or "").strip()

    if status:
        bookings = bookings.filter(status=status)
    if q:
        bookings = bookings.filter(
            Q(guest__first_name__icontains=q)
            | Q(guest__last_name__icontains=q)
            | Q(guest__email__icontains=q)
            | Q(room__name__icontains=q)
        )
    if gq:
        guests = guests.filter(
            Q(first_name__icontains=gq)
            | Q(last_name__icontains=gq)
            | Q(email__icontains=gq)
            | Q(phone__icontains=gq)
        )

    total_bookings = bookings.count()
    total_guests = guests.count()
    confirmed = bookings.filter(status="confirmed").count()
    pending = bookings.filter(status="pending").count()
    checked_in = bookings.filter(status="checked-in").count()
    cancelled = bookings.filter(status="cancelled").count()
    revenue = sum((b.total_price for b in bookings), 0)

    statuses = Booking.STATUS_CHOICES

    return render(
        request,
        "reports/dashboard.html",
        {
            "bookings": bookings,
            "guests": guests,
            "statuses": statuses,
            "current_status": status,
            "current_q": q,
            "current_gq": gq,
            "total_bookings": total_bookings,
            "total_guests": total_guests,
            "confirmed": confirmed,
            "pending": pending,
            "checked_in": checked_in,
            "cancelled": cancelled,
            "revenue": revenue,
        },
    )
