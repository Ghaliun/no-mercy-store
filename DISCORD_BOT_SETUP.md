# إعداد بوت Discord 🤖

دليل شامل لإعداد بوت Discord للمتجر.

## الخطوة 1: إنشاء تطبيق Discord

1. اذهب إلى [Discord Developer Portal](https://discord.com/developers/applications)
2. انقر على "New Application"
3. أدخل اسم التطبيق: "No Mercy Store Bot"
4. انقر "Create"

## الخطوة 2: إنشاء البوت

1. في الجانب الأيسر، انقر على "Bot"
2. انقر على "Add Bot"
3. تحت "TOKEN"، انقر على "Copy"
4. احفظ التوكن في مكان آمن

## الخطوة 3: تعيين الصلاحيات

1. اذهب إلى "OAuth2" → "URL Generator"
2. اختر الصلاحيات التالية:
   - `bot`
   - `applications.commands`

3. اختر الأذونات التالية:
   - `Send Messages`
   - `Embed Links`
   - `Read Message History`
   - `Use Slash Commands`

4. انسخ الرابط المُنتج وافتحه في متصفح لإضافة البوت إلى السيرفر

## الخطوة 4: إعداد المتغيرات

أنشئ ملف `.env` في جذر المشروع:

```env
DISCORD_TOKEN=your-bot-token-here
GUILD_ID=your-server-id-here
API_URL=http://localhost:3000
```

### كيفية الحصول على GUILD_ID:
1. في Discord، فعّل "Developer Mode" (Settings → Advanced → Developer Mode)
2. اضغط بزر الفأرة الأيمن على اسم السيرفر
3. انقر "Copy Server ID"

## الخطوة 5: تثبيت الاعتماديات

```bash
npm install discord.js axios dotenv
```

## الخطوة 6: تشغيل البوت

```bash
node discord-bot.js
```

يجب أن ترى:
```
🚀 بوت Discord يبدأ التشغيل...
✅ بوت Discord متصل: BotName#1234
✅ تم تسجيل الأوامر
```

## الأوامر المتاحة

### `/activate`
طلب تفعيل في السيرفر

**الخيارات:**
- `type`: نوع التفعيل (مجاني/فوري)

**مثال:**
```
/activate type:مجاني
```

### `/status`
التحقق من حالة طلبك

### `/help`
عرض المساعدة

## استكشاف الأخطاء

### البوت لا يستجيب
- تأكد من أن التوكن صحيح
- تأكد من أن البوت لديه الأذونات المطلوبة
- تأكد من أن الخادم يعمل على `http://localhost:3000`

### الأوامر لا تظهر
- انتظر بضع دقائق بعد تشغيل البوت
- جرب إعادة تحميل Discord (Ctrl+R)
- تأكد من أن `GUILD_ID` صحيح

### خطأ في الاتصال بالخادم
- تأكد من أن الخادم يعمل
- تأكد من أن `API_URL` صحيح في `.env`

## الأمان

⚠️ **لا تشارك التوكن مع أحد!**

إذا تسرب التوكن:
1. اذهب إلى Discord Developer Portal
2. اذهب إلى Bot → TOKEN
3. انقر على "Regenerate"

## الدعم

للمساعدة، تواصل مع فريق التطوير.
