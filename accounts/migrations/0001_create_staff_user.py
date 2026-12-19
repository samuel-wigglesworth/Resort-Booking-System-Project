from django.db import migrations


def create_staff_user(apps, schema_editor):
    User = apps.get_model("auth", "User")
    if not User.objects.filter(username="admin").exists():
        User.objects.create_superuser("admin", "admin@mapleleaf.in", "admin123")


def remove_staff_user(apps, schema_editor):
    User = apps.get_model("auth", "User")
    User.objects.filter(username="admin").delete()


class Migration(migrations.Migration):
    dependencies = [
        ("auth", "__latest__"),
    ]
    operations = [
        migrations.RunPython(create_staff_user, remove_staff_user),
    ]
