from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Count
from django.db.models.functions import TruncMonth

from .models import Student, AcademicInfo


@api_view(['GET'])
def dashboard_stats(request):

    total_students = Student.objects.count()
    total_courses = AcademicInfo.objects.values('course').distinct().count()
    applications = Student.objects.count()
    active_users = Student.objects.count()

    return Response({
        "total_students": total_students,
        "total_courses": total_courses,
        "applications": applications,
        "active_users": active_users
    })


@api_view(['GET'])
def course_chart(request):

    data = AcademicInfo.objects.values("course").annotate(count=Count("course"))

    return Response(data)


@api_view(['GET'])
def registration_growth(request):

    data = Student.objects.annotate(
        month=TruncMonth("created_at")
    ).values("month").annotate(count=Count("id"))

    return Response(data)


@api_view(['GET'])
def latest_students(request):

    students = Student.objects.all().order_by("-id")[:10]

    data = []

    for s in students:

        course = ""

        if AcademicInfo.objects.filter(student=s).exists():
            course = AcademicInfo.objects.get(student=s).course

        data.append({
            "id": s.id,
            "name": s.full_name,
            "email": s.email,
            "mobile": s.mobile,
            "course": course
        })

    return Response(data)