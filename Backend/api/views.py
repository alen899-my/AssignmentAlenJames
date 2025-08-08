"""
Views for the API.
"""

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Doctor, Appointment
from .serializers import DoctorSerializer, AppointmentSerializer
from rest_framework import status


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def display_user(request):
    """
    Returns the username of the current user.
    """
    user = request.user
    return Response({
        'username': user.username,
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_doctors(request):
    """
    Returns a list of all doctors.
    """
    doctors = Doctor.objects.all()
    serializer = DoctorSerializer(doctors, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_appointment(request):
    """
    Creates a new appointment.
    """
    serializer = AppointmentSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_appointments(request):
    """
    Returns a list of all appointments for the current user.
    """
    user = request.user
    appointments = Appointment.objects.filter(user=user)
    serializer = AppointmentSerializer(appointments, many=True)
    return Response(serializer.data)
