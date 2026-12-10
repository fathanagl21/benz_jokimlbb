(() => {
    'use strict';

    const ADMIN_WHATSAPP = '6285774368420';
    const rankIcons = {
        epic: 'logo-icon-rank-epic-png-ml.png',
        legend: 'logo-icon-rank-legend-png-ml.png',
        mythic: 'logo-icon-rank-mythic-png-ml.png',
        honor: 'logo-icon-rank-mythical-honor-png-ml.png',
        glory: 'logo-icon-rank-mythical-glory-png-ml.png',
        immortal: 'logo-icon-rank-immortal-png-ml.png'
    };
    const rankPrices = {
        epic: {label: 'Epic', jokun: 4000, jokgen: 7000},
        legend: {label: 'Legend', jokun: 5000, jokgen: 9000},
        mythic: {label: 'Mythic', jokun: 6000, jokgen: 11000},
        honor: {label: 'Mythic Honor', jokun: 8000, jokgen: 13000},
        glory: {label: 'Mythical Glory', jokun: 10000, jokgen: 15000},
        immortal: {label: 'Mythic Immortal', jokun: 18000, jokgen: 23000}
    };
    const rankInfo = {};
    const divisions = [[5, 'V'], [4, 'IV'], [3, 'III'], [2, 'II'], [1, 'I']];
    for (const [rankKey, rank] of Object.entries(rankPrices)) {
        if (rankKey === 'epic' || rankKey === 'legend') {
            const baseOffset = rankKey === 'epic' ? 0 : 25;
            for (const [division, roman] of divisions) {
                rankInfo[`${rankKey}_${division}`] = {
                    ...rank,
                    label: `${rank.label} ${roman}`,
                    min: 0,
                    max: 5,
                    offset: baseOffset + (5 - division) * 5
                };
            }
        } else {
            const progress = {
                mythic: {min: 0, max: 24, offset: 50},
                honor: {min: 25, max: 49, offset: 50},
                glory: {min: 50, max: 99, offset: 50},
                immortal: {min: 100, max: 5683, offset: 50}
            }[rankKey];
            rankInfo[rankKey] = {
                ...rank,
                ...progress
            };
        }
    }

    const packages = {
        'epic-legend': {title: 'PAKET EPIC - LEGEND', stars: 25, from_rank: 'epic_5', from_stars: 0, from_label: 'Epic', from_icon: 'epic', to_rank: 'legend_5', to_stars: 0, to_label: 'Legend', to_icon: 'legend', jokun: 90000, jokgen: 157500},
        'legend-mythic': {title: 'PAKET LEGEND - MYTHIC', stars: 25, from_rank: 'legend_5', from_stars: 0, from_label: 'Legend', from_icon: 'legend', to_rank: 'mythic', to_stars: 0, to_label: 'Mythic', to_icon: 'mythic', jokun: 112500, jokgen: 202500},
        'epic-mythic': {title: 'PAKET EPIC - MYTHIC', stars: 50, from_rank: 'epic_5', from_stars: 0, from_label: 'Epic', from_icon: 'epic', to_rank: 'mythic', to_stars: 0, to_label: 'Mythic', to_icon: 'mythic', jokun: 202500, jokgen: 360000},
        'mythic-honor-25': {title: 'PAKET MYTHIC - HONOR ★25', stars: 25, from_rank: 'mythic', from_stars: 0, from_label: 'Mythic', from_icon: 'mythic', to_rank: 'honor', to_stars: 25, to_label: 'Mythic Honor ★25', to_icon: 'honor', jokun: 135000, jokgen: 247500},
        'legend-honor-25': {title: 'PAKET LEGEND - HONOR ★25', stars: 50, from_rank: 'legend_5', from_stars: 0, from_label: 'Legend', from_icon: 'legend', to_rank: 'honor', to_stars: 25, to_label: 'Mythic Honor ★25', to_icon: 'honor', jokun: 247500, jokgen: 450000},
        'epic-honor-25': {title: 'PAKET EPIC - HONOR ★25', stars: 75, from_rank: 'epic_5', from_stars: 0, from_label: 'Epic', from_icon: 'epic', to_rank: 'honor', to_stars: 25, to_label: 'Mythic Honor ★25', to_icon: 'honor', jokun: 337500, jokgen: 607500},
        'honor-glory-50': {title: 'PAKET HONOR - GLORY ★50', stars: 25, from_rank: 'honor', from_stars: 25, from_label: 'Mythic Honor ★25', from_icon: 'honor', to_rank: 'glory', to_stars: 50, to_label: 'Mythical Glory ★50', to_icon: 'glory', jokun: 180000, jokgen: 292500},
        'mythic-glory-50': {title: 'PAKET MYTHIC - GLORY ★50', stars: 50, from_rank: 'mythic', from_stars: 0, from_label: 'Mythic', from_icon: 'mythic', to_rank: 'glory', to_stars: 50, to_label: 'Mythical Glory ★50', to_icon: 'glory', jokun: 315000, jokgen: 540000},
        'legend-glory-50': {title: 'PAKET LEGEND - GLORY ★50', stars: 75, from_rank: 'legend_5', from_stars: 0, from_label: 'Legend', from_icon: 'legend', to_rank: 'glory', to_stars: 50, to_label: 'Mythical Glory ★50', to_icon: 'glory', jokun: 427500, jokgen: 742500},
        'glory-immortal-100': {title: 'PAKET GLORY - IMMORTAL ★100', stars: 50, from_rank: 'glory', from_stars: 50, from_label: 'Mythical Glory ★50', from_icon: 'glory', to_rank: 'immortal', to_stars: 100, to_label: 'Mythic Immortal ★100', to_icon: 'immortal', jokun: 450000, jokgen: 675000}
    };

    const formatIDR = value => `Rp ${Number(value || 0).toLocaleString('id-ID')}`;
    const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
    const rankImage = key => `assets/ranks/${rankIcons[key]}`;

    function renderPriceList() {
        document.getElementById('priceGrid').innerHTML = Object.entries(rankPrices).map(([key, rank]) => `
            <article class="price-card">
                <div class="price-top">
                    <img class="rank-icon" src="${rankImage(key)}" alt="Ikon rank ${escapeHtml(rank.label)}" width="56" height="56" loading="lazy">
                    <div><div class="rank-title">${escapeHtml(rank.label)}</div><div class="rank-sub">Rank tier · per bintang</div></div>
                </div>
                <div class="price-line"><span>JOKUN · Login akun</span><strong>${formatIDR(rank.jokun)} <span class="gold">/ bintang</span></strong></div>
                <div class="price-line"><span>JOKGEN · Mabar</span><strong>${formatIDR(rank.jokgen)} <span class="gold">/ bintang</span></strong></div>
            </article>`).join('');
    }

    function renderPackages() {
        document.getElementById('packageGrid').innerHTML = Object.entries(packages).map(([id, pack]) => `
            <article class="package-card">
                <div class="package-ranks">
                    <div class="package-rank"><img src="${rankImage(pack.from_icon)}" alt="" width="40" height="40" loading="lazy"><span>${escapeHtml(pack.from_label)}</span></div>
                    <span class="package-arrow" aria-hidden="true">→</span>
                    <div class="package-rank"><img src="${rankImage(pack.to_icon)}" alt="" width="40" height="40" loading="lazy"><span>${escapeHtml(pack.to_label)}</span></div>
                </div>
                <h4>${escapeHtml(pack.title)} <span>(${pack.stars}★)</span></h4>
                <button type="button" class="package-pick" data-package-id="${id}" data-service="jokun" aria-label="Pilih ${escapeHtml(pack.title)} untuk JOKUN">
                    <span class="package-choice-label">JOKUN <small>Login Akun</small></span><strong>${formatIDR(pack.jokun)}</strong><span class="package-choice-arrow" aria-hidden="true">→</span>
                </button>
                <button type="button" class="package-pick" data-package-id="${id}" data-service="jokgen" aria-label="Pilih ${escapeHtml(pack.title)} untuk JOKGEN">
                    <span class="package-choice-label">JOKGEN <small>Mabar</small></span><strong>${formatIDR(pack.jokgen)}</strong><span class="package-choice-arrow" aria-hidden="true">→</span>
                </button>
            </article>`).join('');
    }

    function rankPickerMarkup(id, label, initial) {
        const groupMarkup = ['epic', 'legend'].map(groupKey => {
            const ranks = divisions.map(([division]) => `${groupKey}_${division}`);
            return `<div class="rank-picker-group" data-rank-group>
                <button class="rank-picker-option rank-picker-parent" type="button" role="menuitem" aria-haspopup="true" aria-expanded="false">
                    <span>${rankPrices[groupKey].label}</span><span aria-hidden="true">›</span>
                </button>
                <div class="rank-picker-submenu" role="group" aria-label="${rankPrices[groupKey].label} divisions">
                    ${ranks.map(key => `<button class="rank-picker-option" type="button" role="menuitemradio" aria-checked="false" data-rank-value="${key}">${rankInfo[key].label}</button>`).join('')}
                </div>
            </div>`;
        }).join('');
        const upperRanks = ['mythic', 'honor', 'glory', 'immortal'].map(key =>
            `<button class="rank-picker-option" type="button" role="menuitemradio" aria-checked="false" data-rank-value="${key}">${rankInfo[key].label}</button>`
        ).join('');
        const choices = Object.entries(rankInfo).map(([key, rank]) =>
            `<option value="${key}"${key === initial ? ' selected' : ''}>${rank.label}</option>`
        ).join('');
        return `<div class="rank-picker" data-rank-picker="${id}">
            <button class="rank-picker-toggle" type="button" aria-label="Pilih ${label}" aria-haspopup="true" aria-expanded="false">
                <span class="rank-picker-current">${rankInfo[initial].label}</span><span class="rank-picker-arrow" aria-hidden="true">⌄</span>
            </button>
            <div class="rank-picker-menu" role="menu" hidden>${groupMarkup}${upperRanks}</div>
            <select id="${id}" aria-label="${label}" hidden>${choices}</select>
        </div>`;
    }

    renderPriceList();
    renderPackages();
    document.getElementById('fromRankPicker').innerHTML = rankPickerMarkup('fromRank', 'rank awal', 'mythic');
    document.getElementById('toRankPicker').innerHTML = rankPickerMarkup('toRank', 'rank tujuan', 'glory');
    document.getElementById('currentYear').textContent = String(new Date().getFullYear());

    const form = document.getElementById('orderForm');
    let activeStep = 1;
    let service = 'jokun';
    let selectedPackageId = null;
    const panels = [...document.querySelectorAll('.step-panel')];
    const pills = [...document.querySelectorAll('[data-step-pill]')];
    const fromRank = document.getElementById('fromRank');
    const toRank = document.getElementById('toRank');
    const fromStars = document.getElementById('fromStars');
    const toStars = document.getElementById('toStars');
    const loginVia = document.getElementById('loginVia');
    const moontonAuthMode = document.getElementById('moontonAuthMode');
    const paymentLabels = {qris: 'QRIS', gopay: 'GoPay', seabank: 'SeaBank', shopeepay: 'ShopeePay'};
    const showAlert = message => {
        const alert = document.getElementById('alertBox');
        alert.textContent = message;
        alert.classList.add('show');
        window.setTimeout(() => alert.classList.remove('show'), 4200);
    };
    const getCoord = (rank, stars) => rankInfo[rank].offset + Number(stars);
    const hasValidStars = (input, rank) => {
        const limits = rankInfo[rank];
        const value = input.value === '' ? NaN : Number(input.value);
        return Number.isInteger(value) && value >= limits.min && value <= limits.max;
    };
    const calculate = () => {
        if (selectedPackageId) {
            const selectedPackage = packages[selectedPackageId];
            const total = selectedPackage[service];
            return {total, subtotal: total, discount: 0, stars: selectedPackage.stars};
        }
        if (!hasValidStars(fromStars, fromRank.value) || !hasValidStars(toStars, toRank.value)) {
            return {error: 'Masukkan jumlah bintang yang valid sesuai rank.'};
        }
        const start = getCoord(fromRank.value, fromStars.value);
        const end = getCoord(toRank.value, toStars.value);
        if (end <= start) return {error: 'Rank tujuan harus lebih tinggi dari rank awal.'};
        let subtotal = 0;
        for (let point = start + 1; point <= end; point++) {
            const tier = point <= 25 ? 'epic' : point <= 50 ? 'legend' : point <= 74 ? 'mythic' : point <= 99 ? 'honor' : point <= 149 ? 'glory' : 'immortal';
            subtotal += rankPrices[tier][service];
        }
        const stars = end - start;
        const discount = stars > 10 ? Math.floor(subtotal / 20) : 0;
        return {total: subtotal - discount, subtotal, discount, stars};
    };
    const clampStars = (input, rank) => {
        const limits = rankInfo[rank];
        input.min = String(limits.min);
        input.max = String(limits.max);
        input.value = String(Math.max(limits.min, Math.min(limits.max, Number(input.value) || limits.min)));
    };
    const updateStarStepperButtons = () => {
        document.querySelectorAll('.star-stepper-button').forEach(button => {
            const input = document.getElementById(button.dataset.starInput);
            const rank = input.id === 'fromStars' ? fromRank.value : toRank.value;
            const limits = rankInfo[rank];
            const value = input.value === '' ? null : Number(input.value);
            const delta = Number(button.dataset.starAdjust);
            button.disabled = delta < 0
                ? value === null || value <= limits.min
                : value !== null && value >= limits.max;
        });
    };
    const rankPickers = new Map();
    const syncRankPicker = select => {
        const picker = rankPickers.get(select.id);
        if (!picker) return;
        picker.querySelector('.rank-picker-current').textContent = rankInfo[select.value].label;
        picker.querySelectorAll('[data-rank-value]').forEach(option => {
            const selected = option.dataset.rankValue === select.value;
            option.classList.toggle('selected', selected);
            option.setAttribute('aria-checked', String(selected));
        });
    };
    const closeRankPickers = () => {
        rankPickers.forEach(picker => {
            picker.querySelector('.rank-picker-menu').hidden = true;
            picker.querySelector('.rank-picker-toggle').setAttribute('aria-expanded', 'false');
            picker.querySelectorAll('[data-rank-group]').forEach(group => {
                group.classList.remove('is-open');
                group.querySelector('.rank-picker-parent').setAttribute('aria-expanded', 'false');
            });
        });
    };
    document.querySelectorAll('.rank-picker').forEach(picker => {
        const select = document.getElementById(picker.dataset.rankPicker);
        const toggle = picker.querySelector('.rank-picker-toggle');
        const menu = picker.querySelector('.rank-picker-menu');
        rankPickers.set(select.id, picker);
        toggle.addEventListener('click', () => {
            const shouldOpen = menu.hidden;
            closeRankPickers();
            if (shouldOpen) {
                menu.hidden = false;
                toggle.setAttribute('aria-expanded', 'true');
            }
        });
        picker.querySelectorAll('[data-rank-group]').forEach(group => {
            const parent = group.querySelector('.rank-picker-parent');
            parent.addEventListener('click', () => {
                const shouldOpen = !group.classList.contains('is-open');
                group.classList.toggle('is-open', shouldOpen);
                parent.setAttribute('aria-expanded', String(shouldOpen));
            });
        });
        picker.querySelectorAll('[data-rank-value]').forEach(option => {
            option.addEventListener('click', () => {
                select.value = option.dataset.rankValue;
                select.dispatchEvent(new Event('change', {bubbles: true}));
                menu.hidden = true;
                toggle.setAttribute('aria-expanded', 'false');
                picker.querySelectorAll('[data-rank-group]').forEach(group => {
                    group.classList.remove('is-open');
                    group.querySelector('.rank-picker-parent').setAttribute('aria-expanded', 'false');
                });
            });
        });
        syncRankPicker(select);
    });
    document.addEventListener('click', event => {
        if (!event.target.closest('.rank-picker')) closeRankPickers();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeRankPickers();
    });

    const updateSummary = () => {
        const quote = calculate();
        const selectedPackage = selectedPackageId ? packages[selectedPackageId] : null;
        const hasDiscount = !quote.error && !selectedPackage && quote.discount > 0;
        document.getElementById('summaryService').textContent = service === 'jokun' ? 'JOKUN · Login' : 'JOKGEN · Mabar';
        document.getElementById('summaryPackageRow').classList.toggle('hidden', !selectedPackage);
        document.getElementById('summaryPackage').textContent = selectedPackage ? `${selectedPackage.title} (${selectedPackage.stars}★)` : '';
        document.getElementById('summaryFromRow').classList.toggle('hidden', Boolean(selectedPackage));
        document.getElementById('summaryToRow').classList.toggle('hidden', Boolean(selectedPackage));
        document.getElementById('summaryFrom').textContent = `${rankInfo[fromRank.value].label} ★${fromStars.value}`;
        document.getElementById('summaryTo').textContent = `${rankInfo[toRank.value].label} ★${toStars.value}`;
        document.getElementById('summaryStars').textContent = quote.error ? '—' : `${quote.stars} bintang`;
        document.getElementById('summarySubtotalRow').classList.toggle('hidden', !hasDiscount);
        document.getElementById('summarySubtotal').textContent = quote.error ? '—' : formatIDR(quote.subtotal);
        document.getElementById('summaryDiscountRow').classList.toggle('hidden', !hasDiscount);
        document.getElementById('summaryDiscount').textContent = hasDiscount ? `− ${formatIDR(quote.discount)}` : '';
        document.getElementById('starCount').textContent = quote.error ? 'Periksa rank tujuan' : `${quote.stars} bintang dipesan`;
        document.getElementById('quoteError').textContent = quote.error || '';
        document.getElementById('liveQuote').textContent = quote.error ? '—' : formatIDR(quote.total);
        document.getElementById('summaryTotal').textContent = quote.error ? '—' : formatIDR(quote.total);
        updateStarStepperButtons();
        const discountNote = document.getElementById('discountNote');
        discountNote.classList.toggle('applied', hasDiscount);
        discountNote.textContent = selectedPackage
            ? 'Harga paket sudah mendapat diskon 10%; diskon kalkulator 5% tidak ditumpuk.'
            : quote.error
                ? 'Diskon 5% otomatis berlaku jika jumlah order di atas 10 bintang.'
                : hasDiscount
                    ? `Diskon 5% sebesar ${formatIDR(quote.discount)} diterapkan dari subtotal ${formatIDR(quote.subtotal)}.`
                    : 'Diskon 5% otomatis berlaku untuk order di atas 10 bintang.';
        const payment = document.querySelector('input[name="payment"]:checked');
        document.getElementById('summaryPayment').textContent = payment ? paymentLabels[payment.value] : '—';
        return quote;
    };
    const setStep = step => {
        activeStep = step;
        panels.forEach(panel => panel.classList.toggle('active', Number(panel.dataset.step) === step));
        pills.forEach(pill => pill.classList.toggle('active', Number(pill.dataset.stepPill) === step));
    };
    const updateLoginFields = () => {
        const isMoonton = loginVia.value === 'Moonton';
        const useVerificationCode = isMoonton && moontonAuthMode.value === 'code';
        document.getElementById('moontonAuthChoice').classList.toggle('hidden', !isMoonton);
        document.getElementById('moontonCodeModeNotice').classList.toggle('hidden', !useVerificationCode);
    };
    const setService = nextService => {
        service = nextService;
        document.querySelectorAll('.service-card').forEach(card => card.classList.toggle('selected', card.dataset.service === service));
        document.getElementById('jokunFields').classList.toggle('hidden', service !== 'jokun');
        document.getElementById('jokgenFields').classList.toggle('hidden', service !== 'jokgen');
        updateSummary();
    };
    const validateDataStep = () => {
        if (!document.getElementById('nickname').value.trim() || !document.getElementById('userIdServer').value.trim()) return 'Nickname dan User ID & Server wajib diisi.';
        if (service === 'jokun' && !loginVia.value) return 'Pilih metode login akun.';
        if (service === 'jokgen' && !document.getElementById('laneRequest').value) return 'Pilih role/lane yang sering dipakai.';
        return '';
    };

    document.querySelectorAll('.service-card').forEach(button => button.addEventListener('click', () => setService(button.dataset.service)));
    document.querySelectorAll('.package-pick').forEach(button => button.addEventListener('click', () => {
        const packageId = button.dataset.packageId;
        const selectedPackage = packages[packageId];
        if (!selectedPackage) return showAlert('Paket yang dipilih tidak tersedia. Muat ulang halaman dan coba lagi.');
        selectedPackageId = packageId;
        fromRank.value = selectedPackage.from_rank;
        fromStars.value = String(selectedPackage.from_stars);
        toRank.value = selectedPackage.to_rank;
        toStars.value = String(selectedPackage.to_stars);
        syncRankPicker(fromRank);
        syncRankPicker(toRank);
        setService(button.dataset.service);
        setStep(3);
        document.getElementById('order').scrollIntoView({behavior: 'smooth', block: 'start'});
    }));
    loginVia.addEventListener('change', updateLoginFields);
    moontonAuthMode.addEventListener('change', updateLoginFields);
    fromRank.addEventListener('change', () => {
        selectedPackageId = null;
        syncRankPicker(fromRank);
        clampStars(fromStars, fromRank.value);
        updateSummary();
    });
    toRank.addEventListener('change', () => {
        selectedPackageId = null;
        syncRankPicker(toRank);
        clampStars(toStars, toRank.value);
        updateSummary();
    });
    [fromStars, toStars].forEach(input => input.addEventListener('input', () => {
        selectedPackageId = null;
        updateSummary();
    }));
    document.querySelectorAll('.star-stepper-button').forEach(button => button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.starInput);
        const rank = input.id === 'fromStars' ? fromRank.value : toRank.value;
        const limits = rankInfo[rank];
        const delta = Number(button.dataset.starAdjust);
        const current = input.value === '' ? limits.min - delta : Number(input.value);
        const next = Math.max(limits.min, Math.min(limits.max, current + delta));
        input.value = String(next);
        input.dispatchEvent(new Event('input', {bubbles: true}));
    }));
    document.querySelectorAll('input[name="payment"]').forEach(input => input.addEventListener('change', updateSummary));
    document.querySelectorAll('.next-step').forEach(button => button.addEventListener('click', () => {
        if (activeStep === 2 && calculate().error) return showAlert(calculate().error);
        if (activeStep === 3) {
            const error = validateDataStep();
            if (error) return showAlert(error);
        }
        setStep(Math.min(4, activeStep + 1));
    }));
    document.querySelectorAll('.prev-step').forEach(button => button.addEventListener('click', () => setStep(Math.max(1, activeStep - 1))));
    form.addEventListener('submit', event => {
        event.preventDefault();
        const quote = updateSummary();
        if (quote.error) return showAlert(quote.error);
        const validationError = validateDataStep();
        if (validationError) return showAlert(validationError);
        if (!/^\d{8,15}$/.test(ADMIN_WHATSAPP)) return showAlert('Nomor WhatsApp admin belum dikonfigurasi dengan benar.');
        if (service === 'jokun' && !window.confirm(`Konfirmasi pengiriman order ke WhatsApp admin (+${ADMIN_WHATSAPP}). Password, email/no. HP akun, dan kode verifikasi tidak dicantumkan dalam pesan. Lanjutkan?`)) return;

        const data = {
            service,
            fromRank: fromRank.value,
            fromStars: Number(fromStars.value),
            toRank: toRank.value,
            toStars: Number(toStars.value),
            packageId: selectedPackageId,
            payment: document.querySelector('input[name="payment"]:checked')?.value || 'qris',
            nickname: document.getElementById('nickname').value.trim(),
            userIdServer: document.getElementById('userIdServer').value.trim(),
            request: service === 'jokun' ? document.getElementById('heroRequest').value.trim() : document.getElementById('jokgenHero').value.trim(),
            lane: service === 'jokgen' ? document.getElementById('laneRequest').value : ''
        };
        const reference = `BZ${new Date().toISOString().slice(2, 10).replace(/-/g, '')}${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
        const selectedPackage = data.packageId ? packages[data.packageId] : null;
        const message = [
            '*ORDER JOKI BENZJOKI*',
            `Referensi chat: ${reference}`,
            '',
            '*DETAIL PESANAN*',
            `Layanan: ${data.service.toUpperCase()}`,
            ...(selectedPackage ? [`Paket: ${selectedPackage.title} (${selectedPackage.stars} bintang)`] : [
                `Rank awal: ${rankInfo[data.fromRank].label} ★${data.fromStars}`,
                `Rank tujuan: ${rankInfo[data.toRank].label} ★${data.toStars}`
            ]),
            `Jumlah: ${quote.stars} bintang`,
            ...(quote.discount > 0 ? [
                `Subtotal: ${formatIDR(quote.subtotal)}`,
                `Diskon 5% (>10 bintang): -${formatIDR(quote.discount)}`
            ] : selectedPackage ? [
                'Harga paket sudah mendapat diskon 10%; diskon kalkulator 5% tidak ditumpuk.'
            ] : []),
            `Nickname: ${data.nickname}`,
            `User ID & Server: ${data.userIdServer}`,
            ...(data.service === 'jokun' ? [
                `Login via: ${loginVia.value}`,
                `Metode akses: ${loginVia.value === 'Moonton' ? moontonAuthMode.options[moontonAuthMode.selectedIndex].text : 'Koordinasi langsung dengan admin'}`,
                'Detail akun tidak disertakan dalam order otomatis demi privasi.'
            ] : [`Role / Lane: ${data.lane || '-'}`]),
            '',
            '*REQUEST*',
            `Request hero / catatan: ${data.request || '-'}`,
            '',
            '*PEMBAYARAN*',
            `Metode pilihan: ${paymentLabels[data.payment]}`,
            `Total estimasi: ${formatIDR(quote.total)}`,
            'Mohon konfirmasi pesanan dan kirimkan detail pembayaran resmi melalui chat ini.',
            '',
            'Saya akan membayar setelah menerima dan memastikan detail pembayaran resmi dari admin BENZJOKI.'
        ].join('\n');
        window.location.assign(`https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`);
    });

    updateLoginFields();
    updateSummary();
})();
