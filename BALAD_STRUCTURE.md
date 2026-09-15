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
              items: [
                {
                  name: "نام کسب‌وکار",
                  category: "دسته‌بندی",
                  centerPoint: { coordinates: [lon, lat] },
                  urlTitle: "url-slug",
                  rating: { score: 4.5, count: 100 }
                }
              ]
            }
          }
        ]
      }
    }
  }
}
```

#### 2. DOM Structure
- کلاس‌های CSS با BEM-like naming: `ComponentName_element__hash`
- مثال: `PoiItem_container__3Rj7u`, `Button_button__NTtqi`
- استفاده از CSS Modules

### Selectorهای به‌روزرسانی شده

#### برای استخراج داده:
1. **اولویت اول**: استخراج از `__NEXT_DATA__` script tag
2. **اولویت دوم**: استخراج از DOM با selectorهای عمومی

#### Selectorهای DOM:
