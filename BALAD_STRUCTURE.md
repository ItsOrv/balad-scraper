# ساختار سایت بلد و نشان

## بررسی انجام شده

بر اساس بررسی HTML و ساختار سایت balad.ir:

### ساختار کلی
- سایت از **Next.js** استفاده می‌کند
- داده‌ها در تگ `<script id="__NEXT_DATA__">` قرار دارند
- ساختار React با Server-Side Rendering

### ساختار داده‌ها

#### 1. Next.js Data Structure
```javascript
{
  props: {
    pageProps: {
      data: {
        widgets: [
          {
            type: "horizontal_list",
            data: {
