from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from rooms.models import Room
from .models import Guest, Booking


def create_booking(request, room_id):
    room = get_object_or_404(Room, pk=room_id)
    if request.method == "POST":
        check_in = request.POST.get("check_in")
        check_out = request.POST.get("check_out")
        adults = int(request.POST.get("adults") or 1)
        children = int(request.POST.get("children") or 0)
        special_requests = request.POST.get("special_requests", "") or ""

        guest = Guest.objects.create(
            first_name=request.POST.get("guest_first_name", "") or "",
            last_name=request.POST.get("guest_last_name", "") or "",
            email=request.POST.get("guest_email", "") or "",
            phone=request.POST.get("guest_phone", "") or "",
        )

        nights = Booking(check_in=check_in, check_out=check_out).nights if check_in and check_out else 1
        total_price = room.price_per_night * nights

        booking = Booking.objects.create(
            guest=guest,
            room=room,
            check_in=check_in,
            check_out=check_out,
            adults=adults,
            children=children,
            status="pending",
            special_requests=special_requests,
            total_price=total_price,
        )
        messages.success(request, "Booking created successfully. Proceed to payment.")
        return redirect("make_payment", booking_id=booking.pk)

    total_price = room.price_per_night
    return render(request, "bookings/create_booking.html", {"room": room, "total_price": total_price})
