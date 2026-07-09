from django.contrib import admin
from .models import Employee


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "first_name",
        "last_name",
        "email",
        "mobile",
        "country",
        "state",
        "city",
    )

    search_fields = (
        "first_name",
        "last_name",
        "email",
    )

    list_filter = (
        "country",
        "state",
        "city",
        "gender",
        "account_type",
    )

    filter_horizontal = (
        "skills",
    )