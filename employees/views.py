from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from .models import Employee
from .serializers import EmployeeSerializer


class EmployeeViewSet(viewsets.ModelViewSet):

    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer
    permission_classes = [AllowAny]

    # -------------------------------
    # GET /api/employees/
    # -------------------------------
    def list(self, request, *args, **kwargs):

        employees = self.get_queryset()
        serializer = self.get_serializer(employees, many=True)

        return Response({
            "success": True,
            "message": "Employee List",
            "data": serializer.data
        })

    # -------------------------------
    # POST /api/employees/
    # -------------------------------
    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(data=request.data)

        if serializer.is_valid():

            serializer.save()

            return Response({
                "success": True,
                "message": "Employee Created Successfully",
                "data": serializer.data
            }, status=status.HTTP_201_CREATED)

        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    # -------------------------------
    # GET /api/employees/<id>/
    # -------------------------------
    def retrieve(self, request, *args, **kwargs):

        employee = self.get_object()
        serializer = self.get_serializer(employee)

        return Response({
            "success": True,
            "data": serializer.data
        })

    # -------------------------------
    # PUT /api/employees/<id>/
    # -------------------------------
    def update(self, request, *args, **kwargs):

        employee = self.get_object()

        serializer = self.get_serializer(
            employee,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response({
                "success": True,
                "message": "Employee Updated Successfully",
                "data": serializer.data
            })

        return Response({
            "success": False,
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    # -------------------------------
    # DELETE /api/employees/<id>/
    # -------------------------------
    def destroy(self, request, *args, **kwargs):

        employee = self.get_object()

        employee.delete()

        return Response({
            "success": True,
            "message": "Employee Deleted Successfully"
        },)