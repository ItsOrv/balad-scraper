# تحلیل صفحه جزئیات کسب‌وکار در بلد و نشان

## بررسی انجام شده

### روش دسترسی به صفحه جزئیات
- از داده‌های `__NEXT_DATA__` در صفحه اصلی، می‌توان `token` و `urlTitle` را استخراج کرد
- URL صفحه جزئیات: `https://balad.ir/poi/{token}` یا `https://balad.ir/{urlTitle}`

### یافته‌ها

1. **ساختار URL**:
   - Format 1: `https://balad.ir/poi/{token}` (استفاده از token)
   - Format 2: `https://balad.ir/{urlTitle}` (استفاده از urlTitle - ممکن است 404 بدهد)

2. **داده‌های موجود در صفحه اصلی**:
   - `name`: نام کسب‌وکار
   - `category`: دسته‌بندی
   - `token`: شناسه یکتا
   - `urlTitle`: عنوان URL
   - `centerPoint`: مختصات جغرافیایی
   - `rating`: امتیاز و تعداد نظرات

