from django.contrib.auth import authenticate, login, logout
from django.contrib import messages
from django.shortcuts import render, redirect


def _staff_dashboard_or_home(user):
    return "dashboard" if (user.is_staff or user.is_superuser) else "room_list"


def user_login(request):
    if request.user.is_authenticated:
        return redirect(_staff_dashboard_or_home(request.user))
    if request.method == "POST":
        username = (request.POST.get("username") or "").strip()
        password = request.POST.get("password") or ""
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect(_staff_dashboard_or_home(user))
        messages.error(request, "Invalid username or password.")
    return render(request, "accounts/login.html")


def user_logout(request):
    logout(request)
    messages.info(request, "You have been signed out.")
    return redirect("room_list")
