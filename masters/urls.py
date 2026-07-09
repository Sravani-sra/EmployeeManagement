from rest_framework.routers import DefaultRouter
from .views import (
    CountryViewSet,
    StateViewSet,
    CityViewSet,
    SkillViewSet,
)

router = DefaultRouter()

router.register(r"countries", CountryViewSet)
router.register(r"states", StateViewSet)
router.register(r"cities", CityViewSet)
router.register(r"skills", SkillViewSet)

urlpatterns = router.urls