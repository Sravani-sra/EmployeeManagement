from django.db import models
from masters.models import Country, State, City, Skill


class Employee(models.Model):

    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Other', 'Other'),
    ]

    ACCOUNT_CHOICES = [
        ('Saving', 'Saving'),
        ('Current', 'Current'),
    ]

    first_name = models.CharField(max_length=100)

    last_name = models.CharField(max_length=100)

    email = models.EmailField(unique=True)

    mobile = models.CharField(max_length=15)

    gender = models.CharField(
        max_length=10,
        choices=GENDER_CHOICES
    )

    dob = models.DateField()

    address = models.TextField()

    country = models.ForeignKey(
        Country,
        on_delete=models.CASCADE
    )

    state = models.ForeignKey(
        State,
        on_delete=models.CASCADE
    )

    city = models.ForeignKey(
        City,
        on_delete=models.CASCADE
    )

    zip = models.CharField(max_length=10)

    account_type = models.CharField(
        max_length=20,
        choices=ACCOUNT_CHOICES
    )

    profile_image = models.ImageField(
        upload_to='employees/',
        blank=True,
        null=True
    )

    skills = models.ManyToManyField(Skill)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.first_name