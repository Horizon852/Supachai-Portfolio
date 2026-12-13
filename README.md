# Supachai Butsua – Portfolio (Next.js)

Next.js 15 (App Router) + TypeScript + CSS ธรรมดา (`app/globals.css`) + three.js สำหรับอนุภาค 3D

## รันในเครื่อง
```bash
npm install
npm run dev      # เปิด http://localhost:3000
npm run build    # ลอง build ก่อน deploy (ถ้าผ่านแปลว่าพร้อม)
```
ต้องใช้ Node.js 18.18 ขึ้นไป (แนะนำ 20 หรือ 22)

## Deploy ขึ้น Vercel
1. สร้าง repo บน GitHub แล้ว push โฟลเดอร์นี้ขึ้นไป
2. เข้า vercel.com → Add New → Project → เลือก repo นี้ → Deploy (ไม่ต้องตั้งค่าอะไรเพิ่ม)
3. ได้ลิงก์ `xxx.vercel.app` เอาไปใส่ใน CV / เมลสมัครงานได้เลย

## แก้ข้อมูล
ทุกอย่างอยู่ที่ **`data.ts`** ไฟล์เดียว: โปรเจกต์ ทักษะ ประสบการณ์ กิจกรรม ลิงก์ติดต่อ
- **ใส่ลิงก์ Live ของโปรเจกต์:** ใน `projects` เปลี่ยน `live: null` เป็น `live: "https://..."` ปุ่ม Live จะโผล่เอง
- **ใส่รูปโปรไฟล์:** วางไฟล์ที่ `public/images/profile.jpg` แล้วแก้ `photo: "/images/profile.jpg"`
- **ใส่รูปโปรเจกต์ AI Resume:** วางรูปใน `public/images/` แล้วแก้ `image: "/images/ชื่อไฟล์.jpg"`
- **ใส่/เปลี่ยนไฟล์ Resume:** วางไฟล์ PDF ไว้ที่ `public/Supachai_Butsua_CV.pdf` (ชื่อเดียวกับที่มีอยู่ ระบบจะผูกปุ่ม Resume ให้เอง) ถ้าอยากใช้ชื่ออื่นให้แก้ `cv` ใน `data.ts`
- **เปลี่ยนสี:** `--acc` ใน `app/globals.css` (ตอนนี้ `#5aa9ff`) และสีของแต่ละโปรเจกต์ใน `data.ts`

## ใส่ลิงก์เว็บลงใน Resume (ลำดับที่แนะนำ)
1. Deploy เว็บก่อน (ตอนนี้มี CV อยู่ในเว็บแล้ว ปุ่ม Resume ใช้ได้เลย)
2. ได้ลิงก์ `xxx.vercel.app` แล้ว เอาไปใส่ใน CV ของคุณ แล้ว export เป็น PDF ใหม่
3. วาง PDF ใหม่ทับ `public/Supachai_Butsua_CV.pdf` แล้ว push ขึ้น GitHub
4. Vercel จะ deploy ให้อัตโนมัติ ลิงก์เดิมใช้ได้ต่อ ไม่ต้องแก้อะไรในโค้ด

## โครงสร้าง
```
data.ts                ข้อมูลทั้งหมด
app/layout.tsx         ฟอนต์ + metadata (ชื่อ/คำอธิบายตอนแชร์ลิงก์)
app/page.tsx           ประกอบหน้า
app/globals.css        สไตล์ทั้งหมด
components/*.tsx       Hero, About, Experience, Stack, Projects, Activity, Contact ...
components/Effects.tsx เอฟเฟกต์ (โหลดนับเลข เส้นแสง 3D เคอร์เซอร์ terminal)
public/                รูป โลโก้ และไฟล์ CV
```

## หมายเหตุ
- คำทักทายหน้าโหลด (สวัสดี, Hello, ...) อยู่ที่ตัวแปร `W` ใน `components/Effects.tsx`
- ข้อความใน terminal (`help`, `about`, ...) อยู่ใน `components/Effects.tsx` (ตัวแปร `CM`) ถ้าแก้ข้อมูลใน `data.ts` อย่าลืมแก้ที่นี่ด้วย
- ถ้า `npm run build` แจ้ง error ให้ส่งข้อความ error มาถามได้เลย
