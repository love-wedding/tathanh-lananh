(function () {

    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    let selectedDates = new Set();
    let selectionMode = 'multiple';

    let calendarColors = {
        textColor: '#F1F3F400',
        textHeader: '#F1F3F400',
        wrapperBg: '#F1F3F400',
        dayBg: '#F1F3F400',
        headerBg: '#F1F3F400',
        selectedBg: '#F1F3F400'
    };

    function getDaysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }

    function getFirstDayOfMonth(year, month) {
        let day = new Date(year, month, 1).getDay();
        return day === 0 ? 6 : day - 1;
    }

    function formatDate(y, m, d) {
        return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    }

    function renderCalendar(colors = calendarColors) {
        calendarColors = colors;

        const body = document.getElementById('calendar-body');
        const wrapper = document.getElementById('calendar-wrapper');
        const header = document.querySelector('.calendar-header');
        const headerItems = document.querySelectorAll('.calendar-header div');

        if (!body || !wrapper || !header) return;

        wrapper.style.backgroundColor = colors.wrapperBg;
        header.style.backgroundColor = colors.headerBg;

        headerItems.forEach(el => {
            el.style.color = colors.textHeader;
        });

        body.innerHTML = '';

        const daysInMonth = getDaysInMonth(currentYear, currentMonth);
        const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

        // Ngày của tháng trước
        const prevDays = getDaysInMonth(currentYear, currentMonth - 1);

        for (let i = firstDay - 1; i >= 0; i--) {
            let cell = document.createElement('div');

            cell.className = 'calendar-day empty';
            cell.textContent = prevDays - i;
            cell.style.background = colors.dayBg;
            cell.style.color = colors.textColor;

            body.appendChild(cell);
        }

        // Ngày trong tháng hiện tại
        for (let d = 1; d <= daysInMonth; d++) {
            let cell = document.createElement('div');
            let dateStr = formatDate(currentYear, currentMonth, d);

            cell.className = 'calendar-day';
            cell.textContent = d;
            cell.style.background = colors.dayBg;
            cell.style.color = colors.textColor;

            // Chỉ đánh dấu ngày được chọn
            // Không tự động đánh dấu ngày hiện tại bằng viền vàng
            if (selectedDates.has(dateStr)) {
                cell.classList.add('selected');
                cell.style.background = colors.selectedBg;
            }

            body.appendChild(cell);
        }

        // Ngày của tháng tiếp theo
        let total = firstDay + daysInMonth;
        let remain = (7 - (total % 7)) % 7;

        for (let i = 1; i <= remain; i++) {
            let cell = document.createElement('div');

            cell.className = 'calendar-day empty';
            cell.textContent = i;
            cell.style.background = colors.dayBg;
            cell.style.color = colors.textColor;

            body.appendChild(cell);
        }
    }

    // ===== API =====

    // Thiết lập tháng, năm và ngày được chọn
    window.setCalendarDate = function (y, m, d, mode) {
        currentYear = y;
        currentMonth = m - 1;

        if (mode) {
            selectionMode = mode;
        }

        if (d) {
            let dateStr = formatDate(y, currentMonth, d);

            if (selectionMode === 'single') {
                selectedDates.clear();
            }

            selectedDates.add(dateStr);
        }

        renderCalendar();
    };

    // Thiết lập màu sắc lịch
    window.setCalendarColors = function (colors) {
        renderCalendar({
            ...calendarColors,
            ...colors
        });
    };

    // Xóa tất cả ngày được chọn
    window.clearCalendarDates = function () {
        selectedDates.clear();
        renderCalendar();
    };

    // Khởi tạo lịch
    renderCalendar();

})();