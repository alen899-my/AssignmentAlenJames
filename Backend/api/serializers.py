"""
Serializers for the API.
"""

from rest_framework import serializers
from .models import Doctor, Appointment
from datetime import date

class DoctorSerializer(serializers.ModelSerializer):
    """
    A serializer for the Doctor model.
    """

    class Meta:
        """
        Meta class for the DoctorSerializer.
        """
        model = Doctor
        fields = "__all__"


from rest_framework import serializers
from .models import Doctor, Appointment
from datetime import date

class DoctorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = "__all__"

class AppointmentSerializer(serializers.ModelSerializer):
    doctor = DoctorSerializer(read_only=True)  # Nested doctor serializer

    class Meta:
        model = Appointment
        fields = "__all__"
        read_only_fields = ['user']

    def validate(self, data):
        appointment_date = data.get("Appointment_date")
        if appointment_date and appointment_date < date.today():
            raise serializers.ValidationError({"Appointment_date": "Appointment date cannot be in the past"})
        return data
