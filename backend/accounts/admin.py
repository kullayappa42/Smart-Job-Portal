
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.http import HttpResponse
from django.utils import timezone
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from .models import User, StudentProfile, RecruiterProfile


# Export registered users to Excel
@admin.action(description="Export selected users to Excel")
def export_users_to_excel(modeladmin, request, queryset):

    # Only superusers can export user details
    if not request.user.is_superuser:
        from django.core.exceptions import PermissionDenied
        raise PermissionDenied

    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Registered Users"

    # Excel column headings
    headers = [
        "ID",
        "Username",
        "First Name",
        "Last Name",
        "Email",
        "Phone",
        "Role",
        "Account Status",
        "Registration Date"
    ]

    sheet.append(headers)

    # Header styling
    for cell in sheet[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill(
            start_color="217346",
            end_color="217346",
            fill_type="solid"
        )
        cell.alignment = Alignment(horizontal="center")

    # Fetch user details from database
    for user in queryset:
        sheet.append([
            user.id,
            user.username,
            user.first_name,
            user.last_name,
            user.email,
            user.phone,
            user.role,
            "Active" if user.is_active else "Inactive",
            timezone.localtime(user.date_joined).strftime(
                "%d-%m-%Y %H:%M"
            ) if timezone.is_aware(user.date_joined)
            else user.date_joined.strftime("%d-%m-%Y %H:%M")
        ])

        # Treat user-entered values as text, not formulas
        for cell in sheet[sheet.max_row]:
            if isinstance(cell.value, str):
                cell.data_type = "s"

    # Adjust column widths
    for column in sheet.columns:
        max_length = max(
            len(str(cell.value or "")) for cell in column
        )
        sheet.column_dimensions[
            column[0].column_letter
        ].width = min(max_length + 5, 60)

    sheet.freeze_panes = "A2"
    sheet.auto_filter.ref = sheet.dimensions

    # Download Excel file
    response = HttpResponse(
        content_type=(
            "application/vnd.openxmlformats-officedocument"
            ".spreadsheetml.sheet"
        )
    )

    response["Content-Disposition"] = (
        'attachment; filename="Registered_Users.xlsx"'
    )

    workbook.save(response)
    return response


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = [
        'username',
        'email',
        'role',
        'is_active',
        'date_joined'
    ]

    list_filter = ['role', 'is_active', 'is_staff']

    fieldsets = UserAdmin.fieldsets + (
        ('Role Info', {'fields': ('role', 'phone')}),
    )

    actions = [export_users_to_excel]

    def get_actions(self, request):
        actions = super().get_actions(request)

        if not request.user.is_superuser:
            actions.pop("export_users_to_excel", None)

        return actions


admin.site.register(StudentProfile)
admin.site.register(RecruiterProfile)
