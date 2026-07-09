from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Country, State, City, Skill
from .serializers import (
    CountrySerializer,
    StateSerializer,
    CitySerializer,
    SkillSerializer,
)


# -----------------------------
# Country
# -----------------------------
class CountryViewSet(viewsets.ModelViewSet):

    queryset = Country.objects.all().order_by("country_name")

    serializer_class = CountrySerializer

    permission_classes = [AllowAny]


# -----------------------------
# State
# -----------------------------
class StateViewSet(viewsets.ModelViewSet):

    queryset = State.objects.all().order_by("state_name")

    serializer_class = StateSerializer

    permission_classes = [AllowAny]


# -----------------------------
# City
# -----------------------------
class CityViewSet(viewsets.ModelViewSet):

    queryset = City.objects.all().order_by("city_name")

    serializer_class = CitySerializer

    permission_classes = [AllowAny]


# -----------------------------
# Skill
# -----------------------------
class SkillViewSet(viewsets.ModelViewSet):

    queryset = Skill.objects.all().order_by("skill_name")

    serializer_class = SkillSerializer

    permission_classes = [AllowAny]