# Bramhakrupa Infra LLP — Website (MERN Stack)

Business card se banaya gaya official website + inquiry backend for
**Bramhakrupa Infra LLP** (Stone Aggregate, GSB, Sand, M-Sand supplier — Punawale, Pune).

## 1. Project Structure

```
brahmakrupa-infra/
  backend/     Express + MongoDB API (stores contact/quote inquiries)
  frontend/    React + Vite + Tailwind website
```

## 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env      # edit MONGO_URI if using Atlas
npm run dev                # starts on http://localhost:5000
```

MongoDB local nahi hai to free **MongoDB Atlas** cluster bana lo (Google:
"MongoDB Atlas free tier"), connection string `.env` me `MONGO_URI` me daal do.

### API Endpoints
| Method | Route                | Purpose                       |
|--------|-----------------------|--------------------------------|
| GET    | /api/health           | Health check                   |
| POST   | /api/inquiries        | Naya inquiry/quote request     |
| GET    | /api/inquiries        | Sab inquiries dekho (admin)    |
| PATCH  | /api/inquiries/:id    | Status update (new/contacted)  |
| DELETE | /api/inquiries/:id    | Inquiry delete karo             |

### Inquiry notifications (Email + WhatsApp)

Jab bhi koi website ke contact form se inquiry submit karta hai:
1. Data MongoDB me save hota hai (hamesha, chahe notifications on ho ya off).
2. Email notification jaata hai (Gmail).
3. WhatsApp message jaata hai Abhijit aur Harshwardhan dono ke number par (Twilio ke through).

**Email setup (Gmail App Password):**
1. Google Account &rarr; Security &rarr; 2-Step Verification on karo.
2. Security &rarr; App Passwords &rarr; naya app password banao ("Mail" ke liye).
3. `.env` me `EMAIL_USER=brahmakrupainfrallp@gmail.com` aur `EMAIL_PASS=<16-char app password>` daalo.
4. `EMAIL_TO` me wahi email daalo jaha inquiry email chahiye (same Gmail bhi chalega).

**WhatsApp setup (Twilio — free to start):**
1. **https://www.twilio.com/try-twilio** par free account banao.
2. Twilio Console dashboard se `Account SID` aur `Auth Token` copy karo, `.env` me daalo.
3. Console me **Messaging &rarr; Try it out &rarr; Send a WhatsApp message** khol kar sandbox join karo — wahan ek number milega (`whatsapp:+14155238886` jaisa), wo `TWILIO_WHATSAPP_FROM` me daalo.
4. Sandbox join karne ke liye Abhijit aur Harshwardhan dono ko apne WhatsApp se Twilio ke diye gaye number par ek join-code wala message bhejna hoga (Twilio screen par instructions milte hain) — ek baar join karne ke baad unko messages milna shuru ho jaayenge.
5. `.env` me `TWILIO_WHATSAPP_TO=whatsapp:+919561122621,whatsapp:+919561122620` (dono number comma se separate) daal do.
6. Production/real business use ke liye baad me Twilio ka **WhatsApp Business API** (sandbox se upgrade) le sakte ho, jisme join-code wali limitation nahi rehti — usme Twilio/Meta ka business verification lagta hai.

Agar `.env` me ye values nahi bhari, to app bina crash hue chalega — bas notifications skip ho jayenge aur server console me warning dikhega. Form submission aur database save hamesha kaam karega, notifications ke bina bhi.


## 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env      # VITE_API_BASE_URL point to your backend
npm run dev                # starts on http://localhost:5173
```

Production build:
```bash
npm run build       # dist/ folder generate hoga, kahi bhi host kar sakte ho
```

## 4. Deployment (recommended, free options)

- **Frontend**: Vercel ya Netlify par `frontend` folder deploy karo (build command `npm run build`, output `dist`).
- **Backend**: Render.com ya Railway.app par `backend` folder deploy karo.
- **Database**: MongoDB Atlas free cluster.
- Deploy hone ke baad, frontend ke `.env` me `VITE_API_BASE_URL` ko backend ke live URL se update karo, and backend ke `.env` me `CLIENT_ORIGIN` ko frontend ke live URL se update karo (CORS ke liye).

## 5. Domain (Google par register karne se pehle zaroori)

Website ko professional dikhane aur Google Business Profile verify karne ke
liye ek custom domain lena best rahega, jaise `brahmakrupainfrallp.com` —
GoDaddy, Namecheap, ya Hostinger se ₹500-800/year me mil jaata hai.

## 6. Business ko Google par register karna (Google Business Profile)

Yeh part main directly nahi kar sakta — isme aapka khud ka Google account,
mobile number verification, aur postcard/phone se address verification
lagta hai. Lekin poora process yahan hai, khud se 15-20 min me ho jayega:

1. Jao: **https://www.google.com/business/**
2. Apne Google account se sign in karo (business ke liye alag Gmail
   `brahmakrupainfrallp@gmail.com` use karo, jo card par bhi hai).
3. "Manage now" par click karo.
4. Business name daalo: **Bramhakrupa Infra LLP**
5. Business category choose karo: **"Construction material supplier"**
   ya **"Sand & gravel supplier"** (jo closest mile).
6. Address daalo (card se): **Gaikwad Nagar, Kate Wasti, Punawale, Pune
   City, Maharashtra, India — 411033**
7. Service area add karo (Pune City + nearby areas jaha delivery karte ho).
8. Phone number: **9561122621** ya **9561122620**
9. Website URL daalo (apna deployed frontend URL, ya abhi ke liye
   `brahmakrupainfrallp@gmail.com` ke against koi placeholder daal ke baad
   me update kar sakte ho).
10. Verification method choose karo — usually **phone call/SMS OTP** ya
    **postcard by mail** (postcard aane me 5-14 din lagte hain).
11. Verify ho jaane ke baad, photos upload karo (truck ka photo, quarry
    site, products — jo aapke paas hai wahi use karo), business hours set
    karo, aur products (Stone Aggregate, GSB, Sand, M-Sand) list karo.

Verification ke baad Google Search + Google Maps par business dikhne lagega.

## 7. Content jo already website me hai (business card se)

- Materials: Stone Aggregate, 10mm/20mm GSB, Sand, M-Sand
- USPs: Quality Assured, Timely Delivery, Best Price, Customer Satisfaction
- Contact: 9561122621 / 9561122620, brahmakrupainfrallp@gmail.com
- Address: Gaikwad Nagar, Kate Wasti, Punawale, Pune City, Maharashtra,
  India. 411033

Agar koi detail change karni ho (naya product, naya number, etc.), to
`frontend/src/components/` ke andar respective component edit kar dena —
har section (Hero, Products, Contact) apni file me hai.
