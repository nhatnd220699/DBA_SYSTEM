export const StringUtils = {

    escapeHtml(value) {

        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    formatDateTime(value, template = "yyyy-MM-dd HH:mm:ss") {
        if (typeof value !== "string" || typeof template !== "string") {
            return "";
        }

        const str = value.trim();
        const len = str.length;

        // Kiểm tra định dạng đầu vào
        if (![4, 6, 8, 12, 14].includes(len) || !/^\d+$/.test(str)) {
            return "";
        }

        // Phân tách từng thành phần
        const year = +str.slice(0, 4);
        const month = len >= 6 ? +str.slice(4, 6) : 1;
        const day = len >= 8 ? +str.slice(6, 8) : 1;
        const hour = len >= 12 ? +str.slice(8, 10) : 0;
        const minute = len >= 12 ? +str.slice(10, 12) : 0;
        const second = len === 14 ? +str.slice(12, 14) : 0;

        // Kiểm tra năm, tháng, giờ, phút, giây
        if (
            year < 1 || month < 1 || month > 12 ||
            hour > 23 || minute > 59 || second > 59
        ) return "";

        // Kiểm tra năm nhuận
        const leap = year % 4 === 0 &&
            (year % 100 !== 0 || year % 400 === 0);

        // Kiểm tra số ngày trong tháng
        const days = [
            31, leap ? 29 : 28, 31, 30, 31, 30,
            31, 31, 30, 31, 30, 31
        ];

        if (day < 1 || day > days[month - 1]) return "";

        // Các thành phần có trong đầu vào
        const parts = {
            yyyy: str.slice(0, 4),
            MM: len >= 6 ? str.slice(4, 6) : null,
            dd: len >= 8 ? str.slice(6, 8) : null,
            HH: len >= 12 ? str.slice(8, 10) : null,
            mm: len >= 12 ? str.slice(10, 12) : null,
            ss: len === 14 ? str.slice(12, 14) : null
        };

        // Nếu template yêu cầu thành phần không có trong đầu vào
        const tokens = /yyyy|MM|dd|HH|mm|ss/g;
        const required = template.match(tokens) || [];

        if (required.some(token => parts[token] === null)) {
            return "";
        }

        // Thay thế template
        return template.replace(tokens, token => parts[token]);
    }
}