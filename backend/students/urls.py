# from django.urls import path
# from .views import StudentCreateView,AcademicInfoCreateView,StudentInterestCreateView,StudentFuturePlanCreateView,StudentAdditionalInfoCreateView
# from .views_admin import dashboard_stats, course_chart, registration_growth, latest_students

# urlpatterns = [

#     path('students/', StudentCreateView.as_view(), name='student-create'),
#      path('academic/', AcademicInfoCreateView.as_view()),
#      path('interest/', StudentInterestCreateView.as_view()),
#      path('future-plan/', StudentFuturePlanCreateView.as_view(), name='future_plan'),
#      path('additional-info/', StudentAdditionalInfoCreateView.as_view(), name='additional_info'),

#      # Admin Dashboard APIs
#     path('admin/dashboard/', dashboard_stats),
#     path('admin/course-chart/', course_chart),
#     path('admin/registration-growth/', registration_growth),
#     path('admin/latest-students/', latest_students),


# ]

from django.urls import path
from .views import StudentView, AcademicInfoCreateView, StudentInterestCreateView, StudentFuturePlanCreateView, StudentAdditionalInfoCreateView
from .views_admin import dashboard_stats, course_chart, registration_growth, latest_students

urlpatterns = [

    path('students/', StudentView.as_view(), name='students'),

    path('academic/', AcademicInfoCreateView.as_view()),
    path('interest/', StudentInterestCreateView.as_view()),
    path('future-plan/', StudentFuturePlanCreateView.as_view(), name='future_plan'),
    path('additional-info/', StudentAdditionalInfoCreateView.as_view(), name='additional_info'),

    # Admin Dashboard APIs
    path('admin/dashboard/', dashboard_stats),
    path('admin/course-chart/', course_chart),
    path('admin/registration-growth/', registration_growth),
    path('admin/latest-students/', latest_students),

]