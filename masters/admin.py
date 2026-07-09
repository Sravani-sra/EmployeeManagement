from django.contrib import admin
from .models import Country, State, City, Skill


@admin.register(Country)
class CountryAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "country_name",
        "created_at",
    )

    search_fields = (
        "country_name",
    )


@admin.register(State)
class StateAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "state_name",
        "country",
    )

    list_filter = (
        "country",
    )

    search_fields = (
        "state_name",
    )


@admin.register(City)
class CityAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "city_name",
        "state",
    )

    list_filter = (
        "state",
    )

    search_fields = (
        "city_name",
    )


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "skill_name",
    )

    search_fields = (
        "skill_name",
    )