from django.db import models
from datetime import date
from django.contrib.auth.models import User
from django.core.exceptions import ValidationError

#Doctor model to store information about doctors
class Doctor(models.Model):
    name=models.CharField(max_length=100)
    speciality=models.CharField(max_length=100)
    department=models.CharField(max_length=100)
    def __str__(self):
        return self.name
    
#Appointment model to store information about patient appointments
class Appointment(models.Model):
    patient_name=models.CharField(max_length=100)
    age=models.IntegerField()
    Appointment_date=models.DateField()
    doctor=models.ForeignKey(Doctor, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)

    def valid(self):
        if self.Appointment_date < date.today():
            raise ValueError("Appointment date cannot be in the past")
    def __str__(self):
        return f"{self.patient_name} - {self.doctor.name} on {self.Appointment_date}"