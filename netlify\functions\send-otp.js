<!DOCTYPE html>
<html lang="gu">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Live Ahmedabad News - Digital Media Portal</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
  <style>
    :root {
      --red: #e60000;
      --dark: #111827;
      --light: #f3f4f6;
      --stamp-blue: #1e3a8a;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; }
    body { background: var(--light); color: #111; }

    header {
      background: linear-gradient(135deg, #d50000, #111827);
      color: #fff;
      padding: 14px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.25);
    }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand h1 { font-size: 21px; font-weight: 900; letter-spacing: 0.5px; }
    .brand p { font-size: 12px; color: #fde047; }
    nav { display: flex; gap: 8px; flex-wrap: wrap; }
    nav button {
      background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.3);
      padding: 8px 13px; border-radius: 6px; cursor: pointer; font-weight: 700; font-size: 13px;
    }
    nav button.active, nav button:hover { background: #facc15; color: #000; border-color: #facc15; }

    .container { max-width: 1120px; margin: 20px auto; padding: 0 15px; }
    .section { display: none; }
    .section.active { display: block; }

    .card { background: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); margin-bottom: 20px; }
    .card h2 { font-size: 19px; margin-bottom: 15px; color: var(--red); border-bottom: 2px solid #f3f4f6; padding-bottom: 8px; }

    .news-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 20px; margin-top: 15px; }
    .news-card {
      background: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      border-top: 4px solid var(--red); display: flex; flex-direction: column;
    }
    .news-media img, .news-media video { width: 100%; height: 210px; object-fit: cover; display: block; background: #000; }
    .news-body { padding: 15px; flex: 1; }
    .news-tag { background: #fee2e2; color: var(--red); font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 4px; display: inline-block; margin-bottom: 8px; }
    .news-body h3 { font-size: 17px; margin-bottom: 8px; }
    .news-body p { font-size: 14px; color: #374151; line-height: 1.5; }
    .news-meta { font-size: 11px; color: #6b7280; margin-top: 10px; border-top: 1px solid #eee; padding-top: 8px; }

    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
    .form-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 12px; }
    label { font-size: 13px; font-weight: 700; color: #374151; }
    input, select, textarea { padding: 10px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 14px; width: 100%; }

    .btn {
      background: var(--red); color: #fff; border: none; padding: 11px 18px; border-radius: 6px;
      font-weight: 700; cursor: pointer; font-size: 14px; display: inline-flex; align-items: center; gap: 6px;
    }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-dark { background: #111827; }
    .btn-green { background: #15803d; }
    .btn-blue { background: #1d4ed8; }

    .status-msg {
      padding: 10px 14px; border-radius: 6px; font-size: 13px; font-weight: 700; margin-top: 10px; display: none;
    }
    .status-ok { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
    .status-err { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }

    /* ================= EXACT ID CARD FRONT & BACK DESIGN ================= */
    .cards-pair {
      display: flex; flex-wrap: wrap; gap: 24px; justify-content: center; margin-top: 15px;
    }
    .dm-card {
      width: 325px;
      height: 515px;
      background: #ffffff;
      border: 3px solid #e60000;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      box-shadow: 0 6px 20px rgba(0,0,0,0.18);
    }

    .dm-front-top {
      background: #e60000;
      color: #fff;
      text-align: center;
      padding: 10px 8px 46px;
      clip-path: polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%);
    }
    .dm-front-top .t1 {
      font-family: Impact, 'Arial Black', sans-serif;
      font-size: 28px;
      letter-spacing: 1px;
      line-height: 1;
    }
    .dm-front-top .t2 {
      font-family: 'Arial Black', Impact, sans-serif;
      font-size: 38px;
      font-weight: 900;
      letter-spacing: 1.5px;
      line-height: 1.05;
      transform: scaleY(1.08);
    }

    .dm-mid-row {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      padding: 0 12px;
      margin-top: -58px;
      position: relative;
      z-index: 2;
    }
    .dm-photo-circle {
      width: 132px;
      height: 132px;
      border-radius: 50%;
      border: 3px solid #d1d5db;
      background: #f3f4f6;
      object-fit: cover;
      display: block;
    }

    .mic-badge {
      width: 66px;
      height: 66px;
      border-radius: 14px;
      background: radial-gradient(circle at 35% 30%, #4b3621, #18181b 75%);
      border: 2px solid #52525b;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4px;
      text-align: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.35);
      flex-shrink: 0;
    }
    .mic-badge .live-pill {
      background: #dc2626;
      color: #fff;
      font-size: 7px;
      font-weight: 900;
      padding: 1px 4px;
      border-radius: 3px;
      align-self: flex-end;
      margin-top: -4px;
    }
    .mic-badge .city-txt {
      color: #fbbf24;
      font-size: 9px;
      font-weight: 800;
      line-height: 1.1;
      margin-top: 2px;
    }
    .mic-badge .news-box {
      background: #b91c1c;
      color: #fff;
      font-size: 9px;
      font-weight: 900;
      padding: 1px 6px;
      border-radius: 2px;
      margin-top: 2px;
      letter-spacing: 0.5px;
    }

    .dm-qr {
      width: 66px;
      height: 66px;
      border: 1.5px solid #1e3a8a;
      padding: 2px;
      background: #fff;
    }

    .dm-person {
      text-align: center;
      padding: 6px 10px 2px;
    }
    .dm-person h3 {
      font-size: 16px;
      font-weight: 900;
      color: #111;
      text-transform: uppercase;
    }
    .dm-person span {
      font-size: 12px;
      font-weight: 800;
      color: #e60000;
      text-transform: uppercase;
    }

    .dm-fields {
      padding: 4px 14px 8px;
      font-size: 12.5px;
      font-weight: 600;
      color: #111;
      line-height: 1.55;
    }
    .dm-fields table { width: 100%; border-collapse: collapse; margin: 0; }
    .dm-fields td { border: none; padding: 1.5px 0; vertical-align: top; }
    .dm-fields td.lbl { width: 84px; font-weight: 700; }
    .dm-fields td.col { width: 12px; font-weight: 700; }

    .dm-bottom-bar {
      background: #e60000;
      color: #fff;
      font-family: Impact, 'Arial Black', sans-serif;
      font-size: 21px;
      letter-spacing: 0.6px;
      text-align: center;
      padding: 7px 4px;
      text-transform: uppercase;
    }

    /* BACK SIDE STYLES */
    .dm-back-top {
      background: #e60000;
      color: #fff;
      text-align: center;
      padding: 6px 8px;
    }
    .dm-back-top .t1 {
      font-family: Impact, 'Arial Black', sans-serif;
      font-size: 23px;
      letter-spacing: 1px;
      line-height: 1;
    }
    .dm-back-top .t2 {
      font-family: 'Arial Black', Impact, sans-serif;
      font-size: 32px;
      font-weight: 900;
      letter-spacing: 2px;
      line-height: 1;
    }
    .dm-back-body {
      padding: 8px 12px;
      text-align: center;
      font-size: 12px;
      font-weight: 700;
      color: #111;
      line-height: 1.38;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .dm-back-body p { margin-bottom: 5px; }
    .dm-back-contact {
      text-align: left;
      font-size: 12px;
      font-weight: 700;
      margin-top: 2px;
      line-height: 1.45;
    }
    .dm-back-seals {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 4px 6px 2px;
    }

    /* AUTHORITY LETTER DESIGN */
    .auth-letter {
      width: 100%; max-width: 720px; background: #fff; border: 3px solid #e60000;
      padding: 26px; position: relative; box-shadow: 0 6px 18px rgba(0,0,0,0.12);
      margin: 20px auto 0;
    }
    .letter-head {
      border-bottom: 3px solid #e60000; padding-bottom: 12px; margin-bottom: 18px;
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
    }
    .letter-head h2 { color: #e60000; font-size: 24px; margin: 0; border: none; font-weight: 900; }
    .letter-head p { font-size: 12px; color: #374151; font-weight: 600; }
    .letter-body { font-size: 14px; line-height: 1.75; color: #111; }
    .letter-sign-row {
      display: flex; justify-content: space-between; align-items: center; margin-top: 28px;
    }

    /* Team Grid */
    .team-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 15px; }
    .member-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 14px; text-align: center; }
    .member-card img { width: 75px; height: 75px; border-radius: 50%; object-fit: cover; border: 2px solid var(--red); margin-bottom: 8px; }

    table.admin-tbl { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 10px; }
    table.admin-tbl th, table.admin-tbl td { border: 1px solid #e5e7eb; padding: 9px; text-align: left; }
    table.admin-tbl th { background: #f3f4f6; }

    footer { background: #111827; color: #d1d5db; text-align: center; padding: 18px; margin-top: 40px; font-size: 13px; }
  </style>
</head>
<body>

<header>
  <div class="brand">
    <div class="mic-badge" style="width:52px; height:52px;">
      <span style="font-size:16px;">🎙️</span>
      <span class="city-txt" style="font-size:7px;">Ahmedabad</span>
      <span class="news-box" style="font-size:7px;">NEWS</span>
    </div>
    <div>
      <h1>LIVE AHMEDABAD NEWS</h1>
      <p>Digital Media Portal & Weekly Newspaper • Helpline: 9274915830</p>
    </div>
  </div>
  <nav>
    <button class="active" onclick="showTab('home', this)">📰 Latest News</button>
    <button onclick="showTab('register', this)">🪪 Reporter Join</button>
    <button onclick="showTab('verify', this)">📥 Download ID / Letter (OTP)</button>
    <button onclick="showTab('team', this)">👥 Press Team</button>
    <button onclick="showTab('admin', this)">🔐 Admin Panel</button>
  </nav>
</header>

<div class="container">

  <!-- 1. LATEST NEWS SECTION -->
  <div id="home" class="section active">
    <div class="card">
      <h2>🔥 Breaking & Latest Ahmedabad News</h2>
      <div id="newsContainer" class="news-grid"></div>
    </div>
  </div>

  <!-- 2. REPORTER REGISTRATION SECTION -->
  <div id="register" class="section">
    <div class="card">
      <h2>🪪 New Reporter Registration Form</h2>
      <form id="regForm" onsubmit="submitReporter(event)">
        <div class="form-grid">
          <div class="form-group">
            <label>Full Name *</label>
            <input type="text" id="rName" required placeholder="Enter full name" />
          </div>
          <div class="form-group">
            <label>Designation / Role *</label>
            <select id="rRole">
              <option value="Press Reporter">Press Reporter</option>
              <option value="Crime Reporter">Crime Reporter</option>
              <option value="Bureau Chief">Bureau Chief</option>
              <option value="Cameraman">Cameraman</option>
            </select>
          </div>
          <div class="form-group">
            <label>Mobile Number (10 Digit) *</label>
            <input type="tel" id="rMobile" pattern="[0-9]{10}" required placeholder="e.g. 9274915830" />
          </div>
          <div class="form-group">
            <label>City / Area *</label>
            <input type="text" id="rCity" required placeholder="e.g. New Ranip, Ahmedabad" />
          </div>
          <div class="form-group">
            <label>Date of Birth *</label>
            <input type="date" id="rDob" required />
          </div>
          <div class="form-group">
            <label>Passport Size Photo *</label>
            <input type="file" id="rPhoto" accept="image/*" required />
          </div>
          <div class="form-group">
            <label>Payment Screenshot (UPI: 9274915830) *</label>
            <input type="file" id="rPay" accept="image/*" required />
          </div>
        </div>
        <button type="submit" class="btn">Submit Application</button>
      </form>
    </div>
  </div>

  <!-- 3. REPORTER OTP VERIFICATION & PDF DOWNLOAD -->
  <div id="verify" class="section">
    <div class="card">
      <h2>📥 Reporter ID Card & Authority Letter Download</h2>
      <p style="font-size:13px; color:#374151; margin-bottom:14px;">Apna registered mobile number dalein. 6-digit OTP Text Message (SMS) aapke mobile inbox mein bheja jayega.</p>
      <div class="form-grid" style="max-width:520px;">
        <div class="form-group">
          <label>Registered Mobile Number</label>
          <input type="tel" id="vMobile" maxlength="10" placeholder="Enter 10-digit mobile number" />
        </div>
        <div class="form-group" style="justify-content:flex-end;">
          <button type="button" id="sendOtpBtn" class="btn btn-blue" onclick="sendTextOTP()">📩 Send Text SMS OTP</button>
        </div>
      </div>

      <div id="otpStatusBox" class="status-msg"></div>

      <div id="otpBox" style="display:none; max-width:520px; margin-top:12px; padding:14px; background:#f3f4f6; border-radius:8px; border:1px solid #d1d5db;">
        <div class="form-group">
          <label>Enter 6-Digit Text SMS OTP</label>
          <input type="text" id="vOtpInput" maxlength="6" placeholder="Mobile SMS inbox mein aaya OTP dalein" />
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-green" onclick="verifyOTP()">✅ Verify OTP & Open ID Card</button>
          <button type="button" class="btn btn-dark" style="font-size:12px;" onclick="sendTextOTP()">🔄 Resend SMS</button>
        </div>
      </div>

      <div id="docsOutput" style="display:none; margin-top:25px;">
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:15px; justify-content:center;">
          <button class="btn" onclick="downloadPDF('idCardBothPrint', 'Digital_Media_ID_Card.pdf')">⬇️ Download ID Card (Front & Back PDF)</button>
          <button class="btn btn-dark" onclick="downloadPDF('letterPrint', 'Authority_Letter.pdf')">⬇️ Download Authority Letter PDF</button>
        </div>

        <!-- EXACT FRONT & BACK ID CARD WRAPPER -->
        <div id="idCardBothPrint" class="cards-pair">

          <!-- FRONT CARD -->
          <div class="dm-card">
            <div>
              <div class="dm-front-top">
                <div class="t1">DIGITAL</div>
                <div class="t2">MEDIA</div>
              </div>

              <div class="dm-mid-row">
                <div class="mic-badge">
                  <span style="font-size:20px; line-height:1;">🎙️</span>
                  <span class="live-pill">LIVE+</span>
                  <span class="city-txt">Ahmedabad</span>
                  <span class="news-box">NEWS</span>
                </div>

                <img id="docPhoto" class="dm-photo-circle" src="" alt="Photo" />
                <img id="docQr" class="dm-qr" src="" alt="QR" />
              </div>

              <div class="dm-person">
                <h3 id="docName">KARTIK PATEL</h3>
                <span id="docRole">DIRECTOR</span>
              </div>

              <div class="dm-fields">
                <table>
                  <tr><td class="lbl">Reg. No</td><td class="col">:</td><td>01-0307291</td></tr>
                  <tr><td class="lbl">D.O.B</td><td class="col">:</td><td id="docDob">-</td></tr>
                  <tr><td class="lbl">Mobile</td><td class="col">:</td><td id="docMobile">-</td></tr>
                  <tr><td class="lbl">Email ID</td><td class="col">:</td><td style="font-size:11.5px;">Liveahmedabadnews@gmail.com</td></tr>
                  <tr><td class="lbl">Helpline No</td><td class="col">:</td><td>9274915830</td></tr>
                </table>
              </div>
            </div>

            <div class="dm-bottom-bar">LIVE AHMEDABAD NEWS</div>
          </div>

          <!-- BACK CARD -->
          <div class="dm-card">
            <div class="dm-back-top">
              <div class="t1">DIGITAL</div>
              <div class="t2">MEDIA</div>
            </div>

            <div class="dm-back-body">
              <div>
                <p style="font-size:13.5px; font-weight:900;">અગત્યની સૂચના</p>
                <p>પરિચયપત્રનો ઉપયોગ ફક્ત સમાચાર અને લેખોના સંકલન માટે થાય છે</p>
                <p>ઓળખ કાર્ડ ખોવાઈ જવાના કિસ્સામાં, કૃપા કરીને સ્થાનિક પોલીસ સ્ટેશન અને સંબંધિત કચેરીને જાણ કરો</p>
                <p>કાર્ડનો દુરુપયોગ કાનૂની કાર્યવાહી તરફ દોરી જશે જેના માટે<br>
                  <span style="font-size:14px; font-weight:900;">Live Ahmedabad news</span><br>
                  કોઈ જવાબદારી રહેશે નહીં.
                </p>
              </div>

              <div class="dm-back-contact">
                <div>Gmail ID: Liveahmedabadnews@gmail.com</div>
                <div>Helpline No: 9274915830</div>
              </div>

              <div class="dm-back-seals">
                <div class="mic-badge" style="width:92px; height:92px; border-radius:18px;">
                  <span style="font-size:28px; line-height:1;">🎙️</span>
                  <span class="live-pill" style="font-size:8px;">LIVE+</span>
                  <span class="city-txt" style="font-size:11px;">Ahmedabad</span>
                  <span class="news-box" style="font-size:11px; padding:2px 8px;">NEWS</span>
                </div>

                <!-- Exact Blue Double-Circle Stamp with Signature -->
                <svg width="102" height="102" viewBox="0 0 140 140">
                  <defs>
                    <path id="stampTopArc" d="M 20,70 A 50,50 0 1,1 120,70" />
                  </defs>
                  <circle cx="70" cy="70" r="64" fill="none" stroke="#1e3a8a" stroke-width="2.5"/>
                  <circle cx="70" cy="70" r="60" fill="none" stroke="#1e3a8a" stroke-width="1"/>
                  <circle cx="70" cy="70" r="41" fill="none" stroke="#1e3a8a" stroke-width="1.8"/>
                  <text fill="#1e3a8a" font-size="11.2" font-weight="800" font-family="Arial, sans-serif" letter-spacing="0.8">
                    <textPath href="#stampTopArc" startOffset="50%" text-anchor="middle">LIVE AHMEDABAD NEWS</textPath>
                  </text>
                  <text x="19" y="82" fill="#1e3a8a" font-size="11" font-weight="900">★</text>
                  <text x="111" y="82" fill="#1e3a8a" font-size="11" font-weight="900">★</text>
                  <text x="70" y="126" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">✸</text>
                  <text x="70" y="73" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800" font-family="Arial, sans-serif">AHMEDABAD</text>
                  <path d="M 67 42 L 64 96 M 64 72 C 74 63, 79 74, 65 79 C 75 82, 82 88, 72 95" fill="none" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
              </div>
            </div>

            <div class="dm-bottom-bar">LIVE AHMEDABAD NEWS</div>
          </div>

        </div>

        <!-- AUTHORITY LETTER WITH SAME STAMP -->
        <div id="letterPrint" class="auth-letter">
          <div class="letter-head">
            <div style="display:flex; align-items:center; gap:12px;">
              <div class="mic-badge" style="width:62px; height:62px;">
                <span style="font-size:18px; line-height:1;">🎙️</span>
                <span class="live-pill">LIVE+</span>
                <span class="city-txt" style="font-size:8.5px;">Ahmedabad</span>
                <span class="news-box" style="font-size:8.5px;">NEWS</span>
              </div>
              <div>
                <h2>LIVE AHMEDABAD NEWS</h2>
                <p>DIGITAL MEDIA • Reg. No: 01-0307291</p>
                <p>Email: Liveahmedabadnews@gmail.com • Helpline No: 9274915830</p>
              </div>
            </div>
            <div style="text-align:right; font-size:12px;">
              <strong>Ref No:</strong> <span id="letRef">-</span><br>
              <strong>Date:</strong> <span id="letDate">-</span>
            </div>
          </div>

          <div class="letter-body">
            <h3 style="text-align:center; text-decoration:underline; margin-bottom:15px;">PRESS AUTHORITY LETTER</h3>
            <p><strong>To Whomsoever It May Concern,</strong></p>
            <p style="margin-top:10px;">
              This is to certify that <strong><span id="letName">-</span></strong>, residing at <strong><span id="letCity">-</span></strong> (Mobile: <strong><span id="letMobile">-</span></strong>), is officially appointed and authorized as <strong><span id="letRole">-</span></strong> (Press ID: <strong><span id="letId">-</span></strong>, Reg. No: <strong>01-0307291</strong>) for <strong>Live Ahmedabad News</strong>.
            </p>
            <p style="margin-top:10px;">
              The bearer is authorized to collect news, conduct interviews, cover public events, and capture press photographs/videos across Gujarat on behalf of our organization. Administrative and Police authorities are requested to extend necessary cooperation during official news coverage.
            </p>
            <p style="margin-top:10px;">
              This authorization remains valid up to <strong>31st December 2027</strong> unless revoked earlier by the management.
            </p>
          </div>

          <div class="letter-sign-row">
            <div>
              <img id="letPhoto" src="" style="width:78px; height:88px; object-fit:cover; border:2px solid #e60000;" alt="Photo" />
            </div>

            <div>
              <svg width="110" height="110" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r="64" fill="none" stroke="#1e3a8a" stroke-width="2.5"/>
                <circle cx="70" cy="70" r="60" fill="none" stroke="#1e3a8a" stroke-width="1"/>
                <circle cx="70" cy="70" r="41" fill="none" stroke="#1e3a8a" stroke-width="1.8"/>
                <text fill="#1e3a8a" font-size="11.2" font-weight="800" font-family="Arial, sans-serif" letter-spacing="0.8">
                  <textPath href="#stampTopArc" startOffset="50%" text-anchor="middle">LIVE AHMEDABAD NEWS</textPath>
                </text>
                <text x="19" y="82" fill="#1e3a8a" font-size="11" font-weight="900">★</text>
                <text x="111" y="82" fill="#1e3a8a" font-size="11" font-weight="900">★</text>
                <text x="70" y="126" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">✸</text>
                <text x="70" y="73" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800" font-family="Arial, sans-serif">AHMEDABAD</text>
                <path d="M 67 42 L 64 96 M 64 72 C 74 63, 79 74, 65 79 C 75 82, 82 88, 72 95" fill="none" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </div>

            <div style="text-align:right; font-size:12px;">
              <strong style="color:#111;">Kartik Patel</strong><br>
              <span>Director & Founder</span><br>
              <span>Live Ahmedabad News</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>

  <!-- 4. PRESS TEAM DIRECTORY -->
  <div id="team" class="section">
    <div class="card">
      <h2>👥 Approved Editorial & Press Team</h2>
      <div id="teamContainer" class="team-grid"></div>
    </div>
  </div>

  <!-- 5. ADMIN PANEL -->
  <div id="admin" class="section">
    <div id="adminLoginBox" class="card" style="max-width:420px; margin:auto;">
      <h2>🔐 Admin Login</h2>
      <div class="form-group">
        <label>Admin Password</label>
        <input type="password" id="adminPassInput" placeholder="Enter admin password" />
      </div>
      <button class="btn" onclick="loginAdmin()">Login</button>
      <p style="font-size:11px; color:#6b7280; margin-top:8px;">Default Password: <code>admin9274</code></p>
    </div>

    <div id="adminDashboard" style="display:none;">

      <!-- NEWS + PHOTO/VIDEO UPLOAD -->
      <div class="card">
        <h2>📢 Publish News (Photo & Video Upload)</h2>
        <form onsubmit="publishNews(event)">
          <div class="form-grid">
            <div class="form-group">
              <label>News Headline *</label>
              <input type="text" id="nTitle" required placeholder="Enter news title" />
            </div>
            <div class="form-group">
              <label>Category *</label>
              <select id="nCat">
                <option value="Ahmedabad">Ahmedabad</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Crime">Crime</option>
                <option value="Breaking">Breaking</option>
              </select>
            </div>
            <div class="form-group">
              <label>Upload Photo (JPG / PNG)</label>
              <input type="file" id="nPhotoFile" accept="image/*" />
            </div>
            <div class="form-group">
              <label>Upload Video (MP4 / WebM)</label>
              <input type="file" id="nVideoFile" accept="video/*" />
            </div>
          </div>
          <div class="form-group">
            <label>News Details *</label>
            <textarea id="nDesc" rows="3" required placeholder="Write full news report..."></textarea>
          </div>
          <button type="submit" class="btn btn-green">🚀 Publish News</button>
        </form>
      </div>

      <!-- REPORTER APPROVAL TABLE -->
      <div class="card">
        <h2>🪪 Reporter Applications & Approval</h2>
        <div style="overflow-x:auto;">
          <table class="admin-tbl">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name & Role</th>
                <th>Mobile</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="adminRepList"></tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

</div>

<footer>
  © 2026 Live Ahmedabad News • Reg. No: 01-0307291 • Helpline: 9274915830 • Email: Liveahmedabadnews@gmail.com
</footer>

<script>
  const ADMIN_PASS = "admin9274";
  let currentOtp = null;
  let verifiedReporter = null;

  const defaultReporters = [
    {
      id: "LAN-101",
      name: "Kartik Patel",
      role: "Director",
      mobile: "9274915830",
      city: "New Ranip, Ahmedabad",
      dob: "01-06-2000",
      photo: "https://via.placeholder.com/150/e5e7eb/111827?text=PHOTO",
      pay: "",
      status: "Approved"
    },
    {
      id: "LAN-102",
      name: "Chauhan Mani Kumar A.",
      role: "Chief Editor",
      mobile: "9876543210",
      city: "Ahmedabad",
      dob: "15-04-1992",
      photo: "https://via.placeholder.com/150/e5e7eb/111827?text=PHOTO",
      pay: "",
      status: "Approved"
    }
  ];

  const defaultNews = [
    {
      title: "Live Ahmedabad News Digital Media Portal Live",
      cat: "Breaking",
      desc: "Live Ahmedabad News (Reg. No: 01-0307291) ka digital media portal aur press verification system shuru ho gaya hai. Helpline: 9274915830.",
      photo: "https://via.placeholder.com/600x350/e60000/ffffff?text=LIVE+AHMEDABAD+NEWS",
      video: "",
      date: new Date().toLocaleDateString("en-IN")
    }
  ];

  function getReporters() {
    let data = JSON.parse(localStorage.getItem("lan_reporters_v2"));
    if (!data) {
      localStorage.setItem("lan_reporters_v2", JSON.stringify(defaultReporters));
      return defaultReporters;
    }
    return data;
  }

  function getNews() {
    let data = JSON.parse(localStorage.getItem("lan_news_v2"));
    if (!data) {
      localStorage.setItem("lan_news_v2", JSON.stringify(defaultNews));
      return defaultNews;
    }
    return data;
  }

  function showTab(tabId, btn) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
    document.getElementById(tabId).classList.add("active");
    if (btn) btn.classList.add("active");
    renderAll();
  }

  function toBase64(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve("");
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = err => reject(err);
    });
  }

  async function publishNews(e) {
    e.preventDefault();
    const title = document.getElementById("nTitle").value;
    const cat = document.getElementById("nCat").value;
    const desc = document.getElementById("nDesc").value;
    const photoData = await toBase64(document.getElementById("nPhotoFile").files[0]);
    const videoData = await toBase64(document.getElementById("nVideoFile").files[0]);

    const news = getNews();
    news.unshift({
      title,
      cat,
      desc,
      photo: photoData,
      video: videoData,
      date: new Date().toLocaleString("en-IN")
    });
    localStorage.setItem("lan_news_v2", JSON.stringify(news));
    e.target.reset();
    alert("News successfully published!");
    renderAll();
  }

  async function submitReporter(e) {
    e.preventDefault();
    const photoData = await toBase64(document.getElementById("rPhoto").files[0]);
    const payData = await toBase64(document.getElementById("rPay").files[0]);

    const list = getReporters();
    const newRep = {
      id: "LAN-" + Math.floor(100 + Math.random() * 900),
      name: document.getElementById("rName").value,
      role: document.getElementById("rRole").value,
      mobile: document.getElementById("rMobile").value.trim(),
      city: document.getElementById("rCity").value,
      dob: document.getElementById("rDob").value,
      photo: photoData,
      pay: payData,
      status: "Pending"
    };
    list.push(newRep);
    localStorage.setItem("lan_reporters_v2", JSON.stringify(list));
    e.target.reset();
    alert("Application submitted! Admin approval ke baad aap mobile Text SMS OTP se ID card download kar sakte hain.");
    renderAll();
  }

  async function sendTextOTP() {
    const mob = document.getElementById("vMobile").value.trim();
    const statusBox = document.getElementById("otpStatusBox");
    const btn = document.getElementById("sendOtpBtn");

    if (!/^[0-9]{10}$/.test(mob)) {
      alert("Kripya sahi 10-digit mobile number dalein!");
      return;
    }

    const rep = getReporters().find(r => r.mobile === mob);
    if (!rep) {
      alert("Is mobile number se koi reporter registered nahi hai!");
      return;
    }
    if (rep.status !== "Approved") {
      alert("Aapka application abhi Pending hai. Pehle Admin se approve karwayein (Helpline: 9274915830).");
      return;
    }

    verifiedReporter = rep;
    currentOtp = Math.floor(100000 + Math.random() * 900000).toString();

    btn.disabled = true;
    btn.innerText = "Sending SMS...";
    statusBox.style.display = "block";

    try {
      const response = await fetch("/.netlify/functions/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: mob, otp: currentOtp })
      });
      const data = await response.json();

      if (data.return === true) {
        statusBox.className = "status-msg status-ok";
        statusBox.innerText = `✅ Text SMS OTP aapke mobile number +91-${mob} par bhej diya gaya hai! Apna Messages inbox check karein.`;
        document.getElementById("otpBox").style.display = "block";
      } else {
        statusBox.className = "status-msg status-err";
        statusBox.innerText = `❌ Fast2SMS Error: ${data.message || "Fast2SMS balance ya API key check karein."}`;
      }
    } catch (err) {
      statusBox.className = "status-msg status-err";
      statusBox.innerText = "❌ Server Error: Make sure GitHub se Netlify deploy kiya gaya hai.";
    }

    btn.disabled = false;
    btn.innerText = "📩 Send Text SMS OTP";
  }

  function verifyOTP() {
    const entered = document.getElementById("vOtpInput").value.trim();
    if (entered !== currentOtp) {
      alert("Galat OTP! Kripya mobile Text SMS mein aaya sahi 6-digit OTP dalein.");
      return;
    }
    const r = verifiedReporter;
    document.getElementById("docPhoto").src = r.photo;
    document.getElementById("docName").innerText = r.name;
    document.getElementById("docRole").innerText = r.role;
    document.getElementById("docDob").innerText = r.dob;
    document.getElementById("docMobile").innerText = r.mobile;

    const qrData = encodeURIComponent(`LIVE AHMEDABAD NEWS | Reg: 01-0307291 | ID: ${r.id} | Name: ${r.name} | Role: ${r.role} | Mob: ${r.mobile}`);
    document.getElementById("docQr").src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}`;

    document.getElementById("letRef").innerText = r.id + "/2026";
    document.getElementById("letDate").innerText = new Date().toLocaleDateString("en-IN");
    document.getElementById("letName").innerText = r.name;
    document.getElementById("letCity").innerText = r.city;
    document.getElementById("letMobile").innerText = r.mobile;
    document.getElementById("letRole").innerText = r.role;
    document.getElementById("letId").innerText = r.id;
    document.getElementById("letPhoto").src = r.photo;

    document.getElementById("docsOutput").style.display = "block";
  }

  function downloadPDF(elementId, filename) {
    const el = document.getElementById(elementId);
    html2pdf().set({
      margin: 5,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
    }).from(el).save();
  }

  function loginAdmin() {
    const pass = document.getElementById("adminPassInput").value;
    if (pass === ADMIN_PASS) {
      document.getElementById("adminLoginBox").style.display = "none";
      document.getElementById("adminDashboard").style.display = "block";
      renderAll();
    } else {
      alert("Wrong Admin Password!");
    }
  }

  function toggleStatus(idx, status) {
    const list = getReporters();
    list[idx].status = status;
    localStorage.setItem("lan_reporters_v2", JSON.stringify(list));
    renderAll();
  }

  function deleteRep(idx) {
    const list = getReporters();
    list.splice(idx, 1);
    localStorage.setItem("lan_reporters_v2", JSON.stringify(list));
    renderAll();
  }

  function renderAll() {
    const newsBox = document.getElementById("newsContainer");
    newsBox.innerHTML = getNews().map(n => `
      <div class="news-card">
        <div class="news-media">
          ${n.video ? `<video controls src="${n.video}"></video>` : (n.photo ? `<img src="${n.photo}" alt="News"/>` : "")}
        </div>
        <div class="news-body">
          <span class="news-tag">${n.cat}</span>
          <h3>${n.title}</h3>
          <p>${n.desc}</p>
          <div class="news-meta">📅 ${n.date} • Live Ahmedabad News</div>
        </div>
      </div>
    `).join("");

    const teamBox = document.getElementById("teamContainer");
    teamBox.innerHTML = getReporters().filter(r => r.status === "Approved").map(r => `
      <div class="member-card">
        <img src="${r.photo}" alt="${r.name}" />
        <h4>${r.name}</h4>
        <p style="color:#e60000; font-weight:700; font-size:13px;">${r.role}</p>
        <p style="font-size:12px; color:#4b5563;">ID: ${r.id} • ${r.city}</p>
      </div>
    `).join("");

    const adminBody = document.getElementById("adminRepList");
    if (adminBody) {
      adminBody.innerHTML = getReporters().map((r, i) => `
        <tr>
          <td><img src="${r.photo}" style="width:45px; height:45px; object-fit:cover; border-radius:4px;" /></td>
          <td><strong>${r.name}</strong><br><small>${r.role} (${r.id})</small></td>
          <td>${r.mobile}<br><small>${r.city}</small></td>
          <td>${r.pay ? `<a href="${r.pay}" target="_blank">View Slip</a>` : "Pre-approved"}</td>
          <td><strong>${r.status}</strong></td>
          <td>
            <button class="btn btn-green" style="padding:5px 8px; font-size:12px;" onclick="toggleStatus(${i}, 'Approved')">Approve</button>
            <button class="btn" style="padding:5px 8px; font-size:12px;" onclick="deleteRep(${i})">Delete</button>
          </td>
        </tr>
      `).join("");
    }
  }

  renderAll();
</script>
</body>
</html>
