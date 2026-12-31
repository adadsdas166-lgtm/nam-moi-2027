(() => {
  const N = NOI_DUNG;
  const $ = (id) => document.getElementById(id);
  const tao = (the, lop, chu) => {
    const e = document.createElement(the);
    if (lop) e.className = lop;
    if (chu != null) e.textContent = chu;
    return e;
  };
  const hoa = () => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const u = document.createElementNS("http://www.w3.org/2000/svg", "use");
    u.setAttribute("href", "#hoa");
    s.append(u);
    s.setAttribute("aria-hidden", "true");
    return s;
  };
  const itChuyenDong = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ten = N.tenBanAy.trim();

  /* ---------- Nhạc ---------- */
  const nhac = (() => {
    // Auld Lang Syne (dân ca Scotland): [nốt MIDI, số phách]
    const bai = [
      [60, 1], [65, 1.5], [65, .5], [65, 1], [69, 1], [67, 1.5], [65, .5], [67, 1], [69, 1],
      [65, 1.5], [65, .5], [69, 1], [72, 1], [74, 3], [74, 1],
      [72, 1.5], [69, .5], [69, 1], [65, 1], [67, 1.5], [65, .5], [67, 1], [69, 1],
      [65, 1.5], [62, .5], [62, 1], [60, 1], [65, 3], [74, 1],
      [72, 1.5], [69, .5], [69, 1], [65, 1], [67, 1.5], [65, .5], [67, 1], [74, 1],
      [72, 1.5], [69, .5], [69, 1], [72, 1], [74, 3], [74, 1],
      [72, 1.5], [69, .5], [69, 1], [65, 1], [67, 1.5], [65, .5], [67, 1], [69, 1],
      [65, 1.5], [62, .5], [62, 1], [60, 1], [65, 3],
    ];
    // Hợp âm rải, mỗi ô 4 phách, vào sau nốt lấy đà
    const nen = [
      [53, 57, 60], [48, 52, 55], [53, 57, 60], [46, 50, 53], [53, 57, 60], [48, 52, 55], [46, 50, 53], [53, 57, 60],
      [53, 57, 60], [48, 52, 55], [53, 57, 60], [46, 50, 53], [53, 57, 60], [48, 52, 55], [46, 50, 53], [53, 57, 60],
    ];
    const PHACH = .72;
    let ctx, tong, tiepTheo = 0, file, bat = false;

    const not = (midi, luc, to, dai) => {
      const f = 440 * 2 ** ((midi - 69) / 12);
      [[1, 1], [3.01, .16], [5.4, .05]].forEach(([boi, muc]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = f * boi;
        g.gain.setValueAtTime(0, luc);
        g.gain.linearRampToValueAtTime(to * muc, luc + .008);
        g.gain.exponentialRampToValueAtTime(.0001, luc + dai / Math.sqrt(boi));
        o.connect(g).connect(tong);
        o.start(luc);
        o.stop(luc + dai + .05);
      });
    };
    const xepLich = () => {
      if (!ctx || ctx.state !== "running" || ctx.currentTime < tiepTheo - 1) return;
      const dau = Math.max(tiepTheo, ctx.currentTime + .15);
      let t = dau;
      bai.forEach(([m, d]) => { not(m + 12, t, .2, 2.4); t += d * PHACH; });
      nen.forEach((hop, i) => [0, 1, 2, 1].forEach((k, j) => not(hop[k], dau + (1 + i * 4 + j) * PHACH, .075, 1.8)));
      tiepTheo = t + 2.5;
    };
    const capNhat = () => {
      $("nut-nhac").setAttribute("aria-pressed", String(bat));
      $("nut-nhac").lastElementChild.textContent = bat ? "Tắt nhạc" : "Bật nhạc";
    };
    const chay = async () => {
      try {
        if (N.nhac) {
          file ||= Object.assign(new Audio(N.nhac), { loop: true, volume: .6 });
          await file.play();
        } else {
          if (!ctx) {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
            tong = ctx.createGain();
            tong.gain.value = .55;
            tong.connect(ctx.destination);
            setInterval(xepLich, 400);
          }
          await ctx.resume();
          xepLich();
        }
        bat = true;
      } catch { bat = false; }
      capNhat();
    };
    const dung = () => { file?.pause(); ctx?.suspend(); };
    $("nut-nhac").onclick = () => { if (bat) { bat = false; dung(); capNhat(); } else chay(); };
    document.addEventListener("visibilitychange", () => { if (document.hidden) dung(); else if (bat) chay(); });
    return { chay };
  })();

  /* ---------- Pháo hoa ---------- */
  const phao = (() => {
    const cv = $("phao-hoa"), c = cv.getContext("2d");
    const mau = ["#f7d488", "#fff1cf", "#9fe0d8", "#c9b2ee", "#ff9f8a"];
    let hat = [], w = 0, h = 0, chay = false, thay = true, tuDong = false, lanCuoi = 0;
    const co = () => {
      const r = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * r; cv.height = h * r;
      c.setTransform(r, 0, 0, r, 0, 0);
    };
    const no = (x, y) => {
      if (hat.length > 900) return;
      const m = mau[Math.floor(Math.random() * mau.length)], n = itChuyenDong ? 30 : 74;
      const luc = Math.min(w, h) / 120 + 1.4;
      for (let i = 0; i < n; i++) {
        const g = (i / n) * Math.PI * 2, v = luc * (.35 + Math.random() * .75);
        hat.push({ x, y, vx: Math.cos(g) * v, vy: Math.sin(g) * v, s: 1, g: .008 + Math.random() * .009, m: Math.random() < .2 ? "#fff" : m });
      }
      if (!chay) { chay = true; requestAnimationFrame(khung); }
    };
    const ngauNhien = () => no(w * (.12 + Math.random() * .76), h * (.08 + Math.random() * .3));
    let truoc = 0;
    const khung = (t) => {
      const k = Math.min((t - (truoc || t)) / 16.7 || 1, 3);
      truoc = t;
      c.globalCompositeOperation = "destination-out";
      c.fillStyle = `rgba(0,0,0,${Math.min(.16 * k, .6)})`;
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = "lighter";
      hat = hat.filter((p) => p.s > 0);
      for (const p of hat) {
        const ox = p.x, oy = p.y;
        p.x += p.vx * k; p.y += p.vy * k;
        p.vx *= .975 ** k; p.vy = p.vy * .975 ** k + .035 * k;
        p.s -= p.g * k;
        c.globalAlpha = Math.max(p.s, 0);
        c.strokeStyle = p.m;
        c.lineWidth = 2.1;
        c.beginPath(); c.moveTo(ox, oy); c.lineTo(p.x, p.y); c.stroke();
      }
      c.globalAlpha = 1;
      if (tuDong && thay && !itChuyenDong && t - lanCuoi > 1300) { lanCuoi = t; ngauNhien(); }
      if (thay && (hat.length || tuDong)) requestAnimationFrame(khung);
      else { chay = false; truoc = 0; hat = []; c.clearRect(0, 0, w, h); }
    };
    const loat = (n = 5) => { for (let i = 0; i < n; i++) setTimeout(ngauNhien, i * 240); };
    addEventListener("resize", co);
    co();
    new IntersectionObserver(([e]) => {
      thay = e.isIntersecting;
      if (thay && tuDong) ngauNhien();
    }).observe(cv);
    $("giao-thua").addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const r = cv.getBoundingClientRect();
      no(e.clientX - r.left, e.clientY - r.top);
    });
    return { loat, co, tuDong: () => { tuDong = true; loat(7); } };
  })();

  /* ---------- Bắn pháo hoa rồi xé ảnh sang phần kế ---------- */
  (() => {
    let ban = false;
    const xe = () => {
      const goc = $("giao-thua"), cu = $("phao-hoa");
      // Đường xé răng cưa, đi lệch sang phải để không cắt qua gương mặt
      const w = innerWidth, h = innerHeight, buoc = Math.ceil(h / 13), lech = () => (Math.random() - .5) * 20;
      const vet = Array.from({ length: buoc + 1 }, (_, i) => [w * (.83 - .07 * i / buoc) + lech(), h * i / buoc]);
      const cat = (trai, le) => {
        const mep = vet.map(([x, y]) => `${(x + le + (le ? lech() * .3 : 0)).toFixed(1)}px ${y.toFixed(1)}px`);
        return `polygon(${trai ? "0 0" : "100% 0"}, ${mep.join(", ")}, ${trai ? "0 100%" : "100% 100%"})`;
      };
      const lop = tao("div", "xe");
      lop.setAttribute("aria-hidden", "true");
      lop.inert = true;
      [true, false].forEach((trai) => {
        const nua = tao("div", `xe__nua xe__nua--${trai ? "trai" : "phai"}`), giay = tao("div", "xe__giay"), anh = goc.cloneNode(true);
        const cv = anh.querySelector("canvas");
        cv.width = cu.width;
        cv.height = cu.height;
        cv.getContext("2d").drawImage(cu, 0, 0);
        cv.className = "xe__phao";
        anh.removeAttribute("id");
        anh.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
        giay.style.clipPath = cat(trai, trai ? 9 : -9);
        anh.style.clipPath = cat(trai, 0);
        nua.append(giay, anh);
        lop.append(nua);
      });
      document.body.append(lop);
      document.querySelectorAll("#mo-dau .hien").forEach((e) => e.classList.remove("cho"));
      $("mo-dau").scrollIntoView({ behavior: "instant" });
      setTimeout(() => { lop.remove(); ban = false; }, 2000);
    };
    $("ban-phao").onclick = () => {
      if (ban) return;
      ban = true;
      $("giao-thua").scrollIntoView();
      phao.loat(6);
      setTimeout(() => {
        if (itChuyenDong) { $("mo-dau").scrollIntoView({ behavior: "instant" }); ban = false; } else xe();
      }, 1900);
    };
  })();

  /* ---------- Đếm ngược ---------- */
  // Xem thử: thêm ?thu=10 vào cuối địa chỉ để giao thừa tới sau 10 giây, ?thu=0 để xem lúc đã sang năm.
  const thu = new URLSearchParams(location.search).get("thu");
  const moc = thu !== null && thu !== "" && !isNaN(thu) ? Date.now() + thu * 1000 : new Date(2027, 0, 1).getTime();
  let daMoThu = false, sangNam = false;

  const hienNamMoi = () => {
    $("gt-tieu-de").textContent = N.giaoThua.sau;
    $("gt-mo-ta").textContent = N.giaoThua.sauMoTa || "";
    $("gt-mo-ta").hidden = !N.giaoThua.sauMoTa;
    $("dem").hidden = true;
  };
  const demNguoc = () => {
    const con = Math.ceil((moc - Date.now()) / 1000);
    if (con <= 0) {
      sangNam = true;
      hienNamMoi();
      if (daMoThu) {
        phao.tuDong();
        if ($("giao-thua").getBoundingClientRect().bottom < innerHeight * .4) {
          $("bao-giao-thua").hidden = false;
          setTimeout(() => { $("bao-giao-thua").hidden = true; }, 15000);
        }
      }
      return;
    }
    const hai = (n) => String(n).padStart(2, "0");
    $("d-gio").textContent = hai(Math.floor(con / 3600));
    $("d-phut").textContent = hai(Math.floor(con / 60) % 60);
    $("d-giay").textContent = hai(con % 60);
    setTimeout(demNguoc, 250);
  };
  $("gt-tieu-de").textContent = N.giaoThua.truoc;
  $("gt-mo-ta").textContent = N.giaoThua.truocMoTa || "";
  $("gt-mo-ta").hidden = !N.giaoThua.truocMoTa;
  demNguoc();
  $("bao-giao-thua").onclick = () => {
    $("bao-giao-thua").hidden = true;
    $("giao-thua").scrollIntoView();
    phao.loat(7);
  };

  /* ---------- Màn 1: mở thư ---------- */
  $("thu-tieu-de").textContent = N.phongThu.tieuDe;
  $("thu-mo-ta").textContent = N.phongThu.moTa;
  $("bi-ten").textContent = ten ? `Gửi ${ten}` : "Gửi cậu";
  $("mo-thu").onclick = () => {
    if (daMoThu) return;
    daMoThu = true;
    nhac.chay();
    $("nut-nhac").hidden = false;
    $("man-thu").classList.add("da-mo");
    setTimeout(() => {
      $("man-thu").remove();
      document.body.classList.remove("dang-khoa");
      $("trang").inert = false;
      phao.co();
      sangNam ? phao.tuDong() : phao.loat(2);
    }, itChuyenDong ? 300 : 1800);
  };

  N.moDau.forEach((d) => $("mo-dau-chu").append(tao("p", "", d)));

  /* ---------- Màn 3: chồng ảnh ---------- */
  (() => {
    const chong = $("chong-anh"), n = N.album.length, daXem = new Set();
    const cac = N.album.map((a, i) => {
      const the = tao("div", "the");
      the.setAttribute("role", "button");
      const lat = tao("div", "the__lat"), truoc = tao("div", "the__mat"), sau = tao("div", "the__mat the__sau");
      const img = new Image();
      Object.assign(img, { src: `anh/${a.anh}.webp`, alt: "", draggable: false });
      truoc.append(img);
      sau.append(hoa(), tao("p", "", a.sau));
      lat.append(truoc, sau);
      the.append(lat);
      the._a = a;
      the._i = i;
      the.style.setProperty("--nhip", `${5.2 + (i % 4) * .7}s`);
      the.style.setProperty("--tre", `${-i * 1.3}s`);
      chong.append(the);
      return the;
    });
    let thuTu = [...cac], ban = false;
    // Chỗ lơ lửng của từng ảnh, từ gần tới xa: lệch ngang %, lệch dọc %, nghiêng, cỡ
    const cho = [[0, 0, 0, 1], [15, -5, 8, .9], [-16, 3, -9, .86], [6, 9, 4, .8]];
    $("goi-y").textContent = N.albumGoiY;

    const nhan = (the) => the.setAttribute("aria-label", the.classList.contains("lat") ? `Mặt sau: ${the._a.sau}` : `${the._a.moTaAnh}. Nhấn để lật`);
    const xep = () => {
      thuTu.forEach((the, p) => {
        const [x, y, goc, co] = cho[Math.min(p, cho.length - 1)];
        the.style.transform = `translate(${x}%, ${y}%) rotate(${goc}deg) scale(${co})`;
        the.style.zIndex = n - p;
        the.style.opacity = p > 3 ? 0 : 1;
        the.tabIndex = p ? -1 : 0;
        the.setAttribute("aria-hidden", p ? "true" : "false");
        nhan(the);
      });
      daXem.add(thuTu[0]._i);
      $("album").style.setProperty("--len", (daXem.size - 1) / Math.max(n - 1, 1));
      $("dem-anh").textContent = daXem.size === n ? N.albumXong : `Ảnh ${thuTu[0]._i + 1} trên ${n}`;
      $("lat-anh").textContent = thuTu[0].classList.contains("lat") ? "Lật lại" : "Lật ảnh";
    };
    const lat = () => { if (!ban) { thuTu[0].classList.toggle("lat"); xep(); } };
    const nem = (huong) => {
      if (ban) return;
      ban = true;
      const the = thuTu[0];
      the.style.transform = `translate(${huong * 125}%, 10px) rotate(${huong * 16}deg)`;
      the.style.opacity = 0;
      setTimeout(() => {
        the.classList.remove("lat");
        thuTu.push(thuTu.shift());
        ban = false;
        xep();
      }, itChuyenDong ? 20 : 260);
    };
    const lui = () => {
      if (ban) return;
      thuTu[0].classList.remove("lat");
      thuTu.unshift(thuTu.pop());
      xep();
    };

    let k = null;
    chong.addEventListener("pointerdown", (e) => {
      const the = e.target.closest(".the");
      if (ban || the !== thuTu[0] || e.button) return;
      k = { the, x: e.clientX, y: e.clientY, dx: 0, di: false, id: e.pointerId };
    });
    addEventListener("pointermove", (e) => {
      if (!k || e.pointerId !== k.id) return;
      k.dx = e.clientX - k.x;
      if (!k.di && Math.hypot(k.dx, e.clientY - k.y) > 8) { k.di = true; k.the.classList.add("dang-keo"); }
      if (k.di) k.the.style.transform = `translateX(${k.dx}px) rotate(${k.dx / 18}deg)`;
    });
    const tha = (huy) => (e) => {
      if (!k || e.pointerId !== k.id) return;
      const { the, dx, di } = k;
      k = null;
      the.classList.remove("dang-keo");
      if (huy) return xep();
      if (!di) return lat();
      Math.abs(dx) > 60 ? nem(Math.sign(dx)) : xep();
    };
    addEventListener("pointerup", tha(false));
    addEventListener("pointercancel", tha(true));
    chong.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lat(); }
      if (e.key === "ArrowRight") { nem(1); }
      if (e.key === "ArrowLeft") { lui(); }
    });
    $("anh-sau").onclick = () => nem(1);
    $("anh-truoc").onclick = lui;
    $("lat-anh").onclick = lat;
    xep();
  })();

  /* ---------- Màn 4: lì xì ---------- */
  (() => {
    [[4, 22, 30], [15, 2, 24], [32, -4, 26], [45, 26, 34], [61, 50, 22], [66, 6, 30], [76, -4, 24], [90, 24, 32]].forEach(([l, t, s]) => {
      const h = hoa();
      h.style.cssText = `left:${l}%;top:${t}px;width:${s}px;height:${s}px;margin-left:-${s / 2}px`;
      document.querySelector(".canh-mai__hoa").append(h);
    });
    const loc = [...N.lixi];
    for (let i = loc.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [loc[i], loc[j]] = [loc[j], loc[i]];
    }
    const day = [44, 66, 50, 58, 40, 62];
    loc.forEach((l, i) => {
      const b = tao("button", "bao");
      b.type = "button";
      b.setAttribute("aria-label", `Bao lì xì số ${i + 1}`);
      b.style.setProperty("--day", `${day[i % 6]}px`);
      b.style.setProperty("--tre", `${-i * .7}s`);
      const than = tao("span", "bao__than");
      than.append(hoa(), tao("span", "bao__ten", l.ten));
      b.append(than);
      b.onclick = () => {
        b.classList.add("da-hai");
        b.setAttribute("aria-label", `${l.ten}, đã hái`);
        const hop = tao("div", "vua-hien");
        hop.append(tao("h3", "", l.ten), tao("p", "", l.loi));
        $("loi-loc").replaceChildren(hop);
        $("loi-loc").scrollIntoView({ block: "nearest" });
      };
      $("bao-lixi").append(b);
    });
  })();

  /* ---------- Màn 5: góc bí mật ---------- */
  (() => {
    const khu = $("bi-mat"), nut = $("giu-mo"), vung = $("anh-bi-mat");
    if (!N.biMat.length) { khu.remove(); return; }
    const anh = N.biMat.map((b) => {
      const f = tao("figure"), k = tao("div", "khung-anh"), img = new Image();
      img.onload = () => f.classList.toggle("ngang", img.naturalWidth > img.naturalHeight);
      Object.assign(img, { alt: "Ảnh đang được giấu", className: "ro", src: `anh/${b.anh}.webp` });
      const mo = new Image();
      Object.assign(mo, { alt: "", className: "mo", src: img.src });
      k.append(mo, img);
      f.append(k);
      if (b.loi) f.append(tao("figcaption", "", b.loi));
      vung.append(f);
      return [img, b];
    });
    const GIU = 1500;
    let muc = 0, giu = false, truoc = 0, xong = false, dangChay = false;
    const dat = () => { vung.style.setProperty("--mo", muc * .3); nut.style.setProperty("--mo", muc); };
    const khung = (t) => {
      const d = truoc ? t - truoc : 0;
      truoc = t;
      muc = Math.max(0, Math.min(1, muc + (giu ? d / GIU : -d / 500)));
      dat();
      if (muc >= 1) {
        xong = true;
        khu.classList.add("da-mo-khoa");
        vung.style.setProperty("--mo", 1);
        anh.forEach(([img, b]) => { img.alt = b.moTaAnh; });
        nut.lastElementChild.textContent = "Mở rồi nè!";
        $("bi-mat-ket").textContent = N.biMatKet;
        return;
      }
      if (giu || muc > 0) requestAnimationFrame(khung);
      else { dangChay = false; truoc = 0; }
    };
    const batDau = () => {
      if (xong) return;
      giu = true;
      nut.lastElementChild.textContent = "Giữ thêm chút nữa";
      if (!dangChay) { dangChay = true; truoc = 0; requestAnimationFrame(khung); }
    };
    const nha = () => { giu = false; if (!xong) nut.lastElementChild.textContent = "Nhấn giữ để mở"; };
    nut.addEventListener("pointerdown", (e) => { nut.setPointerCapture(e.pointerId); batDau(); });
    ["pointerup", "pointercancel", "blur"].forEach((s) => nut.addEventListener(s, nha));
    nut.addEventListener("contextmenu", (e) => e.preventDefault());
    nut.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); batDau(); } });
    nut.addEventListener("keyup", nha);
  })();

  /* ---------- Màn 6: thư và đèn trời ---------- */
  $("to-thu-chu").append(tao("h2", "", ten ? `Gửi ${ten},` : "Gửi cậu,"), ...N.thu.map((d) => tao("p", "", d)), tao("p", "ky", N.tenCuaBan));
  $("den-tieu-de").textContent = N.denTroi.tieuDe;
  $("den-mo-ta").textContent = N.denTroi.moTa;
  [[8, 12, .8], [24, 30, .55], [78, 9, 1], [88, 28, .6], [62, 21, .5], [40, 7, .6], [14, 42, .45]].forEach(([l, t, s], i) => {
    const d = tao("div", "den den--nho");
    d.style.cssText = `--l:${l}%;--t:${t}%;--co:${s};--tre:${-i * 1.7}s`;
    $("bau-troi").append(d);
  });
  $("form-uoc").onsubmit = (e) => {
    e.preventDefault();
    const o = $("dieu-uoc"), uoc = o.value.trim();
    if (!uoc) { o.value = ""; o.reportValidity(); return; }
    const d = tao("div", "den den--uoc", uoc);
    d.onanimationend = () => d.remove();
    $("bau-troi").append(d);
    o.value = "";
    o.blur();
    $("den-xong").textContent = N.denTroi.xong;
  };

  // Giữ lại điều ước đang viết dở nếu trang tự tải lại bản mới
  const nong = window.claude?.hot;
  nong?.snapshot?.(() => ({ uoc: $("dieu-uoc").value }));
  nong?.ready?.((d) => { if (d?.uoc && !$("dieu-uoc").value) $("dieu-uoc").value = d.uoc; });

  /* ---------- Hiện dần khi cuộn ---------- */
  if (!itChuyenDong) {
    const xem = new IntersectionObserver((ds) => ds.forEach((d) => {
      if (d.isIntersecting) { d.target.classList.remove("cho"); xem.unobserve(d.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".hien").forEach((e) => { e.classList.add("cho"); xem.observe(e); });
  }
})();
