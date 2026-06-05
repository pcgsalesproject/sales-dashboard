import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ComposedChart, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, Sector, LabelList, ReferenceLine } from 'recharts';
import * as XLSX from 'xlsx';



function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// --- Configuration & Constants ---
var DB_NAME = 'SalesDashboardDB_V38';
var STORE_NAME = 'salesData';
var DATA_KEY = 'fullData';
var SALES_HANDLE_KEY = 'salesFileHandle';
var TARGET_HANDLE_KEY = 'targetFileHandle';
var AUTO_SYNC_KEY = 'autoSyncEnabled';
var SALES_FILE_NAME_KEY = 'salesUploadedFileName';
var TARGET_FILE_NAME_KEY = 'targetUploadedFileName';
var SALES_GUIDE_WEIGHTS_KEY = 'salesGuideWeights';
var AI_WEB_APP_URL_KEY = 'aiWebAppUrl';
var DEFAULT_BOUND_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxhAn0-3sErT9EE9JmCgnngTDYVeqKvgW4_XNFz8Nd_6I_wpHZpKl_xJpColSp56rHP/exec';
var EXPECTED_APP_SCRIPT_VERSION = '2026-04-20-clean-v9';
var DEFAULT_SOURCE_SPREADSHEET_URL = '';
var DEFAULT_TARGET_SPREADSHEET_URL = '';
var AUTH_SESSION_TOKEN_KEY = 'dashboardAuthSessionToken';
var AUTH_SESSION_EXPIRES_AT_KEY = 'dashboardAuthSessionExpiresAt';
var AUTH_USER_KEY = 'dashboardAuthUser';
var GOOGLE_SHEET_LAST_SYNC_PREFIX = 'googleSheetLastSyncAt';
var GOOGLE_SHEET_SOURCE_LABEL = 'Google Sheet Sales';
var GOOGLE_TARGET_LAST_SYNC_PREFIX = 'googleTargetLastSyncAt';
var GOOGLE_TARGET_SOURCE_LABEL = 'Google Sheet Target';
var MAX_SIZE_MB = 200;
var COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#d0ed57', '#a4de6c'];
var OTHER_COLOR = '#94a3b8';
var THAI_MONTHS = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
var DISTRICT_ORDER = ['NE.3/1', 'NE.3/2', 'NE.3/3', 'NE.3/4', 'NE.3/5', 'NE.3/6', 'NE.3/7', 'NE.3/8', 'NORTHEAST', 'Van Sales NE', 'Laos'];
var COLUMN_KEYWORDS = {
  region: ['ภาค', 'region', 'zone'],
  province: ['จังหวัด', 'province', 'prov'],
  district: ['เขต', 'อำเภอ', 'district', 'amphur', 'เขตการขาย'],
  cv: ['cv', 'customer', 'shop', 'ร้านค้า', 'ตัวแทน', 'dealer', 'ลูกค้า'],
  group: ['กลุ่ม', 'group', 'category', 'cat', 'หมวด'],
  brand: ['แบรนด์', 'ยี่ห้อ', 'brand'],
  model: ['รุ่น', 'model', 'สูตร'],
  size: ['ขนาด', 'size', 'weight', 'นน.', 'น้ำหนัก'],
  sku: ['sku', 'item', 'code', 'product', 'รหัส', 'สินค้า']
};
var DEFAULT_SECTION_STATE = {
  filters: true,
  kpi: true,
  trend: true,
  salesGuide: true,
  repeatGap: true,
  brands: true,
  shops: true,
  district: true
};
var createEmptyRepeatGapFilters = function createEmptyRepeatGapFilters() {
  return {
    cv: [],
    group: [],
    brand: [],
    size: [],
    gapMonths: []
  };
};
var REPEAT_GAP_LIMIT = 100;
var SALES_GUIDE_LIMIT = 20;
var DEFAULT_SALES_GUIDE_WEIGHTS = {
  month1: 50,
  month2: 30,
  month3: 20
};
var AI_QUICK_PROMPTS = ['สรุปภาพรวมจากตัวกรองปัจจุบันให้หน่อย', 'เขตไหนต่ำกว่าเป้ามากที่สุด', 'ร้านไหนควรเร่งขายเพิ่มก่อน 3 อันดับแรก', 'สรุปแบรนด์ที่ยอดขายสูงสุดตอนนี้'];
var SALES_GUIDE_EXCLUDED_GROUPS = ['ลดหนี้ส่งเสริมการขาย - tax (ส่วนลดพิเศษ)'];
var TARGET_RELAXED_FILTER_KEYS = ['province', 'cv', 'group', 'brand', 'model', 'size', 'sku'];
var LOCKABLE_FILTER_KEYS = ['region', 'province', 'district', 'brand'];

// --- Helper Functions ---
var getScopedStorageKey = function getScopedStorageKey(prefix, username) {
  var safeUser = String(username || 'guest').trim().toLowerCase() || 'guest';
  return "".concat(prefix, ":").concat(safeUser);
};
var normalizeLockedFilters = function normalizeLockedFilters(lockedFilters) {
  var source = lockedFilters && _typeof(lockedFilters) === 'object' ? lockedFilters : {};
  var next = {};
  LOCKABLE_FILTER_KEYS.forEach(function (key) {
    var safeValue = String(source[key] || '').trim();
    if (safeValue) next[key] = [safeValue];
  });
  return next;
};
var mergeFiltersWithLocks = function mergeFiltersWithLocks(filters, lockedFilters) {
  var nextFilters = _objectSpread({}, filters && _typeof(filters) === 'object' ? filters : {});
  var normalizedLocks = normalizeLockedFilters(lockedFilters);
  Object.keys(normalizedLocks).forEach(function (key) {
    nextFilters[key] = normalizedLocks[key];
  });
  return nextFilters;
};
var buildLockedFiltersState = function buildLockedFiltersState(lockedFilters) {
  return mergeFiltersWithLocks({}, lockedFilters);
};
var formatLastSyncLabel = function formatLastSyncLabel(value) {
  if (!value) return 'ยังไม่เคยรีเฟรช';
  var parsed = new Date(value);
  if (isNaN(parsed.getTime())) return 'ยังไม่เคยรีเฟรช';
  return parsed.toLocaleString('th-TH', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
};
var createEmptySalesUpdateMeta = function createEmptySalesUpdateMeta() {
  return {
    monthly: {
      sales: {},
      qty: {},
      ton: {}
    },
    yearly: {
      sales: {},
      qty: {},
      ton: {}
    }
  };
};
var normalizeSalesUpdateMeta = function normalizeSalesUpdateMeta(meta) {
  var empty = createEmptySalesUpdateMeta();
  var safeMeta = meta && _typeof(meta) === 'object' ? meta : {};
  var monthlyMeta = safeMeta.monthly && _typeof(safeMeta.monthly) === 'object' ? safeMeta.monthly : {};
  var yearlyMeta = safeMeta.yearly && _typeof(safeMeta.yearly) === 'object' ? safeMeta.yearly : {};
  return {
    monthly: {
      sales: _objectSpread(_objectSpread({}, empty.monthly.sales), monthlyMeta.sales || {}),
      qty: _objectSpread(_objectSpread({}, empty.monthly.qty), monthlyMeta.qty || {}),
      ton: _objectSpread(_objectSpread({}, empty.monthly.ton), monthlyMeta.ton || {})
    },
    yearly: {
      sales: _objectSpread(_objectSpread({}, empty.yearly.sales), yearlyMeta.sales || {}),
      qty: _objectSpread(_objectSpread({}, empty.yearly.qty), yearlyMeta.qty || {}),
      ton: _objectSpread(_objectSpread({}, empty.yearly.ton), yearlyMeta.ton || {})
    }
  };
};
var normalizeAllDataShape = function normalizeAllDataShape(data) {
  var safeData = data && _typeof(data) === 'object' ? data : {};
  return _objectSpread(_objectSpread({
    monthly: [],
    yearly: [],
    targets: []
  }, safeData), {}, {
    salesUpdateMeta: normalizeSalesUpdateMeta(safeData.salesUpdateMeta)
  });
};
var normalizeSheetUpdateDisplayValue = function normalizeSheetUpdateDisplayValue(value) {
  if (value === undefined || value === null) return '';
  var text = String(value).replace(/\s+/g, ' ').trim();
  if (!text || text === 'ยอดขายอัปเดต') return '';
  return text;
};
var extractSheetUpdateLabel = function extractSheetUpdateLabel(sheet) {
  if (!sheet || !sheet['!ref']) return '';
  try {
    var rows = XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      blankrows: false,
      raw: false
    });
    var maxRows = Math.min(60, rows.length);
    var bestCandidate = null;
    for (var rowIndex = 0; rowIndex < maxRows; rowIndex++) {
      var row = rows[rowIndex] || [];
      var labelIndex = row.findIndex(function (cell) {
        return String(cell !== null && cell !== void 0 ? cell : '').replace(/\s+/g, ' ').trim().includes('ยอดขายอัปเดต');
      });
      if (labelIndex < 0) continue;
      var afterLabel = row.slice(labelIndex + 1).map(normalizeSheetUpdateDisplayValue).filter(Boolean);
      var beforeLabel = row.slice(0, labelIndex).map(normalizeSheetUpdateDisplayValue).filter(Boolean);
      var candidateValue = afterLabel.length > 0 ? afterLabel.join(' ') : beforeLabel.length > 0 ? beforeLabel[beforeLabel.length - 1] : '';
      if (!candidateValue) continue;
      var nextRow = rows[rowIndex + 1] || [];
      var sameRowMonthHints = row.reduce(function (count, cell) {
        var parsed = parseHeaderToType(cell);
        return parsed && parsed.type === 'month' ? count + 1 : count;
      }, 0);
      var nextRowMonthHints = nextRow.reduce(function (count, cell) {
        var parsed = parseHeaderToType(cell);
        return parsed && parsed.type === 'month' ? count + 1 : count;
      }, 0);
      var candidateScore = (afterLabel.length > 0 ? 60 : 20) + sameRowMonthHints * 6 + nextRowMonthHints * 12 + (/^\d{1,2}\s+[A-Za-zก-๙]/.test(candidateValue) ? 8 : 0) + (candidateValue.indexOf(':') >= 0 ? -4 : 0) + (candidateValue.length <= 16 ? 3 : 0);
      if (!bestCandidate || candidateScore > bestCandidate.score || candidateScore === bestCandidate.score && rowIndex > bestCandidate.rowIndex) {
        bestCandidate = {
          value: candidateValue,
          score: candidateScore,
          rowIndex: rowIndex
        };
      }
    }
    if (bestCandidate && bestCandidate.value) return bestCandidate.value;
  } catch (err) {
    console.warn('extractSheetUpdateLabel failed', err);
  }
  return '';
};
// NEW: Force Local Date String to prevent Timezone shift
var toLocalISOString = function toLocalISOString(date) {
  var year = date.getFullYear();
  var month = String(date.getMonth() + 1).padStart(2, '0');
  var day = String(date.getDate()).padStart(2, '0');
  return "".concat(year, "-").concat(month, "-").concat(day);
};
var nextTick = function nextTick() {
  return new Promise(function (resolve) {
    return setTimeout(resolve, 0);
  });
};
var detectIOSLike = function detectIOSLike() {
  if (typeof navigator === 'undefined') return false;
  var ua = navigator.userAgent || '';
  var iOSDirect = /iPad|iPhone|iPod/i.test(ua);
  var iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return iOSDirect || iPadOS;
};
var idb = {
  open: function open() {
    return new Promise(function (resolve, reject) {
      var request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = function (e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      request.onsuccess = function (e) {
        return resolve(e.target.result);
      };
      request.onerror = function (e) {
        return reject(e.target.error);
      };
    });
  },
  save: function () {
    var _save = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(data) {
      var key,
        db,
        _args = arguments;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            key = _args.length > 1 && _args[1] !== undefined ? _args[1] : DATA_KEY;
            _context.n = 1;
            return idb.open();
          case 1:
            db = _context.v;
            return _context.a(2, new Promise(function (resolve, reject) {
              var tx = db.transaction(STORE_NAME, 'readwrite');
              var store = tx.objectStore(STORE_NAME);
              var request = store.put(data, key);
              request.onsuccess = function () {
                return resolve(true);
              };
              request.onerror = function () {
                var error = request.error;
                if (error && error.name === 'QuotaExceededError') reject(new Error('พื้นที่จัดเก็บในเครื่องไม่เพียงพอสำหรับไฟล์นี้'));else reject(error || new Error('ไม่สามารถบันทึกข้อมูลลงเครื่องได้'));
              };
            }));
        }
      }, _callee);
    }));
    function save(_x) {
      return _save.apply(this, arguments);
    }
    return save;
  }(),
  saveRaw: function () {
    var _saveRaw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(data, key) {
      var db;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return idb.open();
          case 1:
            db = _context2.v;
            return _context2.a(2, new Promise(function (resolve, reject) {
              var tx = db.transaction(STORE_NAME, 'readwrite');
              var store = tx.objectStore(STORE_NAME);
              var request = store.put(data, key);
              request.onsuccess = function () {
                return resolve(true);
              };
              request.onerror = function () {
                return reject(request.error || new Error('ไม่สามารถบันทึกข้อมูลลงเครื่องได้'));
              };
            }));
        }
      }, _callee2);
    }));
    function saveRaw(_x2, _x3) {
      return _saveRaw.apply(this, arguments);
    }
    return saveRaw;
  }(),
  load: function () {
    var _load = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var key,
        db,
        _args3 = arguments,
        _t;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            key = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : DATA_KEY;
            _context3.p = 1;
            _context3.n = 2;
            return idb.open();
          case 2:
            db = _context3.v;
            return _context3.a(2, new Promise(function (resolve, reject) {
              var tx = db.transaction(STORE_NAME, 'readonly');
              var store = tx.objectStore(STORE_NAME);
              var request = store.get(key);
              request.onsuccess = function () {
                return resolve(request.result);
              };
              request.onerror = function () {
                return resolve(null);
              };
            }));
          case 3:
            _context3.p = 3;
            _t = _context3.v;
            return _context3.a(2, null);
        }
      }, _callee3, null, [[1, 3]]);
    }));
    function load() {
      return _load.apply(this, arguments);
    }
    return load;
  }(),
  remove: function () {
    var _remove = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(key) {
      var db, _t2;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            _context4.p = 0;
            _context4.n = 1;
            return idb.open();
          case 1:
            db = _context4.v;
            return _context4.a(2, new Promise(function (resolve, reject) {
              var tx = db.transaction(STORE_NAME, 'readwrite');
              var store = tx.objectStore(STORE_NAME);
              var request = store["delete"](key);
              request.onsuccess = function () {
                return resolve(true);
              };
              request.onerror = function () {
                return reject(request.error || new Error('ไม่สามารถลบข้อมูลได้'));
              };
            }));
          case 2:
            _context4.p = 2;
            _t2 = _context4.v;
            return _context4.a(2, false);
        }
      }, _callee4, null, [[0, 2]]);
    }));
    function remove(_x4) {
      return _remove.apply(this, arguments);
    }
    return remove;
  }(),
  clear: function () {
    var _clear = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var db, _t3;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            _context5.p = 0;
            _context5.n = 1;
            return idb.open();
          case 1:
            db = _context5.v;
            return _context5.a(2, new Promise(function (resolve, reject) {
              var tx = db.transaction(STORE_NAME, 'readwrite');
              tx.objectStore(STORE_NAME)["delete"](DATA_KEY);
              tx.objectStore(STORE_NAME)["delete"](SALES_HANDLE_KEY);
              tx.objectStore(STORE_NAME)["delete"](TARGET_HANDLE_KEY);
              tx.objectStore(STORE_NAME)["delete"](AUTO_SYNC_KEY);
              tx.oncomplete = function () {
                return resolve(true);
              };
              tx.onerror = function () {
                return reject(tx.error || new Error('ไม่สามารถล้างข้อมูลได้'));
              };
            }));
          case 2:
            _context5.p = 2;
            _t3 = _context5.v;
            console.error(_t3);
            return _context5.a(2, false);
        }
      }, _callee5, null, [[0, 2]]);
    }));
    function clear() {
      return _clear.apply(this, arguments);
    }
    return clear;
  }()
};
var formatValue = function formatValue(value, metric, unit) {
  var finalValue = value;
  if (metric === 'value') {
    if (unit === 'thousand') finalValue = value / 1000;
    return new Intl.NumberFormat('th-TH', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(finalValue);
  } else if (metric === 'qty') {
    return new Intl.NumberFormat('th-TH', {
      style: 'decimal',
      maximumFractionDigits: 0
    }).format(value);
  } else if (metric === 'ton') {
    return new Intl.NumberFormat('th-TH', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }
  return value;
};
var getUnitLabel = function getUnitLabel(metric, unit) {
  if (metric === 'value') return unit === 'thousand' ? 'พันบาท' : 'บาท';
  if (metric === 'qty') return 'ชิ้น';
  if (metric === 'ton') return 'ตัน';
  return '';
};
var getDistrictSortIndex = function getDistrictSortIndex(name) {
  var n = String(name).toLowerCase().trim();
  var idx = DISTRICT_ORDER.findIndex(function (d) {
    return n === d.toLowerCase();
  });
  if (idx !== -1) return idx;
  if (n.includes('van sales ne') || n.includes('vansales ne') || n.includes('vansale ne')) return DISTRICT_ORDER.findIndex(function (d) {
    return d === 'Van Sales NE';
  });
  return 999;
};

// --- Logic Updated Here for Target Region Mapping ---
var getRegionFromDistrict = function getRegionFromDistrict(districtName) {
  var d = String(districtName).trim();
  var dLower = d.toLowerCase();

  // 1. NE.3/1 - 3/8 -> Northeast
  if (dLower.includes('ne.3')) return 'Northeast';

  // 2. Van Sales -> Van Sales NE
  if (dLower.includes('van sales ne') || dLower.includes('vansales ne') || dLower.includes('vansale ne') || dLower.includes('cash vansale')) {
    return 'Van Sales NE';
  }

  // 3. Laos -> CLM
  if (dLower.includes('laos')) return 'CLM';
  return '-';
};
var normalizeYearLabel = function normalizeYearLabel(yearValue) {
  var yearNum = Number(yearValue);
  if (!Number.isFinite(yearNum)) return String(yearValue || '').trim();
  if (yearNum < 100) return String(yearNum + 2500);
  if (yearNum >= 1900 && yearNum < 2400) return String(yearNum + 543);
  return String(yearNum);
};
var isReasonableYearLabel = function isReasonableYearLabel(yearValue) {
  var yearNum = Number(yearValue);
  if (!Number.isFinite(yearNum)) return true;
  var currentThaiYear = Number(normalizeYearLabel(new Date().getFullYear()));
  return yearNum >= currentThaiYear - 5 && yearNum <= currentThaiYear + 5;
};
var toCEYear = function toCEYear(yearLabel) {
  var yearNum = Number(yearLabel);
  if (!Number.isFinite(yearNum)) return null;
  if (yearNum >= 2400) return yearNum - 543;
  if (yearNum >= 1900) return yearNum;
  if (yearNum < 100) return 2000 + yearNum;
  return yearNum;
};
var sortYearLabels = function sortYearLabels(a, b) {
  var aNum = Number(a);
  var bNum = Number(b);
  if (Number.isFinite(aNum) && Number.isFinite(bNum)) return aNum - bNum;
  return String(a).localeCompare(String(b), 'th');
};
var extractYearLabelFromText = function extractYearLabelFromText(text) {
  var matches = String(text || '').match(/(25\d{2}|20\d{2}|\d{2})/g);
  if (!matches || matches.length === 0) return '';
  return normalizeYearLabel(matches[matches.length - 1]);
};
var parseHeaderToType = function parseHeaderToType(header) {
  if (header === undefined || header === null) return null;
  var str = String(header).trim();
  if (!str) return null;
  var lowerStr = str.toLowerCase();
  var thMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  var enMonths = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  for (var i = 0; i < thMonths.length; i++) {
    if (str.includes(thMonths[i])) return {
      type: 'month',
      value: i
    };
  }
  for (var _i = 0; _i < enMonths.length; _i++) {
    if (lowerStr.includes(enMonths[_i])) return {
      type: 'month',
      value: _i
    };
  }
  var directYear = lowerStr.match(/^(25\d{2}|20\d{2})$/);
  if (directYear) return {
    type: 'year',
    value: normalizeYearLabel(directYear[1])
  };
  var prefixedYear = lowerStr.match(/^ปี\s*(25\d{2}|20\d{2}|\d{2})$/);
  if (prefixedYear) return {
    type: 'year',
    value: normalizeYearLabel(prefixedYear[1])
  };
  var shortYear = lowerStr.match(/^(\d{2})$/);
  if (shortYear) return {
    type: 'year',
    value: normalizeYearLabel(shortYear[1])
  };
  return null;
};
var normalizeDimensionValue = function normalizeDimensionValue(value) {
  var raw = String(value !== null && value !== void 0 ? value : '').trim();
  var lower = raw.toLowerCase();
  if (!raw || lower === '(all)' || lower === '(blank)' || lower === '#n/a') return '-';
  return raw;
};
var normalizeOptionKey = function normalizeOptionKey(value) {
  return String(value !== null && value !== void 0 ? value : '').trim().normalize('NFKC').replace(/\s+/g, ' ').toLowerCase();
};
var sanitizeSalesGuideWeights = function sanitizeSalesGuideWeights(weights) {
  var source = weights || {};
  var month1 = Number(source.month1);
  var month2 = Number(source.month2);
  var month3 = Number(source.month3);
  var next = {
    month1: Number.isFinite(month1) && month1 >= 0 ? month1 : DEFAULT_SALES_GUIDE_WEIGHTS.month1,
    month2: Number.isFinite(month2) && month2 >= 0 ? month2 : DEFAULT_SALES_GUIDE_WEIGHTS.month2,
    month3: Number.isFinite(month3) && month3 >= 0 ? month3 : DEFAULT_SALES_GUIDE_WEIGHTS.month3
  };
  if (next.month1 + next.month2 + next.month3 <= 0) return _objectSpread({}, DEFAULT_SALES_GUIDE_WEIGHTS);
  return next;
};
var getNormalizedSalesGuideWeights = function getNormalizedSalesGuideWeights(weights) {
  var safe = sanitizeSalesGuideWeights(weights);
  var total = safe.month1 + safe.month2 + safe.month3;
  if (total <= 0) return {
    month1: 0.5,
    month2: 0.3,
    month3: 0.2
  };
  return {
    month1: safe.month1 / total,
    month2: safe.month2 / total,
    month3: safe.month3 / total
  };
};
var buildSalesGuideWeightSummaryLabel = function buildSalesGuideWeightSummaryLabel(weights) {
  var normalized = getNormalizedSalesGuideWeights(weights);
  return "".concat((normalized.month1 * 100).toFixed(0), "% / ").concat((normalized.month2 * 100).toFixed(0), "% / ").concat((normalized.month3 * 100).toFixed(0), "%");
};
var shouldExcludeSalesGuideRow = function shouldExcludeSalesGuideRow(groupName, brandName) {
  var groupKey = normalizeOptionKey(groupName);
  var brandKey = normalizeOptionKey(brandName);
  return SALES_GUIDE_EXCLUDED_GROUPS.some(function (label) {
    var key = normalizeOptionKey(label);
    return key && (groupKey === key || brandKey === key);
  });
};
var buildSparklinePoints = function buildSparklinePoints(values, width, height) {
  var padding = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 3;
  var safeValues = (values || []).map(function (value) {
    return Number(value || 0);
  });
  if (safeValues.length === 0) return [];
  var minValue = Math.min.apply(Math, _toConsumableArray(safeValues));
  var maxValue = Math.max.apply(Math, _toConsumableArray(safeValues));
  var usableWidth = width - padding * 2;
  var usableHeight = height - padding * 2;
  return safeValues.map(function (value, index) {
    var x = safeValues.length === 1 ? width / 2 : padding + usableWidth / (safeValues.length - 1) * index;
    var y = void 0;
    if (maxValue === minValue) {
      y = height / 2;
    } else {
      y = height - padding - (value - minValue) / (maxValue - minValue) * usableHeight;
    }
    return {
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      value: value
    };
  });
};
var buildUniqueDimensionOptions = function buildUniqueDimensionOptions() {
  var values = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
  var byKey = {};
  (values || []).forEach(function (value) {
    var label = normalizeDimensionValue(value);
    var key = normalizeOptionKey(label);
    if (!key) return;
    if (!byKey[key]) byKey[key] = label;
  });
  return Object.values(byKey).sort(function (a, b) {
    return a.localeCompare(b, 'th');
  });
};
var areStringArraysEqual = function areStringArraysEqual() {
  var left = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
  var right = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
  return left.length === right.length && left.every(function (value, index) {
    return value === right[index];
  });
};
var parseCvDisplayParts = function parseCvDisplayParts(value) {
  var raw = normalizeDimensionValue(value);
  if (raw === '-') return {
    code: '',
    name: '-'
  };
  var compact = raw.replace(/\s+/g, ' ').trim();
  var leadingCodeMatch = compact.match(/^(\d{3,})\s*(?:[-:|/\\]+)?\s*(.*)$/);
  if (leadingCodeMatch) {
    var code = String(leadingCodeMatch[1] || '').trim();
    var name = String(leadingCodeMatch[2] || '').replace(/^[\s\-:|/\\]+/, '').trim();
    return {
      code: code,
      name: name
    };
  }
  var embeddedCodeMatch = compact.match(/\b(\d{3,})\b/);
  if (embeddedCodeMatch) {
    var _code = String(embeddedCodeMatch[1] || '').trim();
    var _name = compact.replace(_code, '').replace(/^[\s\-:|/\\]+/, '').replace(/[\s\-:|/\\]+$/, '').trim();
    return {
      code: _code,
      name: _name
    };
  }
  return {
    code: '',
    name: compact
  };
};
var formatCvFilterLabel = function formatCvFilterLabel(value) {
  var parts = parseCvDisplayParts(value);
  if (parts.code && parts.name) return "".concat(parts.code, " | ").concat(parts.name);
  return parts.code || parts.name || '-';
};
var formatRepeatGapMonthLabel = function formatRepeatGapMonthLabel(value) {
  var numeric = Number(value);
  return Number.isFinite(numeric) ? "".concat(numeric, " \u0E40\u0E14\u0E37\u0E2D\u0E19") : String(value || '-');
};
var matchesRepeatGapFilters = function matchesRepeatGapFilters(item) {
  var activeFilters = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var ignoreKey = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
  if (!item || _typeof(item) !== 'object') return false;
  if (ignoreKey !== 'cv' && Array.isArray(activeFilters.cv) && activeFilters.cv.length > 0 && !activeFilters.cv.includes(item.cv)) return false;
  if (ignoreKey !== 'group' && Array.isArray(activeFilters.group) && activeFilters.group.length > 0 && !activeFilters.group.includes(item.groupName)) return false;
  if (ignoreKey !== 'brand' && Array.isArray(activeFilters.brand) && activeFilters.brand.length > 0 && !activeFilters.brand.includes(item.brand)) return false;
  if (ignoreKey !== 'gapMonths' && Array.isArray(activeFilters.gapMonths) && activeFilters.gapMonths.length > 0 && !activeFilters.gapMonths.includes(String(item.monthsSinceLastOrder))) return false;
  if (ignoreKey !== 'size' && Array.isArray(activeFilters.size) && activeFilters.size.length > 0) {
    var sizeSet = new Set((item.breakdown || []).map(function (row) {
      return normalizeDimensionValue(row === null || row === void 0 ? void 0 : row.name);
    }));
    if (!activeFilters.size.some(function (size) {
      return sizeSet.has(size);
    })) return false;
  }
  return true;
};
var normalizeDistrictName = function normalizeDistrictName(district) {
  var raw = normalizeDimensionValue(district);
  if (raw === '-') return '-';
  var lower = raw.toLowerCase().replace(/\s+/g, ' ');
  if (lower.includes('van sales ne') || lower.includes('vansales ne') || lower.includes('vansale ne') || lower.includes('cash vansale')) return 'Van Sales NE';
  if (lower === 'northeast') return 'NORTHEAST';
  if (lower === 'laos') return 'Laos';
  return raw.replace(/\.$/, '');
};
var normalizeTargetDistrictFilterName = function normalizeTargetDistrictFilterName(district) {
  var raw = normalizeDimensionValue(district);
  if (raw === '-') return '-';
  var lower = raw.toLowerCase().replace(/\s+/g, ' ').trim();
  if (lower.includes('van sales northeast') || lower.includes('vansales northeast')) return 'Van Sales NE';
  if (lower.includes('van sales ne') || lower.includes('vansales ne') || lower.includes('vansale ne') || lower.includes('cash vansale')) return 'Van Sales NE';
  if (lower === 'northeast') return 'NORTHEAST';
  if (lower === 'laos') return 'Laos';
  return raw.replace(/\.$/, '');
};
var normalizeRegionName = function normalizeRegionName(region) {
  var district = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var raw = normalizeDimensionValue(region);
  var lower = raw.toLowerCase().replace(/\s+/g, ' ');
  var districtLower = String(district || '').toLowerCase();
  if (districtLower) {
    var fromDistrict = getRegionFromDistrict(districtLower);
    if (fromDistrict !== '-') return fromDistrict;
  }
  if (lower === 'clm' || lower === 'clm.') return 'CLM';
  if (lower === 'cash vansale' || lower.includes('vansales') || lower.includes('van sales')) return 'Van Sales NE';
  if (lower === 'northeast' || lower === 'north east') return 'Northeast';
  if (raw === '-') return '-';
  return raw.replace(/\.$/, '');
};
var parseNumericValue = function parseNumericValue(value) {
  if (value === undefined || value === null || value === '') return 0;
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  var cleaned = String(value).trim();
  if (!cleaned || cleaned === '-' || cleaned === '—') return 0;
  cleaned = cleaned.replace(/,/g, '');
  if (cleaned.startsWith('(') && cleaned.endsWith(')')) cleaned = "-".concat(cleaned.slice(1, -1));
  var parsed = parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
};
var buildCompositeKey = function buildCompositeKey(item, timeType, timeValue) {
  var keys = ['region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'];
  var dimensions = keys.map(function (k) {
    var _item$k;
    return String((_item$k = item[k]) !== null && _item$k !== void 0 ? _item$k : '-').trim();
  });
  return [].concat(_toConsumableArray(dimensions), [timeType, String(timeValue)]).join('||');
};
var columnLettersToIndex = function columnLettersToIndex(letters) {
  var chars = String(letters || '').trim().toUpperCase();
  var index = 0;
  for (var i = 0; i < chars.length; i++) {
    var code = chars.charCodeAt(i);
    if (code < 65 || code > 90) continue;
    index = index * 26 + (code - 64);
  }
  return index > 0 ? index - 1 : -1;
};
var getMonthIndexFromItem = function getMonthIndexFromItem(item) {
  if (item && Number.isFinite(Number(item.monthIndex))) return Number(item.monthIndex);
  var dateStr = String((item === null || item === void 0 ? void 0 : item.date) || '').trim();
  var m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return Number(m[2]) - 1;
  if (!dateStr) return null;
  var d = new Date(dateStr);
  return Number.isFinite(d.getTime()) ? d.getMonth() : null;
};
var getYearLabelFromItem = function getYearLabelFromItem(item) {
  var fallbackToCurrent = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  var direct = String((item === null || item === void 0 ? void 0 : item.year) || '').trim();
  if (direct) return normalizeYearLabel(direct);
  var dateStr = String((item === null || item === void 0 ? void 0 : item.date) || '').trim();
  var m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return normalizeYearLabel(m[1]);
  if (!dateStr) {
    return fallbackToCurrent ? normalizeYearLabel(new Date().getFullYear()) : '';
  }
  var d = new Date(dateStr);
  if (!Number.isFinite(d.getTime())) return fallbackToCurrent ? normalizeYearLabel(new Date().getFullYear()) : '';
  return normalizeYearLabel(d.getFullYear());
};
var getMonthSerialFromItem = function getMonthSerialFromItem(item) {
  var monthIndex = getMonthIndexFromItem(item);
  var yearLabel = getYearLabelFromItem(item, false);
  var ceYear = toCEYear(yearLabel);
  if (!Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 11 || !Number.isFinite(ceYear)) return null;
  return ceYear * 12 + monthIndex;
};
var formatMonthSerialLabel = function formatMonthSerialLabel(serial) {
  var numeric = Number(serial);
  if (!Number.isFinite(numeric)) return '-';
  var ceYear = Math.floor(numeric / 12);
  var monthIndex = numeric % 12;
  if (monthIndex < 0 || monthIndex > 11) return '-';
  return "".concat(THAI_MONTHS[monthIndex], " ").concat(normalizeYearLabel(ceYear));
};
var splitCSV = function splitCSV(str) {
  var result = [];
  var current = '';
  var inQuote = false;
  for (var i = 0; i < str.length; i++) {
    var _char = str[i];
    if (_char === '"') inQuote = !inQuote;else if (_char === ',' && !inQuote) {
      result.push(current);
      current = '';
    } else current += _char;
  }
  result.push(current);
  return result.map(function (s) {
    return s.trim().replace(/^"|"$/g, '').replace(/,/g, '');
  });
};

// --- UI Components (Icons, MultiSelect, etc.) ---
var Icon = function Icon(_ref) {
  var name = _ref.name,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 20 : _ref$size,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? "" : _ref$className;
  var icons = {
    Upload: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "17 8 12 3 7 8"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      x2: "12",
      y1: "3",
      y2: "15"
    })),
    Filter: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("polygon", {
      points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"
    })),
    TrendingUp: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("polyline", {
      points: "23 6 13.5 15.5 8.5 10.5 1 18"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "17 6 23 6 23 12"
    })),
    Box: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "3.27 6.96 12 12.01 20.73 6.96"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "12",
      x2: "12",
      y1: "22.08",
      y2: "12"
    })),
    DollarSign: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("line", {
      x1: "12",
      x2: "12",
      y1: "2",
      y2: "22"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
    })),
    RefreshCw: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M21 3v5h-5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8 16H3v5"
    })),
    FileText: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14 2v4a2 2 0 0 0 2 2h4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 9H8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 13H8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 17H8"
    })),
    ChevronDown: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "m6 9 6 6 6-6"
    })),
    ChevronUp: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "m18 15-6-6-6 6"
    })),
    Check: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("polyline", {
      points: "20 6 9 17 4 12"
    })),
    X: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 6 6 18"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m6 6 12 12"
    })),
    ArrowUpCircle: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m16 12-4-4-4 4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 16V8"
    })),
    ArrowDownCircle: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 8v8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m8 12 4 4 4-4"
    })),
    Store: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2 7h20"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"
    })),
    Search: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m21 21-4.3-4.3"
    })),
    Trash2: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "M3 6h18"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"
    })),
    Square: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("rect", {
      width: "18",
      height: "18",
      x: "3",
      y: "3",
      rx: "2",
      ry: "2"
    })),
    CheckSquare: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("rect", {
      width: "18",
      height: "18",
      x: "3",
      y: "3",
      rx: "2",
      ry: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m9 12 2 2 4-4"
    })),
    Info: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 16v-4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 8h.01"
    })),
    Loader: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: "animate-spin ".concat(className)
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21 12a9 9 0 1 1-6.219-8.56"
    })),
    Settings: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    })),
    Link: /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className
    }, /*#__PURE__*/React.createElement("path", {
      d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
    }))
  };
  return icons[name] || /*#__PURE__*/React.createElement("span", null);
};
var MultiSelect = function MultiSelect(_ref2) {
  var label = _ref2.label,
    options = _ref2.options,
    _ref2$selected = _ref2.selected,
    selected = _ref2$selected === void 0 ? [] : _ref2$selected,
    onChange = _ref2.onChange,
    _ref2$isWide = _ref2.isWide,
    isWide = _ref2$isWide === void 0 ? false : _ref2$isWide,
    _ref2$hideLabel = _ref2.hideLabel,
    hideLabel = _ref2$hideLabel === void 0 ? false : _ref2$hideLabel,
    formatOptionLabel = _ref2.formatOptionLabel,
    getSearchText = _ref2.getSearchText,
    _ref2$emptyText = _ref2.emptyText,
    emptyText = _ref2$emptyText === void 0 ? 'ทั้งหมด' : _ref2$emptyText,
    customSummaryText = _ref2.customSummaryText,
    _ref2$disabled = _ref2.disabled,
    disabled = _ref2$disabled === void 0 ? false : _ref2$disabled,
    _ref2$dropdownClassNa = _ref2.dropdownClassName,
    dropdownClassName = _ref2$dropdownClassNa === void 0 ? '' : _ref2$dropdownClassNa;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    isOpen = _useState2[0],
    setIsOpen = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    searchTerm = _useState4[0],
    setSearchTerm = _useState4[1];
  var _useState5 = useState('left'),
    _useState6 = _slicedToArray(_useState5, 2),
    dropdownPlacement = _useState6[0],
    setDropdownPlacement = _useState6[1];
  var _useState7 = useState(null),
    _useState8 = _slicedToArray(_useState7, 2),
    dropdownWidth = _useState8[0],
    setDropdownWidth = _useState8[1];
  var _useState9 = useState(320),
    _useState10 = _slicedToArray(_useState9, 2),
    dropdownMaxHeight = _useState10[0],
    setDropdownMaxHeight = _useState10[1];
  var dropdownRef = useRef(null);
  var buttonRef = useRef(null);
  var inputRef = useRef(null);
  var getOptionLabel = function getOptionLabel(option) {
    return typeof formatOptionLabel === 'function' ? formatOptionLabel(option) : String(option);
  };
  var getOptionSearchText = function getOptionSearchText(option) {
    if (typeof getSearchText === 'function') return String(getSearchText(option) || '').toLowerCase();
    return getOptionLabel(option).toLowerCase();
  };
  useEffect(function () {
    var handleClickOutside = function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return function () {
      return document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  useEffect(function () {
    if (!isOpen) setSearchTerm("");else if (inputRef.current) setTimeout(function () {
      return inputRef.current.focus();
    }, 100);
  }, [isOpen]);
  useEffect(function () {
    if (!isOpen) return;
    var updateDropdownLayout = function updateDropdownLayout() {
      if (!buttonRef.current || typeof window === 'undefined') return;
      var rect = buttonRef.current.getBoundingClientRect();
      var viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
      var viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
      var horizontalPadding = viewportWidth <= 480 ? 12 : viewportWidth <= 820 ? 16 : 20;
      var verticalPadding = 14;
      var maxWidth = Math.max(220, viewportWidth - horizontalPadding * 2);
      var preferredWidth = viewportWidth <= 820 ? maxWidth : Math.max(rect.width, isWide ? rect.width : Math.min(420, Math.max(320, rect.width + 120)));
      var nextWidth = Math.min(preferredWidth, maxWidth);
      var shouldAlignRight = rect.left + nextWidth > viewportWidth - horizontalPadding && rect.right - nextWidth >= horizontalPadding;
      var nextTop = rect.bottom + 8;
      var availableHeight = Math.max(180, viewportHeight - nextTop - verticalPadding);
      setDropdownPlacement(shouldAlignRight ? 'right' : 'left');
      setDropdownWidth(nextWidth);
      setDropdownMaxHeight(Math.min(availableHeight, viewportWidth <= 820 ? 360 : 420));
    };
    updateDropdownLayout();
    window.addEventListener('resize', updateDropdownLayout);
    window.addEventListener('orientationchange', updateDropdownLayout);
    return function () {
      window.removeEventListener('resize', updateDropdownLayout);
      window.removeEventListener('orientationchange', updateDropdownLayout);
    };
  }, [isOpen, isWide]);
  useEffect(function () {
    if (disabled && isOpen) setIsOpen(false);
  }, [disabled, isOpen]);
  var handleToggle = function handleToggle(option) {
    if (disabled) return;
    var newSelected;
    if (selected.includes(option)) newSelected = selected.filter(function (item) {
      return item !== option;
    });else newSelected = [].concat(_toConsumableArray(selected), [option]);
    onChange(newSelected);
  };
  var filteredOptions = options.filter(function (opt) {
    return getOptionSearchText(opt).includes(searchTerm.toLowerCase());
  });
  var isAllSelected = filteredOptions.length > 0 && filteredOptions.every(function (opt) {
    return selected.includes(opt);
  });
  var handleSelectAll = function handleSelectAll() {
    if (isAllSelected) {
      var newSelected = selected.filter(function (item) {
        return !filteredOptions.includes(item);
      });
      onChange(newSelected);
    } else {
      var uniqueNewSelected = Array.from(new Set([].concat(_toConsumableArray(selected), _toConsumableArray(filteredOptions))));
      onChange(uniqueNewSelected);
    }
  };
  var summaryText = customSummaryText || (selected.length === 0 ? emptyText : "".concat(selected.length, " รายการ"));
  return /*#__PURE__*/React.createElement("div", {
    className: "relative ".concat(isWide ? 'col-span-2' : ''),
    ref: dropdownRef
  }, !hideLabel && /*#__PURE__*/React.createElement("label", {
    className: "block text-xs font-bold text-slate-700 mb-1"
  }, label), /*#__PURE__*/React.createElement("button", {
    ref: buttonRef,
    onClick: function onClick() {
      if (disabled) return;
      return setIsOpen(!isOpen);
    },
    disabled: disabled,
    className: "w-full text-left p-2 border rounded-lg text-sm flex justify-between items-center transition-colors bg-white ".concat(disabled ? 'opacity-70 cursor-not-allowed' : '').concat(isOpen ? ' border-blue-500 ring-1 ring-blue-100' : ' border-slate-300 hover:bg-slate-50')
  }, /*#__PURE__*/React.createElement("span", {
    className: "truncate ".concat(selected.length === 0 ? 'text-slate-400' : 'text-blue-700 font-medium')
  }, summaryText), /*#__PURE__*/React.createElement(Icon, {
    name: "ChevronDown",
    size: 14,
    className: "text-slate-400 transition-transform ".concat(isOpen ? 'rotate-180' : '')
  })), isOpen && /*#__PURE__*/React.createElement("div", {
    className: "absolute z-50 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden dropdown-content flex flex-col ".concat(dropdownClassName),
    style: {
      minWidth: '220px',
      width: dropdownWidth ? "".concat(dropdownWidth, "px") : isWide ? '100%' : 'min(420px, calc(100vw - 24px))',
      maxWidth: 'calc(100vw - 16px)',
      left: dropdownPlacement === 'left' ? 0 : 'auto',
      right: dropdownPlacement === 'right' ? 0 : 'auto',
      maxHeight: "".concat(dropdownMaxHeight, "px")
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-2 border-b border-slate-100 bg-slate-50 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative flex items-center mb-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute left-2.5 text-slate-400"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Search",
    size: 12
  })), /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: "text",
    placeholder: "ค้นหา...",
    className: "w-full pl-8 pr-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:border-blue-500",
    value: searchTerm,
    onChange: function onChange(e) {
      return setSearchTerm(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    onClick: handleSelectAll,
    className: "flex items-center p-1.5 rounded cursor-pointer hover:bg-blue-100 text-sm font-semibold text-blue-800 transition-colors"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mr-2 text-blue-600"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: isAllSelected ? "CheckSquare" : "Square",
    size: 16
  })), isAllSelected ? "ไม่เลือกทั้งหมด" : "เลือกทั้งหมด")), /*#__PURE__*/React.createElement("div", {
    className: "overflow-y-auto custom-scrollbar",
    style: {
      maxHeight: 'min(52vh, 320px)',
      WebkitOverflowScrolling: 'touch',
      touchAction: 'pan-y',
      overscrollBehavior: 'contain'
    }
  }, filteredOptions.length > 0 ? filteredOptions.map(function (opt) {
    return /*#__PURE__*/React.createElement("div", {
      key: opt,
      onClick: function onClick() {
        return handleToggle(opt);
      },
      className: "flex items-start p-2 hover:bg-blue-50 cursor-pointer text-sm border-b border-slate-50 last:border-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "mt-0.5 w-4 h-4 mr-2 border rounded flex-shrink-0 flex items-center justify-center transition-colors ".concat(selected.includes(opt) ? 'bg-blue-600 border-blue-600' : 'border-slate-300 bg-white')
    }, selected.includes(opt) && /*#__PURE__*/React.createElement(Icon, {
      name: "Check",
      size: 10,
      className: "text-white"
    })), /*#__PURE__*/React.createElement("span", {
      className: "min-w-0 flex-1 ".concat(selected.includes(opt) ? 'text-blue-800 font-medium' : 'text-slate-700'),
      style: {
        whiteSpace: 'normal',
        lineHeight: '1.35',
        overflowWrap: 'anywhere',
        wordBreak: 'break-word'
      }
    }, getOptionLabel(opt)));
  }) : /*#__PURE__*/React.createElement("div", {
    className: "p-3 text-center text-slate-400 text-xs"
  }, "ไม่พบข้อมูล"))));
};

var ExpandableBrandItem = function ExpandableBrandItem(_ref3) {
  var brand = _ref3.brand,
    index = _ref3.index,
    metric = _ref3.metric,
    unit = _ref3.unit;
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    isExpanded = _useState6[0],
    setIsExpanded = _useState6[1];
  return /*#__PURE__*/React.createElement("div", {
    className: "border border-slate-200 rounded-lg overflow-hidden transition-all duration-200 hover:shadow-sm shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 justify-between p-3 cursor-pointer ".concat(isExpanded ? 'bg-blue-50' : 'bg-white hover:bg-slate-50'),
    onClick: function onClick() {
      return setIsExpanded(!isExpanded);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 flex-1 min-w-0 overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ".concat(index < 3 ? 'bg-yellow-400' : 'bg-slate-400')
  }, index + 1), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col overflow-hidden"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-700 truncate text-sm"
  }, brand.name), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full bg-blue-500 rounded-full",
    style: {
      width: '100%'
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-500"
  }, formatValue(brand.value, metric, unit))))), /*#__PURE__*/React.createElement("div", {
    className: "shrink-0 text-right",
    style: {
      minWidth: '92px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-base font-bold text-blue-600 whitespace-nowrap"
  }, formatValue(brand.avgValue || 0, metric, unit))), /*#__PURE__*/React.createElement(Icon, {
    name: isExpanded ? "ChevronUp" : "ChevronDown",
    size: 16,
    className: "text-slate-400"
  })), isExpanded && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 p-3 border-t border-blue-100 fade-in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-semibold text-slate-500 mb-2 px-2 border-b border-slate-200 pb-1",
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(160px,1.4fr) minmax(96px,0.9fr) minmax(118px,1fr)',
      columnGap: '0.75rem',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "leading-tight text-[11px]",
    style: {
      whiteSpace: 'nowrap'
    }
  }, "\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32 (", brand.breakdown.length, ")"), /*#__PURE__*/React.createElement("span", {
    className: "text-center text-blue-600"
  }, "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22"), /*#__PURE__*/React.createElement("span", {
    className: "text-right leading-tight"
  }, getUnitLabel(metric, unit), " (\u0E2A\u0E31\u0E14\u0E2A\u0E48\u0E27\u0E19)")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-1.5 max-h-60 overflow-y-auto custom-scrollbar pr-1"
  }, brand.breakdown.map(function (size, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "text-xs px-2 py-1 bg-white rounded border border-slate-100",
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(160px,1.4fr) minmax(96px,0.9fr) minmax(118px,1fr)',
        columnGap: '0.75rem',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-slate-700 font-medium pr-2 leading-tight",
      title: size.name,
      style: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, size.name), /*#__PURE__*/React.createElement("span", {
      className: "text-center text-blue-600 font-bold leading-tight"
    }, formatValue(size.avgValue || 0, metric, unit)), /*#__PURE__*/React.createElement("span", {
      className: "text-slate-600 shrink-0 text-right leading-tight"
    }, /*#__PURE__*/React.createElement("span", {
      className: "block"
    }, formatValue(size.value, metric, unit)), /*#__PURE__*/React.createElement("span", {
      className: "block text-blue-500 font-mono text-[11px]"
    }, "(", (size.percent * 100).toFixed(1), "%)")));
  }))));
};
var ExpandableBrandList = function ExpandableBrandList(_ref4) {
  var data = _ref4.data,
    metric = _ref4.metric,
    unit = _ref4.unit;
  return /*#__PURE__*/React.createElement("div", {
    className: "overflow-y-auto custom-scrollbar border rounded-lg p-2 bg-white flex flex-col gap-2",
    style: {
      minHeight: '31rem',
      maxHeight: '31rem'
    }
  }, data.map(function (brand, index) {
    return /*#__PURE__*/React.createElement(ExpandableBrandItem, {
      key: index,
      brand: brand,
      index: index,
      metric: metric,
      unit: unit
    });
  }));
};
var getRepeatGapMetricValue = function getRepeatGapMetricValue(item, metric) {
  if (!item) return 0;
  if (metric === 'qty') return Number(item.latestQty !== undefined ? item.latestQty : item.qty || item.value || 0);
  if (metric === 'ton') return Number(item.latestTon !== undefined ? item.latestTon : item.ton || item.value || 0);
  return Number(item.latestSales !== undefined ? item.latestSales : item.sales || item.value || 0);
};
var RepeatPurchaseGapSizeRow = function RepeatPurchaseGapSizeRow(_ref5) {
  var sizeRow = _ref5.sizeRow,
    metric = _ref5.metric,
    unit = _ref5.unit,
    latestMetricValue = _ref5.latestMetricValue;
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    isExpanded = _useState8[0],
    setIsExpanded = _useState8[1];
  var sizeValue = getRepeatGapMetricValue(sizeRow, metric);
  var skuRows = (sizeRow.skus || []).map(function (skuRow) {
    return _objectSpread(_objectSpread({}, skuRow), {}, {
      value: getRepeatGapMetricValue(skuRow, metric)
    });
  }).filter(function (skuRow) {
    return skuRow.value > 0;
  }).sort(function (a, b) {
    if (b.value !== a.value) return b.value - a.value;
    return b.monthsSinceLastOrder - a.monthsSinceLastOrder;
  });
  var hasSkus = skuRows.length > 0;
  var toggleNode = hasSkus ? /*#__PURE__*/React.createElement(Icon, {
    name: isExpanded ? "ChevronUp" : "ChevronDown",
    size: 12,
    className: "text-slate-400 justify-self-end self-center"
  }) : /*#__PURE__*/React.createElement("span", null);
  var headerNode = /*#__PURE__*/React.createElement("div", {
    className: "text-xs ".concat(hasSkus ? 'cursor-pointer hover:bg-slate-50' : ''),
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) auto auto 18px',
      gap: '0.5rem',
      alignItems: 'center',
      padding: '0.45rem 0.6rem'
    },
    onClick: hasSkus ? function () {
      return setIsExpanded(!isExpanded);
    } : undefined
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-700 font-medium truncate",
    style: {
      lineHeight: '1.1'
    },
    title: sizeRow.name
  }, sizeRow.name)), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-600 text-right whitespace-nowrap",
    style: {
      lineHeight: '1.1'
    }
  }, formatValue(sizeValue, metric, unit), /*#__PURE__*/React.createElement("span", {
    className: "text-blue-500 ml-1 font-mono"
  }, "(", latestMetricValue > 0 ? (sizeValue / latestMetricValue * 100).toFixed(1) : '0.0', "%)")), /*#__PURE__*/React.createElement("span", {
    className: "text-amber-700 font-medium text-right whitespace-nowrap",
    style: {
      lineHeight: '1.1'
    }
  }, formatRepeatGapMonthLabel(sizeRow.monthsSinceLastOrder)), toggleNode);
  var detailNode = hasSkus && isExpanded ? /*#__PURE__*/React.createElement("div", {
    className: "border-t border-slate-100 px-2 py-2 bg-slate-50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] font-semibold text-slate-500 uppercase pb-1 border-b border-slate-200",
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) auto auto',
      gap: '0.5rem',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32"), /*#__PURE__*/React.createElement("span", {
    className: "text-right"
  }, "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22"), /*#__PURE__*/React.createElement("span", {
    className: "text-right"
  }, "\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32")), /*#__PURE__*/React.createElement("div", {
    className: "max-h-44 overflow-y-auto custom-scrollbar pr-1 mt-1"
  }, skuRows.map(function (skuRow, idx) {
    var skuLabel = skuRow.lastOrderLabel && skuRow.lastOrderLabel !== '-' ? "".concat(skuRow.name, " \u00B7 \u0E0B\u0E37\u0E49\u0E2D\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 ").concat(skuRow.lastOrderLabel) : skuRow.name;
    return /*#__PURE__*/React.createElement("div", {
      key: "".concat(skuRow.name, "-").concat(idx),
      className: "text-[11px] rounded border border-slate-100 bg-white mt-1 first:mt-0",
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) auto auto',
        gap: '0.5rem',
        alignItems: 'center',
        padding: '0.4rem 0.55rem'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "min-w-0",
      title: skuLabel
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-slate-700 leading-tight truncate",
      style: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, skuLabel)), /*#__PURE__*/React.createElement("span", {
      className: "text-right text-blue-700 font-semibold whitespace-nowrap"
    }, formatValue(skuRow.value, metric, unit)), /*#__PURE__*/React.createElement("span", {
      className: "text-right text-amber-700 font-medium whitespace-nowrap"
    }, formatRepeatGapMonthLabel(skuRow.monthsSinceLastOrder)));
  }))) : null;
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded border border-slate-100 bg-white"
  }, headerNode, detailNode);
};
var RepeatPurchaseGapItem = function RepeatPurchaseGapItem(_ref5) {
  var item = _ref5.item,
    index = _ref5.index,
    metric = _ref5.metric,
    unit = _ref5.unit;
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    isExpanded = _useState8[0],
    setIsExpanded = _useState8[1];
  var cvParts = parseCvDisplayParts(item.cv);
  var cvDisplayLabel = formatCvFilterLabel(item.cv);
  var latestMetricValue = getRepeatGapMetricValue(item, metric);
  var breakdownMetricRows = (item.breakdown || []).map(function (row) {
    return _objectSpread(_objectSpread({}, row), {}, {
      value: getRepeatGapMetricValue(row, metric)
    });
  }).filter(function (row) {
    return row.value > 0;
  }).sort(function (a, b) {
    return b.value - a.value;
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "border-b border-slate-100 last:border-b-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)_minmax(0,1fr)_auto_auto_18px] gap-2 items-start px-3 py-2.5 text-xs cursor-pointer ".concat(isExpanded ? 'bg-blue-50' : 'bg-white hover:bg-slate-50'),
    onClick: function onClick() {
      return setIsExpanded(!isExpanded);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start gap-2 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 ".concat(index < 3 ? 'bg-blue-500' : 'bg-slate-400')
  }, index + 1), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 flex-1",
    title: cvDisplayLabel
  }, cvParts.code && /*#__PURE__*/React.createElement("div", {
    className: "text-[9px] font-semibold leading-tight text-blue-700"
  }, cvParts.code), (cvParts.name || !cvParts.code) && /*#__PURE__*/React.createElement("div", {
    className: "text-slate-700 leading-tight ".concat(cvParts.code ? 'text-[10px] font-medium mt-0.5' : 'text-[11px] font-semibold'),
    style: {
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, cvParts.name || cvDisplayLabel))), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-slate-600 leading-tight min-w-0",
    title: item.groupName,
    style: {
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, item.groupName), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-slate-600 leading-tight min-w-0",
    title: item.brand,
    style: {
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, item.brand), /*#__PURE__*/React.createElement("span", {
    className: "text-right font-semibold text-blue-700 whitespace-nowrap self-center"
  }, formatValue(latestMetricValue, metric, unit)), /*#__PURE__*/React.createElement("span", {
    className: "text-right text-amber-700 font-semibold whitespace-nowrap self-center"
  }, item.monthsSinceLastOrder, " \u0E40\u0E14\u0E37\u0E2D\u0E19"), /*#__PURE__*/React.createElement(Icon, {
    name: isExpanded ? "ChevronUp" : "ChevronDown",
    size: 14,
    className: "text-slate-400 justify-self-end"
  })), isExpanded && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 px-3 py-3 border-t border-blue-100 fade-in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-2 pb-1 border-b border-slate-200"
  }, /*#__PURE__*/React.createElement("span", null, "\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32 (", breakdownMetricRows.length, ")"), /*#__PURE__*/React.createElement("span", null, "\u0E22\u0E2D\u0E14\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 (", getUnitLabel(metric, unit), ")")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-1.5 max-h-56 overflow-y-auto custom-scrollbar pr-1"
  }, breakdownMetricRows.map(function (size, idx) {
    return /*#__PURE__*/React.createElement(RepeatPurchaseGapSizeRow, {
      key: "".concat(size.name, "-").concat(idx),
      sizeRow: size,
      metric: metric,
      unit: unit,
      latestMetricValue: latestMetricValue
    });
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500 mt-2"
  }, "\u0E22\u0E2D\u0E14\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E04\u0E23\u0E31\u0E49\u0E07\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14: ", /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-700"
  }, item.lastOrderLabel))));
};
var RepeatPurchaseGapList = function RepeatPurchaseGapList(_ref6) {
  var data = _ref6.data,
    metric = _ref6.metric,
    unit = _ref6.unit;
  if (!data || data.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "flex-1 min-h-0 border rounded-lg bg-white px-4 py-5 text-sm text-slate-500 flex items-center justify-center text-center"
    }, "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E02\u0E32\u0E14\u0E01\u0E32\u0E23\u0E0B\u0E37\u0E49\u0E2D\u0E0B\u0E49\u0E33\u0E43\u0E19\u0E0A\u0E48\u0E27\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E22\u0E49\u0E2D\u0E19\u0E2B\u0E25\u0E31\u0E07 12 \u0E40\u0E14\u0E37\u0E2D\u0E19");
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "repeat-gap-list-shell flex-1 min-h-0 custom-scrollbar border rounded-lg bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "repeat-gap-list-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sticky top-0 z-10 grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)_minmax(0,1fr)_auto_auto_18px] gap-2 px-3 py-2 text-[11px] font-semibold text-slate-500 uppercase bg-slate-50 border-b border-slate-200"
  }, /*#__PURE__*/React.createElement("span", null, "CV \u0E25\u0E39\u0E01\u0E04\u0E49\u0E32"), /*#__PURE__*/React.createElement("span", null, "\u0E01\u0E25\u0E38\u0E48\u0E21"), /*#__PURE__*/React.createElement("span", null, "\u0E41\u0E1A\u0E23\u0E19\u0E14\u0E4C"), /*#__PURE__*/React.createElement("span", {
    className: "text-right"
  }, "\u0E22\u0E2D\u0E14\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14 (", getUnitLabel(metric, unit), ")"), /*#__PURE__*/React.createElement("span", {
    className: "text-right"
  }, "\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32"), /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("div", null, data.map(function (item, index) {
    return /*#__PURE__*/React.createElement(RepeatPurchaseGapItem, {
      key: "".concat(item.cv, "-").concat(item.groupName, "-").concat(item.brand, "-").concat(index),
      item: item,
      index: index,
      metric: metric,
      unit: unit
    });
  }))));
};
var SalesGuideSparkline = function SalesGuideSparkline(_ref7) {
  var values = _ref7.values;
  var width = 96;
  var height = 28;
  var points = buildSparklinePoints(values, width, height, 3);
  if (!points.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "h-[28px] flex items-center justify-center text-[10px] text-slate-300",
      style: {
        width: "96px"
      }
    }, "-");
  }
  var polylinePoints = points.map(function (point) {
    return "".concat(point.x, ",").concat(point.y);
  }).join(' ');
  return /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    viewBox: "0 0 ".concat(width, " ").concat(height),
    className: "overflow-visible"
  }, /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: "#10b981",
    strokeWidth: "2",
    points: polylinePoints,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), points.map(function (point, index) {
    return /*#__PURE__*/React.createElement("circle", {
      key: "spark-".concat(index),
      cx: point.x,
      cy: point.y,
      r: index === points.length - 1 ? 3 : 2.2,
      fill: index === points.length - 1 ? "#2563eb" : "#10b981"
    });
  }));
};
var SalesGuideItem = function SalesGuideItem(_ref8) {
  var item = _ref8.item,
    index = _ref8.index,
    metric = _ref8.metric,
    unit = _ref8.unit,
    weightSummaryLabel = _ref8.weightSummaryLabel;
  var _useState9 = useState(false),
    _useState10 = _slicedToArray(_useState9, 2),
    isExpanded = _useState10[0],
    setIsExpanded = _useState10[1];
  var cvParts = parseCvDisplayParts(item.cv);
  var cvDisplayLabel = formatCvFilterLabel(item.cv);
  var breakdownRows = (item.breakdown || []).filter(function (row) {
    return Number(row.recommendedUplift || 0) > 0;
  }).sort(function (a, b) {
    return Number(b.recommendedUplift || 0) - Number(a.recommendedUplift || 0);
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "border-b border-slate-100 last:border-b-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid gap-2 items-start px-3 py-2.5 text-xs cursor-pointer ".concat(isExpanded ? 'bg-emerald-50/70' : 'bg-white hover:bg-slate-50'),
    style: {
      gridTemplateColumns: 'minmax(0,1fr) 88px 128px 18px'
    },
    onClick: function onClick() {
      return setIsExpanded(!isExpanded);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start gap-2 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0",
    style: {
      backgroundColor: index < 3 ? '#10b981' : '#94a3b8'
    }
  }, index + 1), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 flex-1",
    title: cvDisplayLabel
  }, cvParts.code && /*#__PURE__*/React.createElement("div", {
    className: "text-[9px] font-semibold leading-tight text-blue-700"
  }, cvParts.code), /*#__PURE__*/React.createElement("div", {
    className: "text-slate-700 leading-tight ".concat(cvParts.code ? 'text-[10px] font-medium mt-0.5' : 'text-[11px] font-semibold'),
    style: {
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, cvParts.name || cvDisplayLabel), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 flex flex-wrap items-center gap-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center rounded-full bg-emerald-100 text-emerald-700 px-1.5 py-0.5 text-[9px] font-semibold"
  }, "\u0E15\u0E31\u0E49\u0E07\u0E15\u0E49\u0E19\u0E16\u0E48\u0E27\u0E07\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01"), /*#__PURE__*/React.createElement("span", {
    className: "text-[9px] font-semibold text-slate-500"
  }, formatValue(item.weightedExpectedSales || 0, metric, unit))))), /*#__PURE__*/React.createElement("div", {
    className: "self-center justify-self-center",
      style: {
        width: "96px"
      }
  }, /*#__PURE__*/React.createElement(SalesGuideSparkline, {
    values: item.trendValues
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-right text-emerald-700 font-bold whitespace-nowrap self-center"
  }, formatValue(item.recommendedUplift, metric, unit)), /*#__PURE__*/React.createElement(Icon, {
    name: isExpanded ? "ChevronUp" : "ChevronDown",
    size: 14,
    className: "text-slate-400 justify-self-end"
  })), isExpanded && /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-50 px-3 py-3 border-t border-emerald-100 fade-in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid gap-2 text-[11px] font-semibold text-slate-500 mb-2 pb-1 border-b border-slate-200",
    style: {
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) 88px 128px'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\u0E01\u0E25\u0E38\u0E48\u0E21"), /*#__PURE__*/React.createElement("span", null, "\u0E41\u0E1A\u0E23\u0E19\u0E14\u0E4C"), /*#__PURE__*/React.createElement("span", {
    className: "text-center"
  }, "\u0E41\u0E19\u0E27\u0E42\u0E19\u0E49\u0E21"), /*#__PURE__*/React.createElement("span", {
    className: "text-right"
  }, "\u0E22\u0E2D\u0E14\u0E04\u0E32\u0E14\u0E2B\u0E27\u0E31\u0E07\u0E44\u0E14\u0E49\u0E40\u0E1E\u0E34\u0E48\u0E21")), breakdownRows.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] text-slate-500"
  }, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E1Aรายละเอียดที่ใช้คำนวณ") : /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-1.5 max-h-56 overflow-y-auto custom-scrollbar pr-1"
  }, breakdownRows.map(function (row, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: "".concat(row.groupName, "-").concat(row.brand, "-").concat(idx),
      className: "grid gap-2 items-start text-xs px-2 py-1 bg-white rounded border border-slate-100",
      style: {
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) 88px 128px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-slate-700 leading-tight",
      title: row.groupName
    }, row.groupName), /*#__PURE__*/React.createElement("span", {
      className: "text-slate-600 leading-tight",
      title: row.brand
    }, row.brand), /*#__PURE__*/React.createElement("div", {
      className: "self-center justify-self-center",
      style: {
        width: "96px"
      }
    }, /*#__PURE__*/React.createElement(SalesGuideSparkline, {
      values: row.trendValues
    })), /*#__PURE__*/React.createElement("span", {
      className: "text-right text-rose-600 font-semibold whitespace-nowrap"
    }, formatValue(row.recommendedUplift, metric, unit)));
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500 mt-2"
  }, "\u0E04\u0E34\u0E14\u0E08\u0E32\u0E01\u0E22\u0E2D\u0E14\u0E22\u0E49\u0E2D\u0E19\u0E2B\u0E25\u0E31\u0E07 3 \u0E40\u0E14\u0E37\u0E2D\u0E19\u0E41\u0E1A\u0E1A\u0E16\u0E48\u0E27\u0E07\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01 ", weightSummaryLabel || '', " \u0E40\u0E17\u0E35\u0E22\u0E1A\u0E01\u0E31\u0E1A\u0E40\u0E14\u0E37\u0E2D\u0E19\u0E2D\u0E49\u0E32\u0E07\u0E2D\u0E34\u0E07")));
};
var SalesGuideList = function SalesGuideList(_ref9) {
  var data = _ref9.data,
    metric = _ref9.metric,
    unit = _ref9.unit,
    weightSummaryLabel = _ref9.weightSummaryLabel;
  if (!data || data.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "flex-1 min-h-0 border rounded-lg bg-white px-4 py-5 text-sm text-slate-500 flex items-center justify-center text-center"
    }, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E17\u0E35\u0E48\u0E21\u0E35\u0E42\u0E2D\u0E01\u0E32\u0E2A\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E43\u0E19 scope \u0E19\u0E35\u0E49");
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "sales-guide-list-shell flex-1 min-h-0 custom-scrollbar border rounded-lg bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sales-guide-list-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sticky top-0 z-10 grid gap-2 px-3 py-2 text-[11px] font-semibold text-slate-500 uppercase bg-slate-50 border-b border-slate-200",
    style: {
      gridTemplateColumns: 'minmax(0,1fr) 88px 128px 18px'
    }
  }, /*#__PURE__*/React.createElement("span", null, "CV \u0E25\u0E39\u0E01\u0E04\u0E49\u0E32"), /*#__PURE__*/React.createElement("span", {
    className: "text-center"
  }, "\u0E41\u0E19\u0E27\u0E42\u0E19\u0E49\u0E21"), /*#__PURE__*/React.createElement("span", {
    className: "text-right"
  }, "\u0E41\u0E19\u0E30\u0E19\u0E33\u0E42\u0E2D\u0E01\u0E32\u0E2A\u0E02\u0E32\u0E22 (", getUnitLabel(metric, unit), ")"), /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("div", null, data.map(function (item, index) {
    return /*#__PURE__*/React.createElement(SalesGuideItem, {
      key: "".concat(item.cv, "-").concat(index),
      item: item,
      index: index,
      metric: metric,
      unit: unit,
      weightSummaryLabel: weightSummaryLabel
    });
  }))));
};
var AIMessageBubble = function AIMessageBubble(props) {
  var role = props.role,
    text = props.text;
  var roleLabel = role === 'user' ? 'คุณ' : role === 'system' ? 'ระบบ' : 'AI';
  return /*#__PURE__*/React.createElement("div", {
    className: "ai-msg ".concat(role === 'user' ? 'user' : role === 'system' ? 'system' : 'assistant')
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-msg-label"
  }, roleLabel), text || '-');
};
var LoginScreen = function LoginScreen(props) {
  var username = props.username,
    onUsernameChange = props.onUsernameChange,
    password = props.password,
    onPasswordChange = props.onPasswordChange,
    onSubmit = props.onSubmit,
    onChangePasswordSubmit = props.onChangePasswordSubmit,
    onForgotPasswordSubmit = props.onForgotPasswordSubmit,
    isLoading = props.isLoading,
    errorMessage = props.errorMessage,
    noticeMessage = props.noticeMessage;
  var loginModeState = React.useState('login');
  var loginMode = loginModeState[0];
  var setLoginMode = loginModeState[1];
  var newPasswordState = React.useState('');
  var newPassword = newPasswordState[0];
  var setNewPassword = newPasswordState[1];
  var confirmPasswordState = React.useState('');
  var confirmPassword = confirmPasswordState[0];
  var setConfirmPassword = confirmPasswordState[1];
  var resetCodeState = React.useState('');
  var resetCode = resetCodeState[0];
  var setResetCode = resetCodeState[1];
  var switchLoginMode = function switchLoginMode(nextMode) {
    if (isLoading) return;
    setLoginMode(nextMode);
    setNewPassword('');
    setConfirmPassword('');
    setResetCode('');
    onPasswordChange('');
  };
  var handlePrimaryAction = function handlePrimaryAction() {
    if (isLoading) return;
    if (loginMode === 'change') {
      return (onChangePasswordSubmit || function () {})({
        username: username,
        currentPassword: password,
        newPassword: newPassword,
        confirmPassword: confirmPassword
      });
    }
    if (loginMode === 'forgot') {
      return (onForgotPasswordSubmit || function () {})({
        username: username,
        resetCode: resetCode,
        newPassword: newPassword,
        confirmPassword: confirmPassword
      });
    }
    return onSubmit();
  };
  var primaryLabel = loginMode === 'change' ? 'Change password' : loginMode === 'forgot' ? 'Reset password' : 'Sign in';
  var helpText = loginMode === 'change' ? 'Enter your current password, then set a new password.' : loginMode === 'forgot' ? 'Enter the reset code from your admin, then set a new password.' : '';
  var loginCardChildren = [/*#__PURE__*/React.createElement("div", {
    key: "title",
    className: "login-title"
  }, "Sales Dashboard"), /*#__PURE__*/React.createElement("div", {
    key: "divider",
    className: "login-card-divider"
  }), /*#__PURE__*/React.createElement("div", {
    key: "mode-row",
    className: "login-mode-row"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "login-mode-btn ".concat(loginMode === 'login' ? 'active' : ''),
    onClick: function onClick() {
      return switchLoginMode('login');
    },
    disabled: isLoading
  }, "Sign in"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "login-mode-btn ".concat(loginMode === 'change' ? 'active' : ''),
    onClick: function onClick() {
      return switchLoginMode('change');
    },
    disabled: isLoading
  }, "Change password"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "login-mode-btn ".concat(loginMode === 'forgot' ? 'active' : ''),
    onClick: function onClick() {
      return switchLoginMode('forgot');
    },
    disabled: isLoading
  }, "Forgot password"))];
  if (helpText) {
    loginCardChildren.push(/*#__PURE__*/React.createElement("div", {
      key: "help",
      className: "login-help-text"
    }, helpText));
  }
  loginCardChildren.push(/*#__PURE__*/React.createElement("label", {
    key: "label-user",
    className: "login-label"
  }, "Username"), /*#__PURE__*/React.createElement("input", {
    key: "input-user",
    className: "login-input",
    value: username,
    onChange: function onChange(e) {
      return onUsernameChange(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter') handlePrimaryAction();
    },
    placeholder: "Enter username",
    autoComplete: "username"
  }));
  if (loginMode !== 'forgot') {
    loginCardChildren.push(/*#__PURE__*/React.createElement("label", {
      key: "label-pass",
      className: "login-label"
    }, loginMode === 'change' ? "Current password" : "Password"), /*#__PURE__*/React.createElement("input", {
      key: "input-pass",
      type: "password",
      className: "login-input",
      value: password,
      onChange: function onChange(e) {
        return onPasswordChange(e.target.value);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === 'Enter') handlePrimaryAction();
      },
      placeholder: loginMode === 'change' ? "Enter current password" : "Enter password",
      autoComplete: loginMode === 'change' ? "current-password" : "current-password"
    }));
  }
  if (loginMode === 'forgot') {
    loginCardChildren.push(/*#__PURE__*/React.createElement("label", {
      key: "label-reset-code",
      className: "login-label"
    }, "Reset code"), /*#__PURE__*/React.createElement("input", {
      key: "input-reset-code",
      className: "login-input",
      value: resetCode,
      onChange: function onChange(e) {
        return setResetCode(e.target.value);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === 'Enter') handlePrimaryAction();
      },
      placeholder: "Enter reset code",
      autoComplete: "one-time-code"
    }));
  }
  if (loginMode !== 'login') {
    loginCardChildren.push(/*#__PURE__*/React.createElement("label", {
      key: "label-new-pass",
      className: "login-label"
    }, "New password"), /*#__PURE__*/React.createElement("input", {
      key: "input-new-pass",
      type: "password",
      className: "login-input",
      value: newPassword,
      onChange: function onChange(e) {
        return setNewPassword(e.target.value);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === 'Enter') handlePrimaryAction();
      },
      placeholder: "Enter new password",
      autoComplete: "new-password"
    }), /*#__PURE__*/React.createElement("label", {
      key: "label-confirm-pass",
      className: "login-label"
    }, "Confirm new password"), /*#__PURE__*/React.createElement("input", {
      key: "input-confirm-pass",
      type: "password",
      className: "login-input",
      value: confirmPassword,
      onChange: function onChange(e) {
        return setConfirmPassword(e.target.value);
      },
      onKeyDown: function onKeyDown(e) {
        if (e.key === 'Enter') handlePrimaryAction();
      },
      placeholder: "Confirm new password",
      autoComplete: "new-password"
    }));
  }
  if (errorMessage) {
    loginCardChildren.push(/*#__PURE__*/React.createElement("div", {
      key: "error",
      className: "login-error"
    }, errorMessage));
  }
  if (noticeMessage) {
    loginCardChildren.push(/*#__PURE__*/React.createElement("div", {
      key: "notice",
      className: "login-notice"
    }, noticeMessage));
  }
  loginCardChildren.push(/*#__PURE__*/React.createElement("div", {
    key: "submit-row",
    className: "login-submit-row"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "login-submit-btn",
    onClick: handlePrimaryAction,
    disabled: isLoading
  }, isLoading ? 'Please wait...' : primaryLabel)), /*#__PURE__*/React.createElement("div", {
    key: "action-links",
    className: "login-action-links"
  }, loginMode !== 'login' ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "login-link-btn",
    onClick: function onClick() {
      return switchLoginMode('login');
    },
    disabled: isLoading
  }, "Back to sign in") : null));
  return /*#__PURE__*/React.createElement("div", {
    className: "login-shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "login-scene"
  }, /*#__PURE__*/React.createElement("div", {
    className: "login-brand-badge"
  }, /*#__PURE__*/React.createElement("img", {
    src: "data:image/png;base64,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KtAk/dJA9wPJT0peKIHudjmSfBIgkPIJ0s9qJPDV2d3Jkv9J8j9I1tsUa+AbkcyYCQIJAQQQQACBbi6gQW5M8n7JSyX/XvISCXRr5UjyWYDgyWdQv6uT4Lev1Dldss78fk5ysWQNfDWz3lcQSAgggAACCHQDAV2Xq0Gu5gOSV0h+UfJiCXI3y5GURAEC3iTi+l21BL9FUqfO/M5oPQ6Ro+7vqzPCmjUAZkwFgYQAAggggEAXC+h63Hhr1pncKskrJf9Z8psS5G6UI6mTBAiOOgna77eR4FfX91ZIPkfyRMljJJdL7iO5LfjVALgtCNaxZrwFgYQAAggggIBPAjprq4Ft21EDXP1Ztw7bJnmt5Hda8zoJcg/KY1IXCBAAdQF6Mt5SAmANbPtJLpesgXCl5EGSdQmEzgzrBXHZkjMk67i3jX3bUX5FQgABBBBAAIFTCGhAq0mPmnXG9rBkXW+7T3K15CrJOmu7QfJmybskwG2QIykAAgQ7ARiEZDdBgmENdHXP37zWoz5uC351CzS9II6EAAIIIIAAAicLaIBbJ1l3UTgqWWdvNdjVo87YHpHAVmd2SQgggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIAAAggggAACCCCAAAIIIIBAZwv8P9HIhj3OXMQpAAAAAElFTkSuQmCC",
    alt: "PCG"
  })), /*#__PURE__*/React.createElement("div", {
    className: "login-decor dog"
  }, "\uD83D\uDC15"), /*#__PURE__*/React.createElement("div", {
    className: "login-decor cat"
  }, "\uD83D\uDC08"), /*#__PURE__*/React.createElement("div", {
    className: "login-decor mouse"
  }, "\uD83D\uDC01"), /*#__PURE__*/React.createElement("div", {
    className: "login-decor rabbit"
  }, "\uD83D\uDC07"), /*#__PURE__*/React.createElement("div", {
    className: "login-decor horse"
  }, "\uD83D\uDC0E"), /*#__PURE__*/React.createElement("div", {
    className: "login-decor fish"
  }, "\uD83D\uDC1F"), /*#__PURE__*/React.createElement("div", {
    className: "login-decor bird"
  }, "\uD83D\uDC26"), React.createElement.apply(React, ["div", {
    className: "login-card"
  }].concat(loginCardChildren))));
};
var AIPanel = function AIPanel(props) {
  var isOpen = props.isOpen,
    onClose = props.onClose,
    webAppUrl = props.webAppUrl,
    onWebAppUrlChange = props.onWebAppUrlChange,
    canEditWebAppUrl = props.canEditWebAppUrl,
    messages = props.messages,
    question = props.question,
    onQuestionChange = props.onQuestionChange,
    onAsk = props.onAsk,
    onAction = props.onAction,
    onQuickPrompt = props.onQuickPrompt,
    isLoading = props.isLoading;
  if (!isOpen) return null;
  var quickPromptButtons = AI_QUICK_PROMPTS.map(function (prompt) {
    return /*#__PURE__*/React.createElement("button", {
      key: prompt,
      type: "button",
      className: "ai-quick-btn",
      onClick: function onClick() {
        return onQuickPrompt(prompt);
      }
    }, prompt);
  });
  var messageNodes = (messages || []).map(function (message, index) {
    return /*#__PURE__*/React.createElement(AIMessageBubble, {
      key: "".concat(message.role, "-").concat(index),
      role: message.role,
      text: message.text
    });
  });
  var aiFooter = /*#__PURE__*/React.createElement("div", {
    className: "ai-footer"
  }, /*#__PURE__*/React.createElement("textarea", {
    className: "drawer-input ai-question-input",
    value: question,
    onChange: function onChange(e) {
      return onQuestionChange(e.target.value);
    },
    placeholder: "พิมพ์คำถามหรือคำสั่ง เช่น สรุปภาพรวมเดือนนี้ / กรองเฉพาะ NE.3/1 / ร้านไหนควรเร่งขายเพิ่ม",
    disabled: isLoading
  }), /*#__PURE__*/React.createElement("div", {
    className: "ai-footer-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ai-action-btn secondary",
    onClick: onAction,
    disabled: isLoading
  }, isLoading ? 'กำลังประมวลผล...' : 'ให้ AI ช่วยตั้งตัวกรอง'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ai-action-btn primary",
    onClick: onAsk,
    disabled: isLoading
  }, isLoading ? 'กำลังถาม AI...' : 'ถาม AI')));
  var aiBody = /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-config-box"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-quick-row"
  }, quickPromptButtons), /*#__PURE__*/React.createElement("div", {
    className: "ai-chat-list custom-scrollbar"
  }, messageNodes), aiFooter));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-overlay",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("aside", {
    className: "ai-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-title"
  }, "AI ผู้ช่วยวิเคราะห์ยอดขาย"), /*#__PURE__*/React.createElement("div", {
    className: "ai-panel-subtitle"
  }, "ถามสรุปข้อมูลหรือให้ AI ช่วยตั้งตัวกรอง โดย AI จะอ่านทั้งข้อมูลสรุป, ข้อมูล input ที่อยู่ในตัวกรองปัจจุบัน และจะ query raw data เพิ่มเมื่อคำถามต้องเจาะลึก")), /*#__PURE__*/React.createElement("button", {
    className: "menu-btn",
    onClick: onClose,
    title: "ปิด AI"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "X",
    size: 18
  }))), aiBody));
};
// --- Menu Drawer Component ---
var MenuDrawer = function MenuDrawer(_ref9) {
  var isOpen = _ref9.isOpen,
    onClose = _ref9.onClose,
    children = _ref9.children;
  if (!isOpen) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "drawer-overlay",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    className: "drawer-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "drawer-header"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text)'
    }
  }, "\u0E40\u0E21\u0E19\u0E39"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: 'var(--text-muted)',
      fontSize: 20
    }
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "drawer-content custom-scrollbar"
  }, children)));
};
var SimpleTooltip = function SimpleTooltip(_ref0) {
  var active = _ref0.active,
    payload = _ref0.payload,
    metric = _ref0.metric,
    unit = _ref0.unit,
    label = _ref0.label;
  if (active && payload && payload.length) {
    var data = payload[0].payload;
    var salesByYear = payload.map(function (entry) {
      var name = String((entry === null || entry === void 0 ? void 0 : entry.name) || '').trim();
      var match = name.match(/^ยอดขาย\s+(.+)$/);
      if (!match) return null;
      var yearLabel = String(match[1] || '').trim();
      var value = Number((entry === null || entry === void 0 ? void 0 : entry.value) || 0);
      if (!yearLabel || !Number.isFinite(value)) return null;
      return {
        yearLabel: yearLabel,
        value: value
      };
    }).filter(Boolean).sort(function (a, b) {
      return sortYearLabels(a.yearLabel, b.yearLabel);
    });
    var growthByYear = {};
    for (var i = 1; i < salesByYear.length; i++) {
      var prevValue = Number(salesByYear[i - 1].value || 0);
      var currValue = Number(salesByYear[i].value || 0);
      if (prevValue > 0 && Number.isFinite(currValue)) {
        growthByYear[salesByYear[i].yearLabel] = (currValue - prevValue) / prevValue * 100;
      }
    }
    var yearlyGrowth = Number(data === null || data === void 0 ? void 0 : data.growthPct);
    var hasYearlyGrowth = Number.isFinite(yearlyGrowth);
    var formatGrowthMeta = function formatGrowthMeta(growthVal) {
      if (!Number.isFinite(Number(growthVal))) return null;
      var numeric = Number(growthVal);
      return {
        text: "".concat(numeric >= 0 ? '+' : '').concat(numeric.toFixed(1), "%"),
        className: numeric >= 0 ? 'text-emerald-600' : 'text-rose-600'
      };
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "bg-white p-2 border border-slate-200 shadow-md rounded text-xs z-50"
    }, /*#__PURE__*/React.createElement("p", {
      className: "font-semibold text-slate-800 border-b pb-1 mb-1"
    }, label || data.name), payload.map(function (entry, index) {
      var entryName = String((entry === null || entry === void 0 ? void 0 : entry.name) || '');
      var valueText = formatValue(entry.value, metric, unit);
      var growthMeta = null;
      var growthMetaRight = null;
      var compareTargetMeta = null;
      var displayName = entryName;
      var salesYearMatch = entryName.match(/^ยอดขาย\s+(.+)$/);
      if (salesYearMatch) {
        var yearLabel = String(salesYearMatch[1] || '').trim();
        growthMeta = formatGrowthMeta(growthByYear[yearLabel]);
        displayName = "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22 \u0E1B\u0E35".concat(yearLabel);
        var compareTargetPct = Number(data === null || data === void 0 ? void 0 : data["pct_vs_target_".concat(yearLabel)]);
        if (Number.isFinite(compareTargetPct)) {
          compareTargetMeta = {
            text: "(\u0E40\u0E17\u0E35\u0E22\u0E1A ".concat(compareTargetPct.toFixed(1), "%)"),
            className: 'text-indigo-600'
          };
        }
      } else if (entryName.startsWith('ยอดรวม')) {
        if (hasYearlyGrowth) {
          growthMetaRight = formatGrowthMeta(yearlyGrowth);
        }
      }
      return /*#__PURE__*/React.createElement("p", {
        key: index,
        className: "flex justify-between gap-4"
      }, /*#__PURE__*/React.createElement("span", {
        className: "inline-flex items-center gap-1",
        style: {
          color: entry.color
        }
      }, /*#__PURE__*/React.createElement("span", null, displayName), growthMeta && /*#__PURE__*/React.createElement("span", {
        className: "font-semibold tabular-nums ".concat(growthMeta.className),
        style: {
          fontVariantNumeric: 'tabular-nums'
        }
      }, growthMeta.text), /*#__PURE__*/React.createElement("span", null, ":")), /*#__PURE__*/React.createElement("span", {
        className: "inline-flex items-center justify-end gap-2 min-w-[170px]"
      }, /*#__PURE__*/React.createElement("span", {
        className: "font-mono tabular-nums text-slate-800 text-right min-w-[92px]",
        style: {
          fontVariantNumeric: 'tabular-nums'
        }
      }, valueText), compareTargetMeta && /*#__PURE__*/React.createElement("span", {
        className: "font-semibold tabular-nums text-right min-w-[72px] ".concat(compareTargetMeta.className),
        style: {
          fontVariantNumeric: 'tabular-nums'
        }
      }, compareTargetMeta.text), growthMetaRight && /*#__PURE__*/React.createElement("span", {
        className: "font-semibold tabular-nums text-right min-w-[56px] ".concat(growthMetaRight.className),
        style: {
          fontVariantNumeric: 'tabular-nums'
        }
      }, growthMetaRight.text)));
    }));
  }
  return null;
};
var ScrollableBarChart = function ScrollableBarChart(_ref1) {
  var data = _ref1.data,
    color = _ref1.color,
    tooltipComponent = _ref1.tooltipComponent,
    _ref1$series = _ref1.series,
    series = _ref1$series === void 0 ? null : _ref1$series;
  var safeData = Array.isArray(data) ? data : [];
  var activeSeries = Array.isArray(series) && series.length > 0 ? series : [{
    dataKey: 'value',
    name: 'ยอดขาย',
    color: Array.isArray(color) ? color[0] : color
  }];
  var isMultiSeries = activeSeries.length > 1;
  var chartHeight = Math.max(350, safeData.length * (isMultiSeries ? 58 : 50));
  return /*#__PURE__*/React.createElement("div", {
    className: "h-80 overflow-y-auto custom-scrollbar border rounded-lg p-2 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: chartHeight,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: "100%"
  }, /*#__PURE__*/React.createElement(BarChart, {
    layout: "vertical",
    data: safeData,
    margin: {
      top: 5,
      right: 30,
      left: 10,
      bottom: 5
    },
    barCategoryGap: "20%"
  }, /*#__PURE__*/React.createElement(CartesianGrid, {
    strokeDasharray: "3 3",
    horizontal: true,
    vertical: false
  }), /*#__PURE__*/React.createElement(XAxis, {
    type: "number",
    hide: true
  }), /*#__PURE__*/React.createElement(YAxis, {
    type: "category",
    dataKey: "name",
    width: 140,
    tick: {
      fontSize: 11,
      fill: 'var(--text-sec)'
    },
    interval: 0
  }), /*#__PURE__*/React.createElement(Tooltip, {
    content: tooltipComponent,
    cursor: {
      fill: 'transparent'
    }
  }), isMultiSeries && /*#__PURE__*/React.createElement(Legend, {
    wrapperStyle: {
      fontSize: 11,
      paddingBottom: 4,
      color: 'var(--text-sec)'
    }
  }), activeSeries.map(function (seriesItem, seriesIndex) {
    var defaultSeriesColor = seriesItem.color || (Array.isArray(color) ? color[seriesIndex % color.length] : color) || COLORS[seriesIndex % COLORS.length];
    return /*#__PURE__*/React.createElement(Bar, {
      key: seriesItem.dataKey || "series-".concat(seriesIndex),
      dataKey: seriesItem.dataKey,
      name: seriesItem.name || seriesItem.dataKey,
      radius: [0, 4, 4, 0],
      barSize: isMultiSeries ? 10 : 20,
      maxBarSize: 20,
      fill: defaultSeriesColor,
      legendType: "rect"
    }, safeData.map(function (entry, index) {
      var fallbackColor = Array.isArray(color) ? color[index % color.length] : color;
      var seriesColor = isMultiSeries ? defaultSeriesColor : seriesItem.color || fallbackColor || defaultSeriesColor;
      var cellColor = !isMultiSeries && entry.name === 'อื่นๆ (Others)' ? OTHER_COLOR : seriesColor;
      return /*#__PURE__*/React.createElement(Cell, {
        key: "cell-".concat(seriesIndex, "-").concat(index),
        fill: cellColor
      });
    }));
  })))));
};
var TargetBarChart = function TargetBarChart(_ref10) {
  var data = _ref10.data,
    metric = _ref10.metric,
    unit = _ref10.unit;
  var safeData = Array.isArray(data) ? data : [];
  var chartHeight = Math.max(350, safeData.length * 60);
  return /*#__PURE__*/React.createElement("div", {
    className: "h-96 overflow-y-auto custom-scrollbar border rounded-lg p-2 bg-white"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: chartHeight,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: "100%"
  }, /*#__PURE__*/React.createElement(ComposedChart, {
    layout: "vertical",
    data: safeData,
    margin: {
      top: 5,
      right: 36,
      left: 20,
      bottom: 5
    }
  }, /*#__PURE__*/React.createElement(CartesianGrid, {
    strokeDasharray: "3 3",
    horizontal: true,
    vertical: false
  }), /*#__PURE__*/React.createElement(XAxis, {
    type: "number",
    hide: true
  }), /*#__PURE__*/React.createElement(YAxis, {
    type: "category",
    dataKey: "name",
    width: 100,
    tick: {
      fontSize: 11,
      fill: 'var(--text-sec)'
    },
    interval: 0
  }), /*#__PURE__*/React.createElement(Tooltip, {
    content: /*#__PURE__*/React.createElement(SimpleTooltip, {
      metric: metric,
      unit: unit
    })
  }), /*#__PURE__*/React.createElement(Legend, {
    wrapperStyle: {
      fontSize: 11,
      paddingBottom: 4,
      color: 'var(--text-sec)'
    }
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "target",
    name: "Target",
    barSize: 10,
    fill: "#F97316",
    radius: [0, 4, 4, 0],
    legendType: "rect"
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "value",
    name: "Sales",
    barSize: 10,
    fill: "#3B82F6",
    radius: [0, 4, 4, 0],
    legendType: "rect"
  })))));
};

// --- Main App ---
var App = function App() {
  if (window.__dashboardBoot) window.__dashboardBoot.phase = 'app:init';
  if (window.__dashboardBoot && !window.__dashboardBoot.mounted) {
    window.__dashboardBoot.phase = 'app:render:start';
    window.__dashboardBoot.mounted = true;
  }
  useEffect(function () {
    if (window.__dashboardBoot) {
      window.__dashboardBoot.phase = 'mounted';
      window.__dashboardBoot.mounted = true;
    }
  }, []);
  var renderTrendPercentBadge = function renderTrendPercentBadge(labelProps, options) {
    options = options || {};
    var numericValue = Number(labelProps && labelProps.value);
    if (!Number.isFinite(numericValue)) return null;
    var roundedValue = Math.round(numericValue);
    if (roundedValue === 0) return null;
    var pointX = Number(labelProps && labelProps.x);
    var pointY = Number(labelProps && labelProps.y);
    if ((!Number.isFinite(pointX) || !Number.isFinite(pointY)) && labelProps && labelProps.viewBox) {
      pointX = Number(labelProps.viewBox.x);
      pointY = Number(labelProps.viewBox.y);
    }
    if (!Number.isFinite(pointX) || !Number.isFinite(pointY)) return null;
    var fontSize = Number(options.fontSize || 11);
    var dx = Number(options.dx || 0);
    var dy = Number(options.dy || -24);
    var labelText = "".concat(roundedValue, "%");
    var textWidth = Math.max(28, labelText.length * (fontSize * 0.62));
    var rectWidth = textWidth + 10;
    var rectHeight = fontSize + 8;
    var rectX = pointX - rectWidth / 2 + dx;
    var rectY = pointY + dy - rectHeight / 2;
    return /*#__PURE__*/React.createElement("g", {
      style: {
        pointerEvents: 'none'
      }
    }, /*#__PURE__*/React.createElement("rect", {
      x: rectX,
      y: rectY,
      rx: 6,
      ry: 6,
      width: rectWidth,
      height: rectHeight,
      fill: options.fill || 'rgba(255,255,255,0.92)',
      stroke: options.stroke || '#bfdbfe',
      strokeWidth: 1
    }), /*#__PURE__*/React.createElement("text", {
      x: pointX + dx,
      y: rectY + rectHeight / 2 + fontSize * 0.32,
      textAnchor: "middle",
      fontSize: fontSize,
      fontWeight: 700,
      fill: options.textColor || '#1e40af'
    }, labelText));
  };
  var _useState1 = useState(normalizeAllDataShape()),
    _useState10 = _slicedToArray(_useState1, 2),
    allData = _useState10[0],
    setAllData = _useState10[1];
  var _useState11 = useState('monthly'),
    _useState12 = _slicedToArray(_useState11, 2),
    viewMode = _useState12[0],
    setViewMode = _useState12[1];
  var _useState13 = useState({}),
    _useState14 = _slicedToArray(_useState13, 2),
    filters = _useState14[0],
    setFilters = _useState14[1];
  var _useState15 = useState('monthly'),
    _useState16 = _slicedToArray(_useState15, 2),
    timeView = _useState16[0],
    setTimeView = _useState16[1];
  var _useState17 = useState(true),
    _useState18 = _slicedToArray(_useState17, 2),
    isLoading = _useState18[0],
    setIsLoading = _useState18[1];
  var _useState19 = useState(false),
    _useState20 = _slicedToArray(_useState19, 2),
    isUsingSavedData = _useState20[0],
    setIsUsingSavedData = _useState20[1];
  var _useState21 = useState('baht'),
    _useState22 = _slicedToArray(_useState21, 2),
    unitMode = _useState22[0],
    setUnitMode = _useState22[1];
  var _useState23 = useState('value'),
    _useState24 = _slicedToArray(_useState23, 2),
    metricMode = _useState24[0],
    setMetricMode = _useState24[1];
  var _useState25 = useState(DEFAULT_SECTION_STATE),
    _useState26 = _slicedToArray(_useState25, 2),
    sectionOpen = _useState26[0],
    setSectionOpen = _useState26[1];
  var _useState27 = useState({
      type: '',
      message: '',
      loading: false,
      progress: 0,
      indeterminate: false,
      startedAt: 0
    }),
    _useState28 = _slicedToArray(_useState27, 2),
    statusInfo = _useState28[0],
    setStatusInfo = _useState28[1];
  var _useStateStatusTick = useState(0),
    _useStateStatusTick2 = _slicedToArray(_useStateStatusTick, 2),
    statusTick = _useStateStatusTick2[0],
    setStatusTick = _useStateStatusTick2[1];
  var _useState29 = useState([]),
    _useState30 = _slicedToArray(_useState29, 2),
    selectedTrendYears = _useState30[0],
    setSelectedTrendYears = _useState30[1];
  var _useStateTopBrandsYear = useState(''),
    _useStateTopBrandsYear2 = _slicedToArray(_useStateTopBrandsYear, 2),
    topBrandsYear = _useStateTopBrandsYear2[0],
    setTopBrandsYear = _useStateTopBrandsYear2[1];
  var _useState31 = useState(createEmptyRepeatGapFilters),
    _useState32 = _slicedToArray(_useState31, 2),
    repeatGapFilters = _useState32[0],
    setRepeatGapFilters = _useState32[1];
  var safeStorageGet = function safeStorageGet(key) {
    try {
      if (typeof localStorage === 'undefined') return null;
      return localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  };
  var safeStorageSet = function safeStorageSet(key, value) {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(key, value);
    } catch (_err) {}
  };
  var safeStorageRemove = function safeStorageRemove(key) {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.removeItem(key);
    } catch (_err) {}
  };
  var _useState33 = useState(function () {
      var s = safeStorageGet('dashTheme');
      if (s) return s === 'dark';
      return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme:dark)').matches;
    }),
    _useState34 = _slicedToArray(_useState33, 2),
    isDarkMode = _useState34[0],
    setIsDarkMode = _useState34[1];
  var _useState35 = useState(false),
    _useState36 = _slicedToArray(_useState35, 2),
    isDrawerOpen = _useState36[0],
    setIsDrawerOpen = _useState36[1];
  var _useState37 = useState(function () {
      return {
        sales: safeStorageGet(SALES_FILE_NAME_KEY) || '',
        target: safeStorageGet(TARGET_FILE_NAME_KEY) || ''
      };
    }),
    _useState38 = _slicedToArray(_useState37, 2),
    uploadedFileNames = _useState38[0],
    setUploadedFileNames = _useState38[1];
  var _useStateSourceSync = useState(''),
    _useStateSourceSync2 = _slicedToArray(_useStateSourceSync, 2),
    lastGoogleSheetSyncAt = _useStateSourceSync2[0],
    setLastGoogleSheetSyncAt = _useStateSourceSync2[1];
  var _useStateTargetSourceSync = useState(''),
    _useStateTargetSourceSync2 = _slicedToArray(_useStateTargetSourceSync, 2),
    lastGoogleTargetSyncAt = _useStateTargetSourceSync2[0],
    setLastGoogleTargetSyncAt = _useStateTargetSourceSync2[1];
  var _useState39 = useState(function () {
      try {
        return sanitizeSalesGuideWeights(JSON.parse(safeStorageGet(SALES_GUIDE_WEIGHTS_KEY) || 'null'));
      } catch (_err) {
        return _objectSpread({}, DEFAULT_SALES_GUIDE_WEIGHTS);
      }
    }),
    _useState40 = _slicedToArray(_useState39, 2),
    salesGuideWeights = _useState40[0],
    setSalesGuideWeights = _useState40[1];
  var _useState41 = useState(false),
    _useState42 = _slicedToArray(_useState41, 2),
    isAIPanelOpen = _useState42[0],
    setIsAIPanelOpen = _useState42[1];
  var _useState43 = useState(function () {
      safeStorageRemove(AI_WEB_APP_URL_KEY);
      return DEFAULT_BOUND_WEB_APP_URL;
    }),
    _useState44 = _slicedToArray(_useState43, 2),
    aiWebAppUrl = _useState44[0],
    setAIWebAppUrl = _useState44[1];
  var _useStateAuthToken = useState(function () {
      return safeStorageGet(AUTH_SESSION_TOKEN_KEY) || '';
    }),
    _useStateAuthToken2 = _slicedToArray(_useStateAuthToken, 2),
    authSessionToken = _useStateAuthToken2[0],
    setAuthSessionToken = _useStateAuthToken2[1];
  var _useStateAuthExpires = useState(function () {
      return safeStorageGet(AUTH_SESSION_EXPIRES_AT_KEY) || '';
    }),
    _useStateAuthExpires2 = _slicedToArray(_useStateAuthExpires, 2),
    authSessionExpiresAt = _useStateAuthExpires2[0],
    setAuthSessionExpiresAt = _useStateAuthExpires2[1];
  var _useStateAuthUser = useState(function () {
      try {
        var raw = safeStorageGet(AUTH_USER_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (_err) {
        return null;
      }
    }),
    _useStateAuthUser2 = _slicedToArray(_useStateAuthUser, 2),
    authUser = _useStateAuthUser2[0],
    setAuthUser = _useStateAuthUser2[1];
  var activeDataKey = useMemo(function () {
    return getScopedStorageKey(DATA_KEY, authUser && authUser.username);
  }, [authUser && authUser.username]);
  var activeLastSyncKey = useMemo(function () {
    return getScopedStorageKey(GOOGLE_SHEET_LAST_SYNC_PREFIX, authUser && authUser.username);
  }, [authUser && authUser.username]);
  var activeTargetLastSyncKey = useMemo(function () {
    return getScopedStorageKey(GOOGLE_TARGET_LAST_SYNC_PREFIX, authUser && authUser.username);
  }, [authUser && authUser.username]);
  var lockedFilters = useMemo(function () {
    return normalizeLockedFilters(authUser && authUser.lockedFilters ? authUser.lockedFilters : {});
  }, [authUser && JSON.stringify(authUser.lockedFilters || {})]);
  var currentUserRole = String(authUser && authUser.role || '').trim().toLowerCase();
  var isSalesRestrictedUser = currentUserRole === 'super_admin' || currentUserRole === 'admin';
  var _useStateAuthUsername = useState(''),
    _useStateAuthUsername2 = _slicedToArray(_useStateAuthUsername, 2),
    authUsername = _useStateAuthUsername2[0],
    setAuthUsername = _useStateAuthUsername2[1];
  var _useStateAuthPassword = useState(''),
    _useStateAuthPassword2 = _slicedToArray(_useStateAuthPassword, 2),
    authPassword = _useStateAuthPassword2[0],
    setAuthPassword = _useStateAuthPassword2[1];
  var _useStateAuthError = useState(''),
    _useStateAuthError2 = _slicedToArray(_useStateAuthError, 2),
    authError = _useStateAuthError2[0],
    setAuthError = _useStateAuthError2[1];
  var _useStateAuthNotice = useState(''),
    _useStateAuthNotice2 = _slicedToArray(_useStateAuthNotice, 2),
    authNotice = _useStateAuthNotice2[0],
    setAuthNotice = _useStateAuthNotice2[1];
  var _useStateAuthChecking = useState(false),
    _useStateAuthChecking2 = _slicedToArray(_useStateAuthChecking, 2),
    isAuthChecking = _useStateAuthChecking2[0],
    setIsAuthChecking = _useStateAuthChecking2[1];
  var _useState45 = useState(''),
    _useState46 = _slicedToArray(_useState45, 2),
    aiQuestion = _useState46[0],
    setAIQuestion = _useState46[1];
  var _useState47 = useState([{
      role: 'assistant',
      text: 'พร้อมช่วยสรุปข้อมูลจากหน้าปัจจุบันแล้ว คุณสามารถถามเป็นภาษาปกติ หรือให้ AI ช่วยตั้งตัวกรองให้ได้'
    }]),
    _useState48 = _slicedToArray(_useState47, 2),
    aiMessages = _useState48[0],
    setAIMessages = _useState48[1];
  var _useState49 = useState(false),
    _useState50 = _slicedToArray(_useState49, 2),
    isAskingAI = _useState50[0],
    setIsAskingAI = _useState50[1];
  var salesInputRef = useRef(null);
  var targetInputRef = useRef(null);
  var didAutoSyncRef = useRef(false);
  var embeddedMode = useMemo(function () {
    if (typeof window === 'undefined') return false;
    try {
      var search = String(window.location.search || '').replace(/^\?/, '');
      if (!search) return false;
      var pairs = search.split('&');
      for (var i = 0; i < pairs.length; i++) {
        var pair = pairs[i].split('=');
        var key = decodeURIComponent(pair[0] || '');
        if (key === 'embedded') {
          return decodeURIComponent(pair[1] || '') === '1';
        }
      }
      return false;
    } catch (_err) {
      return false;
    }
  }, []);
  var showStatus = function showStatus(message) {
    var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
    if (!message) return;
    setStatusInfo({
      type: type,
      message: message,
      loading: false,
      progress: type === 'success' ? 100 : 0,
      indeterminate: false,
      startedAt: 0
    });
  };
  var startLoadingStatus = function startLoadingStatus(message) {
    var progress = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    var indeterminate = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    if (!message) return;
    setStatusInfo({
      type: 'info',
      message: message,
      loading: true,
      progress: Math.max(0, Math.min(100, Number(progress || 0))),
      indeterminate: Boolean(indeterminate),
      startedAt: Date.now()
    });
  };
  var updateLoadingStatus = function updateLoadingStatus(message) {
    var progress = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    var indeterminate = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    setStatusInfo(function (prev) {
      if (!prev.loading && !message) return prev;
      return {
        type: 'info',
        message: message || prev.message,
        loading: true,
        progress: progress === null || progress === undefined ? prev.progress : Math.max(0, Math.min(100, Number(progress || 0))),
        indeterminate: Boolean(indeterminate),
        startedAt: prev.startedAt || Date.now()
      };
    });
  };
  var finishLoadingStatus = function finishLoadingStatus(message) {
    var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'success';
    setStatusInfo(function (prev) {
      return {
        type: type,
        message: message || prev.message,
        loading: false,
        progress: type === 'success' ? 100 : prev.progress || 0,
        indeterminate: false,
        startedAt: prev.startedAt || 0
      };
    });
  };
  var closeStatusPopup = function closeStatusPopup() {
    setStatusInfo({
      type: '',
      message: '',
      loading: false,
      progress: 0,
      indeterminate: false,
      startedAt: 0
    });
  };
  var isSessionExpiredMessage = function isSessionExpiredMessage(message) {
    var safeMessage = String(message || '').trim().toLowerCase();
    if (!safeMessage) return false;
    return safeMessage.indexOf('session หมดอายุ') >= 0 || safeMessage.indexOf('session หมดอายุหรือไม่ถูกต้อง') >= 0 || safeMessage.indexOf('session expired') >= 0 || safeMessage.indexOf('invalid session') >= 0 || safeMessage.indexOf('กรุณาเข้าสู่ระบบใหม่') >= 0 || safeMessage.indexOf('กรุณาเข้าสู่ระบบก่อนใช้งาน') >= 0;
  };
  var forceReturnToLogin = function forceReturnToLogin() {
    var reason = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'session หมดอายุ กรุณาเข้าสู่ระบบใหม่';
    setAuthSessionToken('');
    setAuthSessionExpiresAt('');
    setAuthUser(null);
    setAuthPassword('');
    setIsAIPanelOpen(false);
    setIsDrawerOpen(false);
    setAuthNotice('');
    setAuthError(reason);
    setStatusInfo({
      type: 'error',
      message: reason,
      loading: false,
      progress: 0,
      indeterminate: false,
      startedAt: 0
    });
  };
  var formatElapsedTime = function formatElapsedTime(ms) {
    var totalSeconds = Math.max(0, Math.floor(Number(ms || 0) / 1000));
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return "".concat(String(minutes).padStart(2, '0'), ":").concat(String(seconds).padStart(2, '0'));
  };
  var persistUploadedFileName = function persistUploadedFileName(type, fileName) {
    var safeName = String(fileName || '').trim();
    setUploadedFileNames(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, type, safeName));
    });
    var storageKey = type === 'sales' ? SALES_FILE_NAME_KEY : TARGET_FILE_NAME_KEY;
    if (safeName) safeStorageSet(storageKey, safeName);else safeStorageRemove(storageKey);
  };
  var postBridgeMessage = function postBridgeMessage() {
    var payload = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    if (!embeddedMode || typeof window === 'undefined' || window.parent === window) return;
    try {
      window.parent.postMessage(_objectSpread({
        scope: 'pcg-dashboard',
        dashboard: 'sales'
      }, payload), '*');
    } catch (_err) {
      // cross-context message failures can be ignored
    }
  };
  var FILE_HANDLE_KEYS = {
    sales: SALES_HANDLE_KEY,
    target: TARGET_HANDLE_KEY
  };
  var hasFileSystemAccess = typeof window !== 'undefined' && typeof window.showOpenFilePicker === 'function';
  useEffect(function () {
    if (!statusInfo.loading || !statusInfo.startedAt) return undefined;
    setStatusTick(Date.now());
    var timerId = window.setInterval(function () {
      setStatusTick(Date.now());
    }, 1000);
    return function () {
      return window.clearInterval(timerId);
    };
  }, [statusInfo.loading, statusInfo.startedAt]);
  var isIOSDevice = detectIOSLike();
  var isHTMLViewerApp = typeof navigator !== 'undefined' && /html\s*viewer/i.test(navigator.userAgent || '');
  var useDirectUploadInput = isIOSDevice || isHTMLViewerApp || !hasFileSystemAccess;
  var mergeParsedDataByType = function mergeParsedDataByType(baseData, type, parsedData) {
    if (!parsedData) return baseData;
    var nextData = normalizeAllDataShape(baseData);
    if (type === 'sales') {
      nextData.monthly = parsedData.monthly || [];
      nextData.yearly = parsedData.yearly || [];
      nextData.salesUpdateMeta = normalizeSalesUpdateMeta(parsedData.salesUpdateMeta);
    } else {
      nextData.targets = [].concat(_toConsumableArray(parsedData.monthly || []), _toConsumableArray(parsedData.yearly || []));
    }
    return nextData;
  };
  useEffect(function () {
    postBridgeMessage({
      type: 'pcg-ready'
    });
  }, [embeddedMode]);

  // --- Dark/Light theme sync ---
  useEffect(function () {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    safeStorageSet('dashTheme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);
  useEffect(function () {
    safeStorageSet(SALES_GUIDE_WEIGHTS_KEY, JSON.stringify(sanitizeSalesGuideWeights(salesGuideWeights)));
  }, [salesGuideWeights]);
  useEffect(function () {
    if (aiWebAppUrl && aiWebAppUrl !== DEFAULT_BOUND_WEB_APP_URL) safeStorageSet(AI_WEB_APP_URL_KEY, aiWebAppUrl);else safeStorageRemove(AI_WEB_APP_URL_KEY);
  }, [aiWebAppUrl]);
  useEffect(function () {
    if (!authUser || !authUser.username) return;
    if (lastGoogleSheetSyncAt) safeStorageSet(activeLastSyncKey, lastGoogleSheetSyncAt);else safeStorageRemove(activeLastSyncKey);
  }, [lastGoogleSheetSyncAt, activeLastSyncKey, authUser && authUser.username]);
  useEffect(function () {
    if (!authUser || !authUser.username) return;
    if (lastGoogleTargetSyncAt) safeStorageSet(activeTargetLastSyncKey, lastGoogleTargetSyncAt);else safeStorageRemove(activeTargetLastSyncKey);
  }, [lastGoogleTargetSyncAt, activeTargetLastSyncKey, authUser && authUser.username]);
  useEffect(function () {
    if (authSessionToken) safeStorageSet(AUTH_SESSION_TOKEN_KEY, authSessionToken);else safeStorageRemove(AUTH_SESSION_TOKEN_KEY);
  }, [authSessionToken]);
  useEffect(function () {
    if (authSessionExpiresAt) safeStorageSet(AUTH_SESSION_EXPIRES_AT_KEY, authSessionExpiresAt);else safeStorageRemove(AUTH_SESSION_EXPIRES_AT_KEY);
  }, [authSessionExpiresAt]);
  useEffect(function () {
    if (authUser) safeStorageSet(AUTH_USER_KEY, JSON.stringify(authUser));else safeStorageRemove(AUTH_USER_KEY);
  }, [authUser]);
  useEffect(function () {
    if (!authUser || !authUser.username) {
      setLastGoogleSheetSyncAt('');
      return;
    }
    setLastGoogleSheetSyncAt(safeStorageGet(activeLastSyncKey) || '');
  }, [authUser && authUser.username, activeLastSyncKey]);
  useEffect(function () {
    if (!authUser || !authUser.username) {
      setLastGoogleTargetSyncAt('');
      return;
    }
    setLastGoogleTargetSyncAt(safeStorageGet(activeTargetLastSyncKey) || '');
  }, [authUser && authUser.username, activeTargetLastSyncKey]);
  useEffect(function () {
    var load = /*#__PURE__*/function () {
      var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
        var data, _t4;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              if (authUser && authUser.username) {
                _context6.n = 1;
                break;
              }
              setAllData(normalizeAllDataShape());
              setIsUsingSavedData(false);
              setIsLoading(false);
              return _context6.a(2);
            case 1:
              _context6.p = 0;
              setIsLoading(true);
              _context6.n = 2;
              return idb.load(activeDataKey);
            case 2:
              data = _context6.v;
              if (data) {
                setAllData(normalizeAllDataShape(data));
                setIsUsingSavedData(true);
                showStatus('โหลดข้อมูลล่าสุดจากเครื่องแล้ว', 'success');
                setIsLoading(false);
              } else {
                setAllData(normalizeAllDataShape());
                setIsLoading(false);
              }
              _context6.n = 4;
              break;
            case 3:
              _context6.p = 3;
              _t4 = _context6.v;
              console.error(_t4);
              setAllData(normalizeAllDataShape());
              setIsUsingSavedData(false);
              setIsLoading(false);
            case 4:
              return _context6.a(2);
          }
        }, _callee6, null, [[0, 3]]);
      }));
      return function load() {
        return _ref11.apply(this, arguments);
      };
    }();
    load();
  }, [authUser && authUser.username, activeDataKey]);
  useEffect(function () {
    if (!isSalesRestrictedUser) return;
    setAllData(normalizeAllDataShape());
    setIsUsingSavedData(false);
    setLastGoogleSheetSyncAt('');
    setLastGoogleTargetSyncAt('');
    setFilters({});
  }, [isSalesRestrictedUser, authUser && authUser.username]);
  useEffect(function () {
    if (!authUser) return;
    setFilters(function (prev) {
      return mergeFiltersWithLocks(prev, lockedFilters);
    });
  }, [authUser && authUser.username, JSON.stringify(lockedFilters)]);
  useEffect(function () {
    if (!authSessionToken || !authUser) return undefined;
    var cancelled = false;
    var verifySessionSilently = function verifySessionSilently() {
      return callAuthWebApp('verify_session', {
        token: authSessionToken
      }).catch(function () {
        return null;
      });
    };
    if (!authSessionExpiresAt) {
      verifySessionSilently();
    }
    var handleVisibilityChange = function handleVisibilityChange() {
      if (document.visibilityState === 'visible') {
        verifySessionSilently();
      }
    };
    var intervalId = window.setInterval(function () {
      if (!cancelled && document.visibilityState === 'visible') {
        verifySessionSilently();
      }
    }, 120000);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return function () {
      cancelled = true;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [authSessionToken, authSessionExpiresAt, authUser && authUser.username]);
  useEffect(function () {
    if (!authSessionToken || !authUser) return undefined;
    if (!authSessionExpiresAt) return undefined;
    var expireAtTime = new Date(authSessionExpiresAt).getTime();
    if (!Number.isFinite(expireAtTime)) return undefined;
    if (expireAtTime <= Date.now()) {
      forceReturnToLogin('session หมดอายุ กรุณาเข้าสู่ระบบใหม่');
      return undefined;
    }
    var timerId = window.setTimeout(function () {
      forceReturnToLogin('session หมดอายุ กรุณาเข้าสู่ระบบใหม่');
    }, Math.max(0, expireAtTime - Date.now()));
    return function () {
      return window.clearTimeout(timerId);
    };
  }, [authSessionToken, authSessionExpiresAt, authUser && authUser.username]);
  var sanitizeSalesRow = function sanitizeSalesRow(row) {
    var fallbackId = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    if (!row || _typeof(row) !== 'object') return null;
    var yearLabel = getYearLabelFromItem(row, false);
    var safeYear = yearLabel || normalizeYearLabel(new Date().getFullYear());
    var ceYear = toCEYear(safeYear) || Number(new Date().getFullYear());
    return {
      id: String(row.id || fallbackId || ''),
      timeType: 'year',
      year: safeYear,
      month: null,
      monthIndex: null,
      date: toLocalISOString(new Date(ceYear, 0, 1)),
      region: normalizeDimensionValue(row.region),
      province: normalizeDimensionValue(row.province),
      district: normalizeDimensionValue(row.district),
      cv: normalizeDimensionValue(row.cv),
      group: normalizeDimensionValue(row.group),
      brand: normalizeDimensionValue(row.brand),
      model: normalizeDimensionValue(row.model),
      size: normalizeDimensionValue(row.size),
      sku: normalizeDimensionValue(row.sku),
      sales: parseNumericValue(row.sales),
      qty: parseNumericValue(row.qty),
      ton: parseNumericValue(row.ton),
      target: parseNumericValue(row.target),
      targetValue: parseNumericValue(row.targetValue),
      targetTon: parseNumericValue(row.targetTon),
      targetLevel: normalizeDimensionValue(row.targetLevel || 'sales')
    };
  };
  var effectiveYearlyData = useMemo(function () {
    return (allData.yearly || []).map(function (row, idx) {
      return sanitizeSalesRow(row, "year-".concat(idx + 1));
    }).filter(Boolean);
  }, [allData.yearly]);
  var rawData = useMemo(function () {
    var source = viewMode === 'monthly' ? allData.monthly || [] : effectiveYearlyData;
    return (source || []).filter(function (row) {
      return row && _typeof(row) === 'object';
    });
  }, [allData.monthly, effectiveYearlyData, viewMode]);
  var fullSalesRowsForAI = useMemo(function () {
    var source = (allData.monthly || []).length > 0 ? allData.monthly || [] : effectiveYearlyData || [];
    return (source || []).filter(function (row) {
      return row && _typeof(row) === 'object';
    });
  }, [allData.monthly, effectiveYearlyData]);
  var targetData = useMemo(function () {
    return (Array.isArray(allData.targets) ? allData.targets : []).filter(function (row) {
      return isReasonableYearLabel(getYearLabelFromItem(row, false) || getYearLabelFromItem(row));
    });
  }, [allData.targets]);
  var saveToStorage = /*#__PURE__*/function () {
    var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(data, key) {
      var storageKey, _t5;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            _context8.p = 0;
            storageKey = key || activeDataKey;
            setIsLoading(true);
            if (!isIOSDevice) {
              _context8.n = 1;
              break;
            }
            _context8.n = 1;
            return nextTick();
          case 1:
            _context8.n = 2;
            return idb.save(data, storageKey);
          case 2:
            setIsUsingSavedData(true);
            _context8.n = 5;
            break;
          case 3:
            _context8.p = 3;
            _t5 = _context8.v;
            console.error(_t5);
            setIsUsingSavedData(false);
            if (!useDirectUploadInput) {
              _context8.n = 4;
              break;
            }
            showStatus('อัปโหลดสำเร็จ (โหมดชั่วคราว): แอปไม่รองรับการบันทึกถาวร', 'info');
            return _context8.a(2, true);
          case 4:
            showStatus((_t5 === null || _t5 === void 0 ? void 0 : _t5.message) || 'บันทึกข้อมูลไม่สำเร็จ', 'error');
            return _context8.a(2, false);
          case 5:
            _context8.p = 5;
            setIsLoading(false);
            return _context8.f(5);
          case 6:
            return _context8.a(2, true);
        }
      }, _callee8, null, [[0, 3, 5, 6]]);
    }));
    return function saveToStorage(_x6, _x7) {
      return _ref13.apply(this, arguments);
    };
  }();
  var clearStorage = /*#__PURE__*/function () {
    var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
      var _t6;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            _context9.p = 0;
            _context9.n = 1;
            return idb.remove(activeDataKey);
          case 1:
            setAllData(normalizeAllDataShape());
            setSelectedTrendYears([]);
            setRepeatGapFilters(createEmptyRepeatGapFilters());
            setIsUsingSavedData(false);
            setFilters(buildLockedFiltersState(lockedFilters));
            persistUploadedFileName('sales', '');
            persistUploadedFileName('target', '');
            setLastGoogleSheetSyncAt('');
            showStatus('ล้างข้อมูลทั้งหมดแล้ว', 'success');
            _context9.n = 3;
            break;
          case 2:
            _context9.p = 2;
            _t6 = _context9.v;
            console.error(_t6);
          case 3:
            return _context9.a(2);
        }
      }, _callee9, null, [[0, 2]]);
    }));
    return function clearStorage() {
      return _ref14.apply(this, arguments);
    };
  }();
  var processFile = /*#__PURE__*/function () {
    var _ref15 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(file, type) {
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.n) {
          case 0:
            return _context17.a(2, new Promise(function (resolve) {
              var reader = new FileReader();
              reader.onload = /*#__PURE__*/function () {
                var _ref16 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(e) {
                  var parseOptions, currentYear, YIELD_EVERY, maybeYield, appendRows, sheetToRowsChunked, normalizeRecordDimensions, findHeaderRow, mapColumns, dedupeTimeCols, shouldSkipRow, extractDimensions, detectTargetMetricContext, parseMetricSheet, mergeMetricEntries, parseGenericRows, parseSalesWorkbook, parseTargetWorkbook, parseDistrictTargetWorkbook, isCSV, parsed, parseWorkbookGeneric, text, rows, data, workbook, readStage, decoder, binaryString, msg, _parsed, _parsed2, monthlyCount, yearlyCount, fallbackMsg, _t10, _t11, _t12, _t13, _t14, _t15;
                  return _regenerator().w(function (_context16) {
                    while (1) switch (_context16.p = _context16.n) {
                      case 0:
                        _context16.p = 0;
                        parseOptions = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
                        currentYear = new Date().getFullYear();
                        YIELD_EVERY = isIOSDevice ? 120 : 360;
                        maybeYield = /*#__PURE__*/function () {
                          var _ref17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(index) {
                            return _regenerator().w(function (_context0) {
                              while (1) switch (_context0.n) {
                                case 0:
                                  if (!(index > 0 && index % YIELD_EVERY === 0)) {
                                    _context0.n = 1;
                                    break;
                                  }
                                  _context0.n = 1;
                                  return nextTick();
                                case 1:
                                  return _context0.a(2);
                              }
                            }, _callee0);
                          }));
                          return function maybeYield(_x1) {
                            return _ref17.apply(this, arguments);
                          };
                        }();
                        appendRows = function appendRows(target, source) {
                          if (!Array.isArray(source) || source.length === 0) return;
                          for (var i = 0; i < source.length; i++) target.push(source[i]);
                        };
                        sheetToRowsChunked = /*#__PURE__*/function () {
                          var _ref18 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(sheet) {
                            var ref, decodedRange, chunkRows, chunkSize, startRow, endRow, part, _t7;
                            return _regenerator().w(function (_context1) {
                              while (1) switch (_context1.p = _context1.n) {
                                case 0:
                                  if (sheet) {
                                    _context1.n = 1;
                                    break;
                                  }
                                  return _context1.a(2, []);
                                case 1:
                                  ref = sheet['!ref'];
                                  if (ref) {
                                    _context1.n = 2;
                                    break;
                                  }
                                  return _context1.a(2, []);
                                case 2:
                                  decodedRange = null;
                                  _context1.p = 3;
                                  decodedRange = XLSX.utils.decode_range(ref);
                                  _context1.n = 5;
                                  break;
                                case 4:
                                  _context1.p = 4;
                                  _t7 = _context1.v;
                                  console.warn('decode_range failed, fallback to direct sheet_to_json', _t7);
                                  return _context1.a(2, XLSX.utils.sheet_to_json(sheet, {
                                    header: 1,
                                    blankrows: false,
                                    raw: true
                                  }));
                                case 5:
                                  chunkRows = [];
                                  chunkSize = isIOSDevice ? 1400 : 5000;
                                  startRow = decodedRange.s.r;
                                case 6:
                                  if (!(startRow <= decodedRange.e.r)) {
                                    _context1.n = 8;
                                    break;
                                  }
                                  endRow = Math.min(decodedRange.e.r, startRow + chunkSize - 1);
                                  part = XLSX.utils.sheet_to_json(sheet, {
                                    header: 1,
                                    blankrows: false,
                                    raw: true,
                                    range: {
                                      s: {
                                        r: startRow,
                                        c: decodedRange.s.c
                                      },
                                      e: {
                                        r: endRow,
                                        c: decodedRange.e.c
                                      }
                                    }
                                  });
                                  appendRows(chunkRows, part);
                                  _context1.n = 7;
                                  return nextTick();
                                case 7:
                                  startRow += chunkSize;
                                  _context1.n = 6;
                                  break;
                                case 8:
                                  return _context1.a(2, chunkRows);
                              }
                            }, _callee1, null, [[3, 4]]);
                          }));
                          return function sheetToRowsChunked(_x10) {
                            return _ref18.apply(this, arguments);
                          };
                        }();
                        normalizeRecordDimensions = function normalizeRecordDimensions(dimensions) {
                          var normalized = {};
                          Object.keys(COLUMN_KEYWORDS).forEach(function (key) {
                            normalized[key] = normalizeDimensionValue(dimensions[key]);
                          });
                          normalized.district = normalizeDistrictName(normalized.district);
                          normalized.region = normalizeRegionName(normalized.region, normalized.district);
                          if (normalized.province === '-' && normalized.district === 'Laos') normalized.province = 'Laos';
                          return normalized;
                        };
                        findHeaderRow = function findHeaderRow(rows) {
                          var best = {
                            index: 0,
                            row: rows[0] || [],
                            score: -1
                          };
                          for (var i = 0; i < Math.min(30, rows.length); i++) {
                            var rawRow = rows[i] || [];
                            var row = rawRow.map(function (c) {
                              return String(c !== null && c !== void 0 ? c : '').toLowerCase().trim();
                            });
                            var score = 0;
                            var _loop = function _loop(key) {
                              if (row.some(function (cell) {
                                return COLUMN_KEYWORDS[key].some(function (k) {
                                  return cell.includes(k);
                                });
                              })) score++;
                            };
                            for (var key in COLUMN_KEYWORDS) {
                              _loop(key);
                            }
                            var hasTime = rawRow.some(function (cell) {
                              return parseHeaderToType(cell);
                            });
                            if (hasTime && score > best.score) best = {
                              index: i,
                              row: rawRow,
                              score: score
                            };
                            if (hasTime && score >= 3) return {
                              index: i,
                              row: rawRow
                            };
                          }
                          return {
                            index: best.index,
                            row: best.row
                          };
                        };
                        mapColumns = function mapColumns(headerRow) {
                          var map = {};
                          var timeCols = [];
                          headerRow.forEach(function (h, idx) {
                            var str = String(h !== null && h !== void 0 ? h : '').toLowerCase().trim();
                            for (var key in COLUMN_KEYWORDS) {
                              if (COLUMN_KEYWORDS[key].some(function (k) {
                                return str.includes(k);
                              })) {
                                if (map[key] === undefined) map[key] = idx;
                              }
                            }
                            var parsedType = parseHeaderToType(h);
                            if (parsedType) timeCols.push(_objectSpread({
                              index: idx,
                              raw: h
                            }, parsedType));
                          });
                          return {
                            map: map,
                            timeCols: timeCols
                          };
                        };
                        dedupeTimeCols = function dedupeTimeCols(timeCols) {
                          var seen = new Set();
                          var result = [];
                          timeCols.forEach(function (t) {
                            var key = "".concat(t.type, "-").concat(t.value);
                            if (seen.has(key)) return;
                            seen.add(key);
                            result.push(t);
                          });
                          return result;
                        };
                        shouldSkipRow = function shouldSkipRow(row) {
                          if (!row || row.length === 0) return true;
                          var firstMeaningful = row.find(function (cell) {
                            return String(cell !== null && cell !== void 0 ? cell : '').trim() !== '';
                          });
                          if (firstMeaningful === undefined) return true;
                          var lower = String(firstMeaningful).trim().toLowerCase();
                          if (!lower) return true;
                          if (lower.includes('total') || lower === 'รวม' || lower.includes('row labels')) return true;
                          if (lower.startsWith('sum of') || lower.includes('(all)')) return true;
                          return false;
                        };
                        extractDimensions = function extractDimensions(row, map) {
                          var dimensions = {};
                          for (var key in COLUMN_KEYWORDS) {
                            dimensions[key] = map[key] !== undefined ? row[map[key]] : '-';
                          }
                          return normalizeRecordDimensions(dimensions);
                        };
                        detectTargetMetricContext = function detectTargetMetricContext(sheetName) {
                          var normalized = String(sheetName || '').toLowerCase().replace(/\s+/g, ' ');
                          if (normalized.includes('ตัน') || normalized.includes(' ton')) return 'ton';
                          return 'value';
                        };
                        parseMetricSheet = /*#__PURE__*/function () {
                          var _ref19 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(rows, metricKey, expectedTimeType) {
                            var options,
                              _findHeaderRow,
                              headerIdx,
                              headerRow,
                              _mapColumns,
                              map,
                              timeCols,
                              usableTimeCols,
                              entries,
                              forcedYear,
                              defaultYear,
                              i,
                              row,
                              dimensions,
                              tIndex,
                              t,
                              value,
                              _args10 = arguments;
                            return _regenerator().w(function (_context10) {
                              while (1) switch (_context10.n) {
                                case 0:
                                  options = _args10.length > 3 && _args10[3] !== undefined ? _args10[3] : {};
                                  if (!(!rows || rows.length === 0)) {
                                    _context10.n = 1;
                                    break;
                                  }
                                  return _context10.a(2, []);
                                case 1:
                                  _findHeaderRow = findHeaderRow(rows), headerIdx = _findHeaderRow.index, headerRow = _findHeaderRow.row;
                                  _mapColumns = mapColumns(headerRow), map = _mapColumns.map, timeCols = _mapColumns.timeCols;
                                  usableTimeCols = dedupeTimeCols(timeCols.filter(function (t) {
                                    return t.type === expectedTimeType;
                                  }));
                                  if (!(usableTimeCols.length === 0)) {
                                    _context10.n = 2;
                                    break;
                                  }
                                  return _context10.a(2, []);
                                case 2:
                                  entries = [];
                                  forcedYear = options.forcedYear ? normalizeYearLabel(options.forcedYear) : '';
                                  defaultYear = normalizeYearLabel(currentYear);
                                  i = headerIdx + 1;
                                case 3:
                                  if (!(i < rows.length)) {
                                    _context10.n = 11;
                                    break;
                                  }
                                  _context10.n = 4;
                                  return maybeYield(i - headerIdx);
                                case 4:
                                  row = rows[i] || [];
                                  if (!shouldSkipRow(row)) {
                                    _context10.n = 5;
                                    break;
                                  }
                                  return _context10.a(3, 10);
                                case 5:
                                  dimensions = extractDimensions(row, map);
                                  if (!(dimensions.sku === '-' && dimensions.cv === '-' && dimensions.brand === '-')) {
                                    _context10.n = 6;
                                    break;
                                  }
                                  return _context10.a(3, 10);
                                case 6:
                                  tIndex = 0;
                                case 7:
                                  if (!(tIndex < usableTimeCols.length)) {
                                    _context10.n = 10;
                                    break;
                                  }
                                  t = usableTimeCols[tIndex];
                                  value = parseNumericValue(row[t.index]);
                                  if (!(value === 0)) {
                                    _context10.n = 8;
                                    break;
                                  }
                                  return _context10.a(3, 9);
                                case 8:
                                  entries.push({
                                    metricKey: metricKey,
                                    value: value,
                                    timeType: t.type,
                                    timeValue: t.value,
                                    dimensions: dimensions,
                                    contextYear: t.type === 'month' ? forcedYear || defaultYear : ''
                                  });
                                case 9:
                                  tIndex++;
                                  _context10.n = 7;
                                  break;
                                case 10:
                                  i++;
                                  _context10.n = 3;
                                  break;
                                case 11:
                                  return _context10.a(2, entries);
                              }
                            }, _callee10);
                          }));
                          return function parseMetricSheet(_x11, _x12, _x13) {
                            return _ref19.apply(this, arguments);
                          };
                        }();
                        mergeMetricEntries = function mergeMetricEntries(entries, timeType) {
                          var merged = {};
                          entries.forEach(function (entry) {
                            if (entry.timeType !== timeType) return;
                            var timeValue = entry.timeValue;
                            var yearLabel = timeType === 'month' ? normalizeYearLabel(entry.contextYear || currentYear) : '';
                            var key = buildCompositeKey(entry.dimensions, timeType, timeType === 'month' ? "".concat(yearLabel, "-").concat(timeValue) : timeValue);
                            if (!merged[key]) {
                              merged[key] = _objectSpread({
                                id: "".concat(timeType === 'month' ? 'm' : 'y', "-").concat(Math.random()),
                                sales: 0,
                                qty: 0,
                                ton: 0
                              }, entry.dimensions);
                              if (timeType === 'month') {
                                var ceYear = toCEYear(yearLabel) || currentYear;
                                var date = new Date(ceYear, Number(timeValue), 1);
                                merged[key].date = toLocalISOString(date);
                                merged[key].monthIndex = Number(timeValue);
                                merged[key].year = yearLabel;
                              } else {
                                merged[key].year = String(timeValue);
                              }
                            }
                            merged[key][entry.metricKey] += entry.value;
                          });
                          return Object.values(merged);
                        };
                        parseGenericRows = /*#__PURE__*/function () {
                          var _ref20 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(rows) {
                            var options, _findHeaderRow2, headerIdx, headerRow, _mapColumns2, map, timeCols, usableTimeCols, targetSheetMetric, targetSheetYear, salesSheetYear, results, i, row, dimensions, tIndex, t, val, date, targetValue, targetTon;
                            return _regenerator().w(function (_context11) {
                              while (1) switch (_context11.n) {
                                case 0:
                                  options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
                                  _findHeaderRow2 = findHeaderRow(rows), headerIdx = _findHeaderRow2.index, headerRow = _findHeaderRow2.row;
                                  _mapColumns2 = mapColumns(headerRow), map = _mapColumns2.map, timeCols = _mapColumns2.timeCols;
                                  usableTimeCols = dedupeTimeCols(timeCols);
                                  targetSheetMetric = type === 'target' ? detectTargetMetricContext(options.sheetName) : 'value';
                                  targetSheetYear = type === 'target' ? extractYearLabelFromText(options.sheetName) || normalizeYearLabel(currentYear) : normalizeYearLabel(currentYear);
                                  salesSheetYear = type === 'sales' ? normalizeYearLabel(options.preferredYearHint || extractYearLabelFromText(options.sheetName) || currentYear) : '';
                                  results = {
                                    monthly: [],
                                    yearly: [],
                                    salesUpdateMeta: createEmptySalesUpdateMeta()
                                  };
                                  i = headerIdx + 1;
                                case 1:
                                  if (!(i < rows.length)) {
                                    _context11.n = 8;
                                    break;
                                  }
                                  _context11.n = 2;
                                  return maybeYield(i - headerIdx);
                                case 2:
                                  row = rows[i] || [];
                                  if (!shouldSkipRow(row)) {
                                    _context11.n = 3;
                                    break;
                                  }
                                  return _context11.a(3, 7);
                                case 3:
                                  dimensions = extractDimensions(row, map);
                                  if (type === 'target' && dimensions.region === '-') {
                                    dimensions.region = getRegionFromDistrict(dimensions.district);
                                  }
                                  tIndex = 0;
                                case 4:
                                  if (!(tIndex < usableTimeCols.length)) {
                                    _context11.n = 7;
                                    break;
                                  }
                                  t = usableTimeCols[tIndex];
                                  val = parseNumericValue(row[t.index]);
                                  if (!(val === 0)) {
                                    _context11.n = 5;
                                    break;
                                  }
                                  return _context11.a(3, 6);
                                case 5:
                                  if (t.type === 'month') {
                                    date = new Date(type === 'target' ? toCEYear(targetSheetYear) || currentYear : toCEYear(salesSheetYear) || currentYear, t.value, 1);
                                    targetValue = type === 'target' ? targetSheetMetric === 'ton' ? 0 : val : 0;
                                    targetTon = type === 'target' ? targetSheetMetric === 'ton' ? val : 0 : 0;
                                    results.monthly.push(_objectSpread({
                                      id: "m-".concat(Math.random()),
                                      date: toLocalISOString(date),
                                      monthIndex: t.value,
                                      year: type === 'target' ? targetSheetYear : salesSheetYear || normalizeYearLabel(currentYear),
                                      sales: type === 'target' ? 0 : val,
                                      target: targetValue,
                                      targetValue: targetValue,
                                      targetTon: targetTon,
                                      targetLevel: type === 'target' ? 'total' : undefined,
                                      qty: 0,
                                      ton: 0
                                    }, dimensions));
                                  } else if (t.type === 'year') {
                                    targetValue = type === 'target' ? targetSheetMetric === 'ton' ? 0 : val : 0;
                                    targetTon = type === 'target' ? targetSheetMetric === 'ton' ? val : 0 : 0;
                                    results.yearly.push(_objectSpread({
                                      id: "y-".concat(Math.random()),
                                      year: t.value,
                                      sales: type === 'target' ? 0 : val,
                                      target: targetValue,
                                      targetValue: targetValue,
                                      targetTon: targetTon,
                                      targetLevel: type === 'target' ? 'total' : undefined,
                                      qty: 0,
                                      ton: 0
                                    }, dimensions));
                                  }
                                case 6:
                                  tIndex++;
                                  _context11.n = 4;
                                  break;
                                case 7:
                                  i++;
                                  _context11.n = 1;
                                  break;
                                case 8:
                                  return _context11.a(2, results);
                              }
                            }, _callee11);
                          }));
                          return function parseGenericRows(_x14) {
                            return _ref20.apply(this, arguments);
                          };
                        }();
                        parseSalesWorkbook = /*#__PURE__*/function () {
                          var _ref21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(workbook) {
                            var workbookOptions, normalizeSheetName, sheetNames, metricDefs, monthlySheetTasks, yearlySheetTasks, explicitYearlySheetByMetric, explicitYearlyTasks, useExplicitYearlySheets, preferredYearHint, salesUpdateMeta, monthlyEntries, cfgIndex, cfg, rows, monthlyUpdateLabel, monthlyMetaYear, yearlyEntries, _cfgIndex, _cfg, _rows, yearlyUpdateLabel, yearlyMetaYear, _t8, _t9, _t0, _t1;
                            return _regenerator().w(function (_context12) {
                              while (1) switch (_context12.n) {
                                case 0:
                                  workbookOptions = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
                                  normalizeSheetName = function normalizeSheetName(name) {
                                    return String(name || '').toLowerCase().replace(/\s+/g, '');
                                  };
                                  sheetNames = workbook.SheetNames || [];
                                  metricDefs = [{
                                    metricKey: 'sales',
                                    monthKeywords: ['บาท'],
                                    yearKeywords: ['บาท']
                                  }, {
                                    metricKey: 'qty',
                                    monthKeywords: ['ชิ้น', 'qty'],
                                    yearKeywords: ['ชิ้น', 'qty']
                                  }, {
                                    metricKey: 'ton',
                                    monthKeywords: ['ตัน'],
                                    yearKeywords: ['ตัน']
                                  }];
                                  monthlySheetTasks = [];
                                  yearlySheetTasks = [];
                                  explicitYearlySheetByMetric = {
                                    sales: '',
                                    qty: '',
                                    ton: ''
                                  };
                                  sheetNames.forEach(function (sheetName) {
                                    var normalized = normalizeSheetName(sheetName);
                                    if (normalized === 'รายปีบาท') explicitYearlySheetByMetric.sales = sheetName;
                                    if (normalized === 'รายปีชิ้น') explicitYearlySheetByMetric.qty = sheetName;
                                    if (normalized === 'รายปีตัน') explicitYearlySheetByMetric.ton = sheetName;
                                  });
                                  explicitYearlyTasks = Object.entries(explicitYearlySheetByMetric).filter(function (_ref22) {
                                    var _ref23 = _slicedToArray(_ref22, 2),
                                      sheetName = _ref23[1];
                                    return Boolean(sheetName);
                                  }).map(function (_ref24) {
                                    var _ref25 = _slicedToArray(_ref24, 2),
                                      metricKey = _ref25[0],
                                      sheetName = _ref25[1];
                                    return {
                                      metricKey: metricKey,
                                      sheetName: sheetName
                                    };
                                  });
                                  useExplicitYearlySheets = explicitYearlyTasks.length > 0;
                                  preferredYearHint = normalizeYearLabel(workbookOptions.preferredYearHint || '');
                                  sheetNames.forEach(function (sheetName) {
                                    var normalized = normalizeSheetName(sheetName);
                                    var isMonthly = normalized.includes('เดือน');
                                    var yearFromSheetName = extractYearLabelFromText(sheetName) || preferredYearHint;
                                    metricDefs.forEach(function (metric) {
                                      var metricInMonth = metric.monthKeywords.some(function (keyword) {
                                        return normalized.includes(keyword);
                                      });
                                      var metricInYear = metric.yearKeywords.some(function (keyword) {
                                        return normalized.includes(keyword);
                                      });
                                      if (isMonthly && metricInMonth) {
                                        monthlySheetTasks.push({
                                          sheetName: sheetName,
                                          metricKey: metric.metricKey,
                                          forcedYear: yearFromSheetName
                                        });
                                        return;
                                      }
                                      if (!useExplicitYearlySheets && !isMonthly && metricInYear) {
                                        var blockTargetName = normalized === 'target' || normalized === 'targets';
                                        if (blockTargetName) return;
                                        yearlySheetTasks.push({
                                          sheetName: sheetName,
                                          metricKey: metric.metricKey
                                        });
                                      }
                                    });
                                  });
                                  if (useExplicitYearlySheets) {
                                    explicitYearlyTasks.forEach(function (task) {
                                      return yearlySheetTasks.push(task);
                                    });
                                  }
                                  monthlySheetTasks.sort(function (a, b) {
                                    var yearCmp = sortYearLabels(a.forcedYear || '0', b.forcedYear || '0');
                                    if (yearCmp !== 0) return yearCmp;
                                    return String(a.sheetName).localeCompare(String(b.sheetName), 'th');
                                  });
                                  salesUpdateMeta = createEmptySalesUpdateMeta();
                                  monthlyEntries = [];
                                  cfgIndex = 0;
                                case 1:
                                  if (!(cfgIndex < monthlySheetTasks.length)) {
                                    _context12.n = 6;
                                    break;
                                  }
                                  cfg = monthlySheetTasks[cfgIndex];
                                  if (workbook.Sheets[cfg.sheetName]) {
                                    _context12.n = 2;
                                    break;
                                  }
                                  return _context12.a(3, 5);
                                case 2:
                                  _context12.n = 3;
                                  return sheetToRowsChunked(workbook.Sheets[cfg.sheetName]);
                                case 3:
                                  rows = _context12.v;
                                  monthlyUpdateLabel = extractSheetUpdateLabel(workbook.Sheets[cfg.sheetName]);
                                  monthlyMetaYear = normalizeYearLabel(cfg.forcedYear || preferredYearHint || currentYear);
                                  if (monthlyUpdateLabel && monthlyMetaYear) {
                                    salesUpdateMeta.monthly[cfg.metricKey][monthlyMetaYear] = monthlyUpdateLabel;
                                  }
                                  _t8 = appendRows;
                                  _t9 = monthlyEntries;
                                  _context12.n = 4;
                                  return parseMetricSheet(rows, cfg.metricKey, 'month', {
                                    forcedYear: cfg.forcedYear || preferredYearHint
                                  });
                                case 4:
                                  _t8(_t9, _context12.v);
                                  _context12.n = 5;
                                  return nextTick();
                                case 5:
                                  cfgIndex++;
                                  _context12.n = 1;
                                  break;
                                case 6:
                                  yearlyEntries = [];
                                  _cfgIndex = 0;
                                case 7:
                                  if (!(_cfgIndex < yearlySheetTasks.length)) {
                                    _context12.n = 12;
                                    break;
                                  }
                                  _cfg = yearlySheetTasks[_cfgIndex];
                                  if (workbook.Sheets[_cfg.sheetName]) {
                                    _context12.n = 8;
                                    break;
                                  }
                                  return _context12.a(3, 11);
                                case 8:
                                  _context12.n = 9;
                                  return sheetToRowsChunked(workbook.Sheets[_cfg.sheetName]);
                                case 9:
                                  _rows = _context12.v;
                                  yearlyUpdateLabel = extractSheetUpdateLabel(workbook.Sheets[_cfg.sheetName]);
                                  yearlyMetaYear = normalizeYearLabel(extractYearLabelFromText(_cfg.sheetName) || preferredYearHint);
                                  if (yearlyUpdateLabel) {
                                    if (yearlyMetaYear) salesUpdateMeta.yearly[_cfg.metricKey][yearlyMetaYear] = yearlyUpdateLabel;
                                    salesUpdateMeta.yearly[_cfg.metricKey].default = yearlyUpdateLabel;
                                  }
                                  _t0 = appendRows;
                                  _t1 = yearlyEntries;
                                  _context12.n = 10;
                                  return parseMetricSheet(_rows, _cfg.metricKey, 'year');
                                case 10:
                                  _t0(_t1, _context12.v);
                                  _context12.n = 11;
                                  return nextTick();
                                case 11:
                                  _cfgIndex++;
                                  _context12.n = 7;
                                  break;
                                case 12:
                                  return _context12.a(2, {
                                    monthly: mergeMetricEntries(monthlyEntries, 'month'),
                                    yearly: mergeMetricEntries(yearlyEntries, 'year'),
                                    salesUpdateMeta: salesUpdateMeta
                                  });
                              }
                            }, _callee12);
                          }));
                          return function parseSalesWorkbook(_x15) {
                            return _ref21.apply(this, arguments);
                          };
                        }();
                        parseTargetWorkbook = /*#__PURE__*/function () {
                          var _ref26 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(workbook) {
                            var targetConfig, buddhistYear, fallbackTonStart, fallbackValueStart, buildRange, getFirstFilledCell, getMonthIndexByColumn, detectTargetUnitMeta, parseMonthlyMapFromRow, monthlyRaw, yearlyRaw, _loop2, _ret, cfgIndex, mergeTargetEntries;
                            return _regenerator().w(function (_context14) {
                              while (1) switch (_context14.n) {
                                case 0:
                                  targetConfig = [{
                                    name: 'NE',
                                    district: 'NORTHEAST',
                                    region: 'Northeast'
                                  }, {
                                    name: 'VanSale',
                                    district: 'Van Sales NE',
                                    region: 'Van Sales NE'
                                  }];
                                  buddhistYear = String(new Date().getFullYear() + 543);
                                  fallbackTonStart = columnLettersToIndex('D'); // D-O
                                  fallbackValueStart = columnLettersToIndex('T'); // T-AE
                                  buildRange = function buildRange(startIndex) {
                                    var length = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 12;
                                    var safeStart = Number.isFinite(startIndex) && startIndex >= 0 ? startIndex : 0;
                                    return Array.from({
                                      length: length
                                    }, function (_, idx) {
                                      return safeStart + idx;
                                    });
                                  };
                                  getFirstFilledCell = function getFirstFilledCell(row) {
                                    return (row || []).find(function (cell) {
                                      return String(cell !== null && cell !== void 0 ? cell : '').trim() !== '';
                                    });
                                  };
                                  getMonthIndexByColumn = function getMonthIndexByColumn(headerRow, colIndex, fallbackMonth) {
                                    var parsed = parseHeaderToType((headerRow || [])[colIndex]);
                                    if (parsed && parsed.type === 'month') return parsed.value;
                                    return fallbackMonth;
                                  };
                                  detectTargetUnitMeta = function detectTargetUnitMeta(rows, headerIdx) {
                                    var tonStart = fallbackTonStart;
                                    var valueStart = fallbackValueStart;
                                    var valueMultiplier = 1;
                                    var startScan = Math.max(0, headerIdx - 4);
                                    var scanRows = rows.slice(startScan, headerIdx + 1);
                                    scanRows.forEach(function (row) {
                                      (row || []).forEach(function (cell, idx) {
                                        var text = String(cell !== null && cell !== void 0 ? cell : '').toLowerCase().replace(/\s+/g, ' ').trim();
                                        if (!text || !text.includes('หน่วย')) return;
                                        if (text.includes('ตัน')) tonStart = idx + 1;
                                        if (text.includes('บาท')) {
                                          valueStart = idx + 1;
                                          valueMultiplier = text.includes('พัน') ? 1000 : 1;
                                        }
                                      });
                                    });
                                    return {
                                      tonRange: buildRange(tonStart, 12),
                                      valueRange: buildRange(valueStart, 12),
                                      valueMultiplier: valueMultiplier
                                    };
                                  };
                                  parseMonthlyMapFromRow = function parseMonthlyMapFromRow(row, headerRow, tonRange, valueRange, valueMultiplier) {
                                    var monthlyMap = {};
                                    tonRange.forEach(function (colIndex, offset) {
                                      var monthIndex = getMonthIndexByColumn(headerRow, colIndex, offset);
                                      if (monthIndex < 0 || monthIndex > 11) return;
                                      var tonTarget = parseNumericValue(row[colIndex]);
                                      if (!monthlyMap[monthIndex]) monthlyMap[monthIndex] = {
                                        targetValue: 0,
                                        targetTon: 0
                                      };
                                      monthlyMap[monthIndex].targetTon += tonTarget;
                                    });
                                    valueRange.forEach(function (colIndex, offset) {
                                      var monthIndex = getMonthIndexByColumn(headerRow, colIndex, offset);
                                      if (monthIndex < 0 || monthIndex > 11) return;
                                      var valueTarget = parseNumericValue(row[colIndex]) * valueMultiplier;
                                      if (!monthlyMap[monthIndex]) monthlyMap[monthIndex] = {
                                        targetValue: 0,
                                        targetTon: 0
                                      };
                                      monthlyMap[monthIndex].targetValue += valueTarget;
                                    });
                                    return monthlyMap;
                                  };
                                  monthlyRaw = [];
                                  yearlyRaw = [];
                                  _loop2 = /*#__PURE__*/_regenerator().m(function _loop2() {
                                    var cfg, ws, rows, _findHeaderRow3, headerIdx, headerRow, _detectTargetUnitMeta, tonRange, valueRange, valueMultiplier, dataRows, totalRow, currentGroup, brandRows, rowIndex, row, first, second, firstLower, addTargetEntries;
                                    return _regenerator().w(function (_context13) {
                                      while (1) switch (_context13.n) {
                                        case 0:
                                          cfg = targetConfig[cfgIndex];
                                          ws = workbook.Sheets[cfg.name];
                                          if (ws) {
                                            _context13.n = 1;
                                            break;
                                          }
                                          return _context13.a(2, 0);
                                        case 1:
                                          _context13.n = 2;
                                          return sheetToRowsChunked(ws);
                                        case 2:
                                          rows = _context13.v;
                                          _findHeaderRow3 = findHeaderRow(rows), headerIdx = _findHeaderRow3.index, headerRow = _findHeaderRow3.row;
                                          if (headerRow) {
                                            _context13.n = 3;
                                            break;
                                          }
                                          return _context13.a(2, 0);
                                        case 3:
                                          _detectTargetUnitMeta = detectTargetUnitMeta(rows, headerIdx), tonRange = _detectTargetUnitMeta.tonRange, valueRange = _detectTargetUnitMeta.valueRange, valueMultiplier = _detectTargetUnitMeta.valueMultiplier;
                                          dataRows = rows.slice(headerIdx + 1);
                                          totalRow = null;
                                          currentGroup = 'Target Brand';
                                          brandRows = [];
                                          rowIndex = 0;
                                        case 4:
                                          if (!(rowIndex < dataRows.length)) {
                                            _context13.n = 10;
                                            break;
                                          }
                                          _context13.n = 5;
                                          return maybeYield(rowIndex);
                                        case 5:
                                          row = dataRows[rowIndex] || [];
                                          first = normalizeDimensionValue(row[0]);
                                          second = normalizeDimensionValue(row[1]);
                                          firstLower = String(first).toLowerCase().trim();
                                          if (!(firstLower === '-')) {
                                            _context13.n = 6;
                                            break;
                                          }
                                          return _context13.a(3, 9);
                                        case 6:
                                          if (!(firstLower === 'total')) {
                                            _context13.n = 7;
                                            break;
                                          }
                                          totalRow = row;
                                          return _context13.a(3, 9);
                                        case 7:
                                          if (!(second === '-' && !/^\d+$/.test(first) && !firstLower.includes('หน่วย'))) {
                                            _context13.n = 8;
                                            break;
                                          }
                                          currentGroup = first;
                                          return _context13.a(3, 9);
                                        case 8:
                                          if (/^\d+$/.test(first) && second !== '-') {
                                            brandRows.push({
                                              row: row,
                                              brand: second,
                                              group: currentGroup || 'Target Brand'
                                            });
                                          }
                                        case 9:
                                          rowIndex++;
                                          _context13.n = 4;
                                          break;
                                        case 10:
                                          addTargetEntries = function addTargetEntries(sourceRow, targetLevel, brandName, groupName) {
                                            if (!sourceRow) return;
                                            var monthlyMap = parseMonthlyMapFromRow(sourceRow, headerRow, tonRange, valueRange, valueMultiplier);
                                            var yearlyTargetValue = 0;
                                            var yearlyTargetTon = 0;
                                            Object.entries(monthlyMap).sort(function (a, b) {
                                              return Number(a[0]) - Number(b[0]);
                                            }).forEach(function (_ref27) {
                                              var _ref28 = _slicedToArray(_ref27, 2),
                                                monthKey = _ref28[0],
                                                target = _ref28[1];
                                              var monthIndex = Number(monthKey);
                                              var targetValue = target.targetValue || 0;
                                              var targetTon = target.targetTon || 0;
                                              if (targetValue === 0 && targetTon === 0) return;
                                              yearlyTargetValue += targetValue;
                                              yearlyTargetTon += targetTon;
                                              var date = new Date(currentYear, monthIndex, 1);
                                              monthlyRaw.push({
                                                id: "t-m-".concat(Math.random()),
                                                date: toLocalISOString(date),
                                                monthIndex: monthIndex,
                                                year: normalizeYearLabel(currentYear),
                                                target: targetValue,
                                                targetValue: targetValue,
                                                targetTon: targetTon,
                                                targetLevel: targetLevel,
                                                sales: 0,
                                                qty: 0,
                                                ton: 0,
                                                region: cfg.region,
                                                province: '-',
                                                district: cfg.district,
                                                cv: '-',
                                                group: groupName,
                                                brand: brandName,
                                                model: '-',
                                                size: '-',
                                                sku: '-'
                                              });
                                            });
                                            if (yearlyTargetValue === 0 && yearlyTargetTon === 0) return;
                                            yearlyRaw.push({
                                              id: "t-y-".concat(Math.random()),
                                              year: buddhistYear,
                                              target: yearlyTargetValue,
                                              targetValue: yearlyTargetValue,
                                              targetTon: yearlyTargetTon,
                                              targetLevel: targetLevel,
                                              sales: 0,
                                              qty: 0,
                                              ton: 0,
                                              region: cfg.region,
                                              province: '-',
                                              district: cfg.district,
                                              cv: '-',
                                              group: groupName,
                                              brand: brandName,
                                              model: '-',
                                              size: '-',
                                              sku: '-'
                                            });
                                          };
                                          addTargetEntries(totalRow, 'total', 'Total Target', 'Total Target');
                                          brandRows.forEach(function (_ref29) {
                                            var row = _ref29.row,
                                              brand = _ref29.brand,
                                              group = _ref29.group;
                                            return addTargetEntries(row, 'brand', brand, group || 'Target Brand');
                                          });
                                          _context13.n = 11;
                                          return nextTick();
                                        case 11:
                                          return _context13.a(2);
                                      }
                                    }, _loop2);
                                  });
                                  cfgIndex = 0;
                                case 1:
                                  if (!(cfgIndex < targetConfig.length)) {
                                    _context14.n = 4;
                                    break;
                                  }
                                  return _context14.d(_regeneratorValues(_loop2()), 2);
                                case 2:
                                  _ret = _context14.v;
                                  if (!(_ret === 0)) {
                                    _context14.n = 3;
                                    break;
                                  }
                                  return _context14.a(3, 3);
                                case 3:
                                  cfgIndex++;
                                  _context14.n = 1;
                                  break;
                                case 4:
                                  mergeTargetEntries = function mergeTargetEntries(entries, timeType) {
                                    var merged = {};
                                    entries.forEach(function (item) {
                                      var timeKey = timeType === 'month' ? "".concat(getYearLabelFromItem(item), "-").concat(item.monthIndex) : item.year;
                                      var key = [item.region, item.province, item.district, item.brand, item.group, item.targetLevel, timeKey].join('||');
                                      if (!merged[key]) {
                                        merged[key] = _objectSpread({}, item);
                                      } else {
                                        merged[key].targetValue += item.targetValue || 0;
                                        merged[key].targetTon += item.targetTon || 0;
                                        merged[key].target = merged[key].targetValue;
                                      }
                                    });
                                    return Object.values(merged);
                                  };
                                  return _context14.a(2, {
                                    monthly: mergeTargetEntries(monthlyRaw, 'month'),
                                    yearly: mergeTargetEntries(yearlyRaw, 'year')
                                  });
                              }
                            }, _callee13);
                          }));
                          return function parseTargetWorkbook(_x16) {
                            return _ref26.apply(this, arguments);
                          };
                        }();
                        parseDistrictTargetWorkbook = function parseDistrictTargetWorkbook(workbook) {
                          var sheetName = (workbook.SheetNames || []).find(function (name) {
                            return String(name || '').toLowerCase().replace(/\s+/g, '') === 'nns';
                          }) || (workbook.SheetNames || [])[0];
                          var ws = workbook.Sheets[sheetName];
                          if (!ws) return Promise.resolve({
                            monthly: [],
                            yearly: []
                          });
                          return sheetToRowsChunked(ws).then(function (rows) {
                            var headerIdx = rows.findIndex(function (row) {
                              return String((row || [])[0] || '').toLowerCase().includes('เขตการขาย');
                            });
                            if (headerIdx < 0) return {
                              monthly: [],
                              yearly: []
                            };
                            var headerRow = rows[headerIdx] || [];
                            var monthCols = headerRow.map(function (cell, index) {
                              var parsed = parseHeaderToType(cell);
                              return parsed && parsed.type === 'month' ? {
                                index: index,
                                monthIndex: parsed.value
                              } : null;
                            }).filter(Boolean);
                            var tonCols = monthCols.slice(0, 12);
                            var valueCols = monthCols.slice(12, 24);
                            var yearLabelFromRows = extractYearLabelFromText(rows.slice(0, Math.max(0, headerIdx)).map(function (row) {
                              return (row || []).join(' ');
                            }).join(' '));
                            var yearLabel = normalizeYearLabel(yearLabelFromRows || extractYearLabelFromText(sheetName) || currentYear);
                            var normalizeNnsDistrictLabel = function normalizeNnsDistrictLabel(value) {
                              var raw = String(value || '').trim();
                              var lower = raw.toLowerCase().replace(/\s+/g, ' ').trim();
                              if (/^ne\.3\/[1-8]$/i.test(raw)) return raw.toUpperCase();
                              if (lower === 'van sales northeast' || lower === 'vansales northeast') return 'Van Sales NORTHEAST';
                              return '';
                            };
                            var monthlyEntries = [];
                            var yearlyEntries = [];
                            var chain = Promise.resolve();
                            for (var rowIndex = headerIdx + 1; rowIndex < rows.length; rowIndex++) {
                              (function (currentRowIndex) {
                                chain = chain.then(function () {
                                  return maybeYield(currentRowIndex - headerIdx);
                                }).then(function () {
                                  var row = rows[currentRowIndex] || [];
                                  var rawDistrict = normalizeDimensionValue(row[0]);
                                  var districtName = normalizeNnsDistrictLabel(rawDistrict);
                                  if (!districtName) return;
                                  var normalizedDistrictName = normalizeTargetDistrictFilterName(districtName);
                                  var regionName = normalizeRegionName(normalizedDistrictName === 'Van Sales NE' ? 'Van Sales NE' : getRegionFromDistrict(normalizedDistrictName), normalizedDistrictName);
                                  var baseDimensions = {
                                    region: regionName,
                                    province: normalizedDistrictName === 'Laos' ? 'Laos' : '-',
                                    district: normalizedDistrictName,
                                    cv: '-',
                                    group: 'Total Target',
                                    brand: 'Total Target',
                                    model: '-',
                                    size: '-',
                                    sku: '-'
                                  };
                                  var tonTotal = 0;
                                  var valueTotal = 0;
                                  var monthMap = {};
                                  tonCols.forEach(function (tonCol) {
                                    var tonValue = parseNumericValue(row[tonCol.index]);
                                    if (!monthMap[tonCol.monthIndex]) monthMap[tonCol.monthIndex] = {
                                      targetTon: 0,
                                      targetValue: 0
                                    };
                                    monthMap[tonCol.monthIndex].targetTon += tonValue;
                                    tonTotal += tonValue;
                                  });
                                  valueCols.forEach(function (valueCol) {
                                    var valueValue = parseNumericValue(row[valueCol.index]) * 1000;
                                    if (!monthMap[valueCol.monthIndex]) monthMap[valueCol.monthIndex] = {
                                      targetTon: 0,
                                      targetValue: 0
                                    };
                                    monthMap[valueCol.monthIndex].targetValue += valueValue;
                                    valueTotal += valueValue;
                                  });
                                  Object.keys(monthMap).sort(function (a, b) {
                                    return Number(a) - Number(b);
                                  }).forEach(function (monthKey) {
                                    var monthIndex = Number(monthKey);
                                    var target = monthMap[monthKey];
                                    var targetValue = target.targetValue || 0;
                                    var targetTon = target.targetTon || 0;
                                    if (targetValue === 0 && targetTon === 0) return;
                                    var ceYear = toCEYear(yearLabel) || currentYear;
                                    monthlyEntries.push(_objectSpread({
                                      id: "nns-m-".concat(normalizedDistrictName, "-").concat(monthIndex),
                                      date: toLocalISOString(new Date(ceYear, monthIndex, 1)),
                                      monthIndex: monthIndex,
                                      year: yearLabel,
                                      target: targetValue,
                                      targetValue: targetValue,
                                      targetTon: targetTon,
                                      targetLevel: 'district',
                                      sales: 0,
                                      qty: 0,
                                      ton: 0
                                    }, baseDimensions));
                                  });
                                  if (valueTotal === 0 && tonTotal === 0) return;
                                  yearlyEntries.push(_objectSpread({
                                    id: "nns-y-".concat(normalizedDistrictName),
                                    year: yearLabel,
                                    target: valueTotal,
                                    targetValue: valueTotal,
                                    targetTon: tonTotal,
                                    targetLevel: 'district',
                                    sales: 0,
                                    qty: 0,
                                    ton: 0
                                  }, baseDimensions));
                                });
                              })(rowIndex);
                            }
                            return chain.then(function () {
                              return {
                                monthly: monthlyEntries,
                                yearly: yearlyEntries
                              };
                            });
                          });
                        };
                        parseTargetWorkbook = function (originalParseTargetWorkbook) {
                          return function wrappedParseTargetWorkbook(workbook) {
                            var hasNnsSheet = (workbook.SheetNames || []).some(function (name) {
                              return String(name || '').toLowerCase().replace(/\s+/g, '') === 'nns';
                            });
                            if (hasNnsSheet) return parseDistrictTargetWorkbook(workbook);
                            throw new Error('รูปแบบไฟล์ Target ไม่ถูกต้อง กรุณาใช้ไฟล์ TG.NNS 26 NORTHEAST.xlsx');
                          };
                        }(parseTargetWorkbook);
                        isCSV = file.name.toLowerCase().endsWith('.csv');
                        parsed = {
                          monthly: [],
                          yearly: []
                        };
                        parseWorkbookGeneric = /*#__PURE__*/function () {
                          var _ref30 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(workbook) {
                            var genericParsed, sheetIndex, name, rows, sheetRes;
                            return _regenerator().w(function (_context15) {
                              while (1) switch (_context15.n) {
                                case 0:
                                  genericParsed = {
                                    monthly: [],
                                    yearly: []
                                  };
                                  sheetIndex = 0;
                                case 1:
                                  if (!(sheetIndex < workbook.SheetNames.length)) {
                                    _context15.n = 5;
                                    break;
                                  }
                                  name = workbook.SheetNames[sheetIndex];
                                  _context15.n = 2;
                                  return sheetToRowsChunked(workbook.Sheets[name]);
                                case 2:
                                  rows = _context15.v;
                                  _context15.n = 3;
                                  return parseGenericRows(rows, _objectSpread({
                                    sheetName: name
                                  }, parseOptions));
                                case 3:
                                  sheetRes = _context15.v;
                                  appendRows(genericParsed.monthly, sheetRes.monthly);
                                  appendRows(genericParsed.yearly, sheetRes.yearly);
                                  _context15.n = 4;
                                  return nextTick();
                                case 4:
                                  sheetIndex++;
                                  _context15.n = 1;
                                  break;
                                case 5:
                                  return _context15.a(2, genericParsed);
                              }
                            }, _callee14);
                          }));
                          return function parseWorkbookGeneric(_x17) {
                            return _ref30.apply(this, arguments);
                          };
                        }();
                        if (!isCSV) {
                          _context16.n = 2;
                          break;
                        }
                        text = e.target.result;
                        rows = text.split('\n').map(function (r) {
                          return splitCSV(r.trim());
                        });
                        _context16.n = 1;
                        return parseGenericRows(rows, _objectSpread({
                          sheetName: file.name
                        }, parseOptions));
                      case 1:
                        parsed = _context16.v;
                        _context16.n = 27;
                        break;
                      case 2:
                        data = new Uint8Array(e.target.result);
                        workbook = null;
                        readStage = 'read-array-primary';
                        _context16.p = 3;
                        workbook = XLSX.read(data, {
                          type: 'array',
                          dense: !isIOSDevice,
                          cellFormula: false,
                          cellStyles: false,
                          cellNF: false,
                          cellHTML: false
                        });
                        _context16.n = 10;
                        break;
                      case 4:
                        _context16.p = 4;
                        _t10 = _context16.v;
                        console.warn('Dense mode read failed, fallback to standard read mode', _t10);
                        _context16.n = 5;
                        return nextTick();
                      case 5:
                        readStage = 'read-array-fallback';
                        _context16.p = 6;
                        workbook = XLSX.read(data, {
                          type: 'array',
                          dense: false,
                          cellFormula: false,
                          cellStyles: false,
                          cellNF: false,
                          cellHTML: false
                        });
                        _context16.n = 10;
                        break;
                      case 7:
                        _context16.p = 7;
                        _t11 = _context16.v;
                        console.warn('Array fallback read failed, trying binary mode', _t11);
                        readStage = 'read-binary-fallback';
                        decoder = null;
                        try {
                          decoder = new TextDecoder('latin1');
                        } catch (_) {
                          decoder = new TextDecoder();
                        }
                        binaryString = decoder.decode(data);
                        _context16.p = 8;
                        workbook = XLSX.read(binaryString, {
                          type: 'binary',
                          dense: false,
                          cellFormula: false,
                          cellStyles: false,
                          cellNF: false,
                          cellHTML: false
                        });
                        _context16.n = 10;
                        break;
                      case 9:
                        _context16.p = 9;
                        _t12 = _context16.v;
                        msg = _t12 && _t12.message ? _t12.message : 'อ่านไฟล์ไม่ได้';
                        throw new Error("[".concat(readStage, "] ").concat(msg));
                      case 10:
                        if (!(type === 'sales')) {
                          _context16.n = 18;
                          break;
                        }
                        _context16.p = 11;
                        _context16.n = 12;
                        return parseSalesWorkbook(workbook, parseOptions);
                      case 12:
                        parsed = _context16.v;
                        monthlyCount = (((_parsed = parsed) === null || _parsed === void 0 ? void 0 : _parsed.monthly) || []).length;
                        yearlyCount = (((_parsed2 = parsed) === null || _parsed2 === void 0 ? void 0 : _parsed2.yearly) || []).length;
                        if (!(monthlyCount === 0 && yearlyCount === 0)) {
                          _context16.n = 14;
                          break;
                        }
                        _context16.n = 13;
                        return parseWorkbookGeneric(workbook);
                      case 13:
                        parsed = _context16.v;
                      case 14:
                        _context16.n = 17;
                        break;
                      case 15:
                        _context16.p = 15;
                        _t13 = _context16.v;
                        console.warn('Raw sales parser failed, fallback to generic parser', _t13);
                        _context16.n = 16;
                        return parseWorkbookGeneric(workbook);
                      case 16:
                        parsed = _context16.v;
                      case 17:
                        _context16.n = 26;
                        break;
                      case 18:
                        if (!(type === 'target')) {
                          _context16.n = 24;
                          break;
                        }
                        _context16.p = 19;
                        _context16.n = 20;
                        return parseTargetWorkbook(workbook);
                      case 20:
                        parsed = _context16.v;
                        _context16.n = 23;
                        break;
                      case 21:
                        _context16.p = 21;
                        _t14 = _context16.v;
                        throw _t14;
                      case 22:
                      case 23:
                        _context16.n = 26;
                        break;
                      case 24:
                        _context16.n = 25;
                        return parseWorkbookGeneric(workbook);
                      case 25:
                        parsed = _context16.v;
                      case 26:
                        if (!(!parsed || !parsed.monthly && !parsed.yearly)) {
                          _context16.n = 27;
                          break;
                        }
                        throw new Error("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2B\u0E25\u0E31\u0E07\u0E2D\u0E48\u0E32\u0E19\u0E44\u0E1F\u0E25\u0E4C (".concat(readStage, ")"));
                      case 27:
                        updateLoadingStatus(type === 'sales' ? 'กำลังสรุปข้อมูลยอดขาย...' : 'กำลังสรุปข้อมูลเป้าหมาย...', 82, false);
                        resolve(parsed);
                        _context16.n = 29;
                        break;
                      case 28:
                        _context16.p = 28;
                        _t15 = _context16.v;
                        console.error(_t15);
                        fallbackMsg = _t15 && _t15.message ? "\u0E2D\u0E48\u0E32\u0E19\u0E44\u0E1F\u0E25\u0E4C\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08: ".concat(_t15.message) : 'อ่านไฟล์ไม่สำเร็จ กรุณาตรวจสอบรูปแบบไฟล์';
                        showStatus(fallbackMsg, 'error');
                        resolve(null);
                      case 29:
                        return _context16.a(2);
                    }
                  }, _callee15, null, [[19, 21], [11, 15], [8, 9], [6, 7], [3, 4], [0, 28]]);
                }));
                return function (_x0) {
                  return _ref16.apply(this, arguments);
                };
              }();
              reader.onprogress = function (event) {
                if (!event) return;
                if (event.lengthComputable && event.total > 0) {
                  var readProgress = 18 + Math.round(event.loaded / event.total * 44);
                  updateLoadingStatus(type === 'sales' ? 'กำลังอ่านไฟล์ยอดขาย...' : 'กำลังอ่านไฟล์เป้าหมาย...', readProgress, false);
                } else {
                  updateLoadingStatus(type === 'sales' ? 'กำลังอ่านไฟล์ยอดขาย...' : 'กำลังอ่านไฟล์เป้าหมาย...', 34, true);
                }
              };
              reader.onerror = function () {
                showStatus('อ่านไฟล์ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง', 'error');
                resolve(null);
              };
              if (file.name.toLowerCase().endsWith('.csv')) reader.readAsText(file);else reader.readAsArrayBuffer(file);
            }));
        }
      }, _callee16);
    }));
    return function processFile(_x8, _x9) {
      return _ref15.apply(this, arguments);
    };
  }();
  var refreshAutoSyncFlag = /*#__PURE__*/function () {
    var _ref31 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
      var salesHandle, targetHandle, enabled;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.n) {
          case 0:
            _context18.n = 1;
            return idb.load(SALES_HANDLE_KEY);
          case 1:
            salesHandle = _context18.v;
            _context18.n = 2;
            return idb.load(TARGET_HANDLE_KEY);
          case 2:
            targetHandle = _context18.v;
            enabled = Boolean(salesHandle || targetHandle);
            if (!enabled) {
              _context18.n = 4;
              break;
            }
            _context18.n = 3;
            return idb.saveRaw(true, AUTO_SYNC_KEY);
          case 3:
            _context18.n = 5;
            break;
          case 4:
            _context18.n = 5;
            return idb.remove(AUTO_SYNC_KEY);
          case 5:
            return _context18.a(2);
        }
      }, _callee17);
    }));
    return function refreshAutoSyncFlag() {
      return _ref31.apply(this, arguments);
    };
  }();
  var processAndStoreFile = /*#__PURE__*/function () {
    var _ref32 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(file, type) {
      var options,
        _options$fileHandle,
        fileHandle,
        _options$bindHandle,
        bindHandle,
        _options$silentStatus,
        silentStatus,
        parsedData,
        inMemoryRowsCount,
        latestStoredData,
        mergedData,
        saved,
        _args19 = arguments,
        _t16,
        _t17,
        _t18;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.p = _context19.n) {
          case 0:
            options = _args19.length > 2 && _args19[2] !== undefined ? _args19[2] : {};
            _options$fileHandle = options.fileHandle, fileHandle = _options$fileHandle === void 0 ? null : _options$fileHandle, _options$bindHandle = options.bindHandle, bindHandle = _options$bindHandle === void 0 ? false : _options$bindHandle, _options$silentStatus = options.silentStatus, silentStatus = _options$silentStatus === void 0 ? false : _options$silentStatus;
            if (file) {
              _context19.n = 1;
              break;
            }
            return _context19.a(2, false);
          case 1:
            setIsLoading(true);
            if (statusInfo.loading) updateLoadingStatus(type === 'sales' ? 'กำลังอ่านไฟล์ยอดขาย...' : 'กำลังอ่านไฟล์เป้าหมาย...', Math.max(Number(statusInfo.progress || 0), 62), true);else startLoadingStatus(type === 'sales' ? 'กำลังเตรียมอ่านไฟล์ยอดขาย...' : 'กำลังเตรียมอ่านไฟล์เป้าหมาย...', 12, true);
            _context19.n = 2;
            return processFile(file, type);
          case 2:
            parsedData = _context19.v;
            if (parsedData) {
              _context19.n = 3;
              break;
            }
            setIsLoading(false);
            return _context19.a(2, false);
          case 3:
            inMemoryRowsCount = (allData.monthly || []).length + (allData.yearly || []).length + (allData.targets || []).length;
            if (!(inMemoryRowsCount > 0)) {
              _context19.n = 4;
              break;
            }
            _t16 = allData;
            _context19.n = 7;
            break;
          case 4:
            _context19.n = 5;
            return idb.load(activeDataKey);
          case 5:
            _t17 = _context19.v;
            if (_t17) {
              _context19.n = 6;
              break;
            }
            _t17 = allData;
          case 6:
            _t16 = _t17;
          case 7:
            latestStoredData = _t16;
            mergedData = mergeParsedDataByType(latestStoredData, type, parsedData);
            setAllData(mergedData);
            persistUploadedFileName(type, file.name || '');
            setFilters(buildLockedFiltersState(lockedFilters));
            if (type === 'sales') setRepeatGapFilters(createEmptyRepeatGapFilters());
            updateLoadingStatus(type === 'sales' ? 'อ่านไฟล์ยอดขายสำเร็จ กำลังบันทึกข้อมูล...' : 'อ่านไฟล์เป้าหมายสำเร็จ กำลังบันทึกข้อมูล...', 88, false);
            _context19.n = 8;
            return saveToStorage(mergedData);
          case 8:
            saved = _context19.v;
            if (saved) {
              _context19.n = 9;
              break;
            }
            finishLoadingStatus(type === 'sales' ? 'บันทึกข้อมูลยอดขายไม่สำเร็จ' : 'บันทึกข้อมูลเป้าหมายไม่สำเร็จ', 'error');
            setIsLoading(false);
            return _context19.a(2, false);
          case 9:
            if (!(bindHandle && fileHandle)) {
              _context19.n = 14;
              break;
            }
            _context19.p = 10;
            _context19.n = 11;
            return idb.saveRaw(fileHandle, FILE_HANDLE_KEYS[type]);
          case 11:
            _context19.n = 12;
            return refreshAutoSyncFlag();
          case 12:
            _context19.n = 14;
            break;
          case 13:
            _context19.p = 13;
            _t18 = _context19.v;
            console.error(_t18);
            finishLoadingStatus('อัปโหลดสำเร็จ แต่ผูกไฟล์อัตโนมัติไม่สำเร็จ', 'error');
            setIsLoading(false);
            return _context19.a(2, true);
          case 14:
            if (!silentStatus) {
              if (bindHandle && fileHandle) finishLoadingStatus("\u0E2D\u0E31\u0E1B\u0E42\u0E2B\u0E25\u0E14".concat(type === 'sales' ? ' Sales' : ' Target', " \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E41\u0E25\u0E30\u0E1C\u0E39\u0E01\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E2D\u0E31\u0E15\u0E42\u0E19\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E49\u0E27"), 'success');else finishLoadingStatus("\u0E2D\u0E31\u0E1B\u0E42\u0E2B\u0E25\u0E14".concat(type === 'sales' ? ' Sales' : ' Target', " \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08"), 'success');
            } else finishLoadingStatus(type === 'sales' ? 'โหลดข้อมูลยอดขายสำเร็จ' : 'โหลดข้อมูลเป้าหมายสำเร็จ', 'success');
            setIsLoading(false);
            return _context19.a(2, true);
        }
      }, _callee18, null, [[10, 13]]);
    }));
    return function processAndStoreFile(_x18, _x19) {
      return _ref32.apply(this, arguments);
    };
  }();
  var syncFromBoundFiles = /*#__PURE__*/function () {
    var _ref33 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
      var silentStatus,
        autoSyncEnabled,
        nextData,
        updated,
        anyHandle,
        _i2,
        _arr,
        type,
        handleKey,
        fileHandle,
        permission,
        file,
        parsedData,
        _args20 = arguments,
        _t19;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.p = _context20.n) {
          case 0:
            silentStatus = _args20.length > 0 && _args20[0] !== undefined ? _args20[0] : false;
            _context20.n = 1;
            return idb.load(AUTO_SYNC_KEY);
          case 1:
            autoSyncEnabled = _context20.v;
            if (!(!autoSyncEnabled || !hasFileSystemAccess)) {
              _context20.n = 2;
              break;
            }
            return _context20.a(2, false);
          case 2:
            nextData = _objectSpread({}, allData);
            updated = false;
            anyHandle = false;
            _i2 = 0, _arr = ['sales', 'target'];
          case 3:
            if (!(_i2 < _arr.length)) {
              _context20.n = 14;
              break;
            }
            type = _arr[_i2];
            handleKey = FILE_HANDLE_KEYS[type];
            _context20.n = 4;
            return idb.load(handleKey);
          case 4:
            fileHandle = _context20.v;
            if (fileHandle) {
              _context20.n = 5;
              break;
            }
            return _context20.a(3, 13);
          case 5:
            anyHandle = true;
            _context20.p = 6;
            if (!fileHandle.queryPermission) {
              _context20.n = 8;
              break;
            }
            _context20.n = 7;
            return fileHandle.queryPermission({
              mode: 'read'
            });
          case 7:
            permission = _context20.v;
            if (!(permission !== 'granted')) {
              _context20.n = 8;
              break;
            }
            return _context20.a(3, 13);
          case 8:
            _context20.n = 9;
            return fileHandle.getFile();
          case 9:
            file = _context20.v;
            _context20.n = 10;
            return processFile(file, type);
          case 10:
            parsedData = _context20.v;
            if (parsedData) {
              _context20.n = 11;
              break;
            }
            return _context20.a(3, 13);
          case 11:
            nextData = mergeParsedDataByType(nextData, type, parsedData);
            persistUploadedFileName(type, file.name || '');
            updated = true;
            _context20.n = 13;
            break;
          case 12:
            _context20.p = 12;
            _t19 = _context20.v;
            console.error(_t19);
          case 13:
            _i2++;
            _context20.n = 3;
            break;
          case 14:
            if (anyHandle) {
              _context20.n = 15;
              break;
            }
            return _context20.a(2, false);
          case 15:
            if (updated) {
              _context20.n = 16;
              break;
            }
            return _context20.a(2, false);
          case 16:
            setAllData(nextData);
            setFilters(buildLockedFiltersState(lockedFilters));
            setRepeatGapFilters(createEmptyRepeatGapFilters());
            _context20.n = 17;
            return idb.save(nextData, activeDataKey);
          case 17:
            setIsUsingSavedData(true);
            if (!silentStatus) showStatus('อัปเดตข้อมูลล่าสุดจากไฟล์ที่ผูกไว้แล้ว', 'success');
            return _context20.a(2, true);
        }
      }, _callee19, null, [[6, 12]]);
    }));
    return function syncFromBoundFiles() {
      return _ref33.apply(this, arguments);
    };
  }();
  var openFilePickerForType = /*#__PURE__*/function () {
    var _ref34 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(type) {
      var fallbackInput, _yield$window$showOpe, _yield$window$showOpe2, fileHandle, file, _t20;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.p = _context21.n) {
          case 0:
            if (!useDirectUploadInput) {
              _context21.n = 1;
              break;
            }
            fallbackInput = type === 'sales' ? salesInputRef.current : targetInputRef.current;
            if (fallbackInput) {
              fallbackInput.value = '';
              fallbackInput.click();
            }
            return _context21.a(2);
          case 1:
            _context21.p = 1;
            _context21.n = 2;
            return window.showOpenFilePicker({
              multiple: false,
              types: [{
                description: 'Excel / CSV',
                accept: {
                  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
                  'application/vnd.ms-excel': ['.xls'],
                  'text/csv': ['.csv']
                }
              }]
            });
          case 2:
            _yield$window$showOpe = _context21.v;
            _yield$window$showOpe2 = _slicedToArray(_yield$window$showOpe, 1);
            fileHandle = _yield$window$showOpe2[0];
            if (fileHandle) {
              _context21.n = 3;
              break;
            }
            return _context21.a(2);
          case 3:
            _context21.n = 4;
            return fileHandle.getFile();
          case 4:
            file = _context21.v;
            _context21.n = 5;
            return processAndStoreFile(file, type, {
              fileHandle: fileHandle,
              bindHandle: true,
              silentStatus: false
            });
          case 5:
            _context21.n = 8;
            break;
          case 6:
            _context21.p = 6;
            _t20 = _context21.v;
            if (!(_t20 && _t20.name === 'AbortError')) {
              _context21.n = 7;
              break;
            }
            return _context21.a(2);
          case 7:
            console.error(_t20);
            showStatus('เลือกไฟล์ไม่สำเร็จ', 'error');
          case 8:
            return _context21.a(2);
        }
      }, _callee20, null, [[1, 6]]);
    }));
    return function openFilePickerForType(_x20) {
      return _ref34.apply(this, arguments);
    };
  }();
  var handleFileUpload = /*#__PURE__*/function () {
    var _ref35 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(event, type) {
      var file;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.n) {
          case 0:
            file = event.target.files[0];
            if (file) {
              _context22.n = 1;
              break;
            }
            return _context22.a(2);
          case 1:
            _context22.n = 2;
            return processAndStoreFile(file, type, {
              bindHandle: false,
              silentStatus: false
            });
          case 2:
            event.target.value = '';
          case 3:
            return _context22.a(2);
        }
      }, _callee21);
    }));
    return function handleFileUpload(_x21, _x22) {
      return _ref35.apply(this, arguments);
    };
  }();
  var buildFileFromBridgePayload = function buildFileFromBridgePayload(payload, fallbackName) {
    if (!payload || _typeof(payload) !== 'object') return null;
    var name = String(payload.name || fallbackName || 'upload.xlsx').trim() || fallbackName || 'upload.xlsx';
    var mimeType = String(payload.mimeType || 'application/octet-stream');
    var rawBuffer = payload.buffer;
    if (!rawBuffer) return null;
    if (rawBuffer instanceof ArrayBuffer) return new File([rawBuffer], name, {
      type: mimeType
    });
    if (ArrayBuffer.isView(rawBuffer)) {
      var slice = rawBuffer.buffer.slice(rawBuffer.byteOffset, rawBuffer.byteOffset + rawBuffer.byteLength);
      return new File([slice], name, {
        type: mimeType
      });
    }
    return null;
  };
  var replyBridgeMessage = function replyBridgeMessage(event) {
    var payload = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    try {
      if (event && event.source && typeof event.source.postMessage === 'function') {
        event.source.postMessage(_objectSpread({
          scope: 'pcg-dashboard',
          dashboard: 'sales'
        }, payload), '*');
      }
    } catch (_err) {
      // ignore message reply failures
    }
  };
  var exportSalesDatabase = function exportSalesDatabase() {
    try {
      var monthlySource = allData.monthly || [];
      var yearlySource = effectiveYearlyData || [];
      var allRowsCount = monthlySource.length + yearlySource.length;
      if (allRowsCount === 0) {
        showStatus('ยังไม่มีข้อมูล Sales สำหรับ Export', 'error');
        return;
      }
      var dimensionFields = ['region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'];
      var dimensionHeaders = ['ภาค', 'จังหวัด', 'เขต', 'CV', 'กลุ่ม', 'แบรนด์', 'รุ่น', 'ขนาด', 'SKU'];
      var monthlyColumns = THAI_MONTHS.map(function (label, monthIndex) {
        return {
          key: monthIndex,
          label: label
        };
      });
      var yearKeys = Array.from(new Set(yearlySource.map(function (item) {
        return String((item === null || item === void 0 ? void 0 : item.year) || '').trim();
      }).filter(Boolean))).sort(sortYearLabels);
      if (yearKeys.length === 0) yearKeys.push(normalizeYearLabel(new Date().getFullYear()));
      var monthlyYearKeys = Array.from(new Set(monthlySource.map(function (item) {
        return getYearLabelFromItem(item);
      }).filter(Boolean))).sort(sortYearLabels);
      if (monthlyYearKeys.length === 0) monthlyYearKeys.push(normalizeYearLabel(new Date().getFullYear()));
      var latestMonthlyYear = monthlyYearKeys[monthlyYearKeys.length - 1];
      var latestMonthlyYearNum = Number(latestMonthlyYear);
      var extraMonthlyYear = Number.isFinite(latestMonthlyYearNum) ? String(latestMonthlyYearNum + 1) : normalizeYearLabel((toCEYear(latestMonthlyYear) || new Date().getFullYear()) + 1);
      var exportMonthlyYears = Array.from(new Set([].concat(_toConsumableArray(monthlyYearKeys), [extraMonthlyYear]))).sort(sortYearLabels);
      if (!yearKeys.includes(extraMonthlyYear)) yearKeys.push(extraMonthlyYear);
      yearKeys.sort(sortYearLabels);
      var formatYearHeader = function formatYearHeader(yearValue) {
        var style = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'full';
        var yearText = String(yearValue || '').trim();
        if (!yearText) return 'ปี -';
        if (style === 'short') {
          var digits = yearText.replace(/\D/g, '');
          if (digits.length >= 2) return "\u0E1B\u0E35 ".concat(digits.slice(-2));
        }
        return "\u0E1B\u0E35 ".concat(yearText);
      };
      var normalizeDimensions = function normalizeDimensions(item) {
        var normalizedDimensions = {};
        dimensionFields.forEach(function (field) {
          normalizedDimensions[field] = normalizeDimensionValue(item === null || item === void 0 ? void 0 : item[field]);
        });
        return normalizedDimensions;
      };
      var getDimensionKey = function getDimensionKey(normalizedDimensions) {
        return dimensionFields.map(function (field) {
          return normalizedDimensions[field];
        }).join('||');
      };
      var sortByDimensions = function sortByDimensions(a, b) {
        for (var _i3 = 0, _dimensionFields = dimensionFields; _i3 < _dimensionFields.length; _i3++) {
          var field = _dimensionFields[_i3];
          var cmp = String(a[field] || '').localeCompare(String(b[field] || ''), 'th');
          if (cmp !== 0) return cmp;
        }
        return 0;
      };
      var buildRowsByColumns = function buildRowsByColumns(sourceRows, metricKey, getTimeValue, columnDefs, includeTotal) {
        var seedDimensionRows = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : [];
        var grouped = {};
        var ensureGroup = function ensureGroup(normalizedDimensions) {
          var dimKey = getDimensionKey(normalizedDimensions);
          if (!grouped[dimKey]) grouped[dimKey] = _objectSpread(_objectSpread({}, normalizedDimensions), {}, {
            values: {}
          });
        };
        seedDimensionRows.forEach(function (seedItem) {
          return ensureGroup(normalizeDimensions(seedItem));
        });
        sourceRows.forEach(function (item) {
          var timeValue = getTimeValue(item);
          if (timeValue === null || timeValue === undefined || timeValue === '') return;
          var normalizedDimensions = normalizeDimensions(item);
          var dimKey = getDimensionKey(normalizedDimensions);
          ensureGroup(normalizedDimensions);
          var metricValue = parseNumericValue(item === null || item === void 0 ? void 0 : item[metricKey]);
          if (!metricValue) return;
          var valueKey = String(timeValue);
          grouped[dimKey].values[valueKey] = (grouped[dimKey].values[valueKey] || 0) + metricValue;
        });
        return Object.values(grouped).sort(sortByDimensions).map(function (groupItem) {
          var values = columnDefs.map(function (column) {
            return column.duplicate ? 0 : groupItem.values[String(column.key)] || 0;
          });
          var baseRow = dimensionFields.map(function (field) {
            return groupItem[field];
          });
          if (!includeTotal) return [].concat(_toConsumableArray(baseRow), _toConsumableArray(values));
          var total = values.reduce(function (sum, value) {
            return sum + value;
          }, 0);
          return [].concat(_toConsumableArray(baseRow), _toConsumableArray(values), [total]);
        });
      };
      var createSheet = function createSheet(headers, rows) {
        var leadingBlankCols = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
        var leadingBlankRows = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
        var leading = Array.from({
          length: leadingBlankCols
        }, function () {
          return '';
        });
        var headerRow = [].concat(leading, _toConsumableArray(headers));
        var blankRows = Array.from({
          length: leadingBlankRows
        }, function () {
          return Array.from({
            length: headerRow.length
          }, function () {
            return '';
          });
        });
        var sheetRows = [].concat(blankRows, [headerRow], _toConsumableArray(rows.map(function (row) {
          return [].concat(leading, _toConsumableArray(row));
        })));
        return XLSX.utils.aoa_to_sheet(sheetRows);
      };
      var yearlyColumnsBaht = yearKeys.map(function (year) {
        return {
          key: year,
          label: formatYearHeader(year, 'full')
        };
      });
      var yearlyColumnsShort = yearKeys.map(function (year) {
        return {
          key: year,
          label: formatYearHeader(year, 'short')
        };
      });
      var yearlyHeadersBaht = [].concat(dimensionHeaders, _toConsumableArray(yearlyColumnsBaht.map(function (column) {
        return column.label;
      })), ['รวม']);
      var yearlyHeadersQty = [].concat(dimensionHeaders, _toConsumableArray(yearlyColumnsShort.map(function (column) {
        return column.label;
      })), ['รวม']);
      var yearlyHeadersTon = [].concat(dimensionHeaders, _toConsumableArray(yearlyColumnsShort.map(function (column) {
        return column.label;
      })), ['รวม']);
      var monthlyHeaders = [].concat(dimensionHeaders, _toConsumableArray(monthlyColumns.map(function (column) {
        return column.label;
      })), ['รวม']);
      var getYearValue = function getYearValue(item) {
        var yearValue = String((item === null || item === void 0 ? void 0 : item.year) || '').trim();
        return yearValue || null;
      };
      var getMonthValue = function getMonthValue(item) {
        var monthIndex = getMonthIndexFromItem(item);
        if (monthIndex === null || monthIndex < 0 || monthIndex > 11) return null;
        return monthIndex;
      };
      var yearlyQtyRows = buildRowsByColumns(yearlySource, 'qty', getYearValue, yearlyColumnsShort, true);
      var yearlyBahtRows = buildRowsByColumns(yearlySource, 'sales', getYearValue, yearlyColumnsBaht, true);
      var yearlyTonRows = buildRowsByColumns(yearlySource, 'ton', getYearValue, yearlyColumnsShort, true);
      var monthlyRowsByYear = {};
      exportMonthlyYears.forEach(function (yearLabel) {
        monthlyRowsByYear[yearLabel] = monthlySource.filter(function (item) {
          return getYearLabelFromItem(item) === yearLabel;
        });
      });
      var latestTemplateRows = monthlyRowsByYear[latestMonthlyYear] && monthlyRowsByYear[latestMonthlyYear].length > 0 ? monthlyRowsByYear[latestMonthlyYear] : monthlySource.length > 0 ? monthlySource : yearlySource;
      var getSeedRowsForMonthlyYear = function getSeedRowsForMonthlyYear(yearLabel) {
        var ownRows = monthlyRowsByYear[yearLabel] || [];
        if (ownRows.length > 0) return ownRows;
        return latestTemplateRows;
      };
      var sheets = [{
        name: 'ชิ้น',
        headers: yearlyHeadersQty,
        rows: yearlyQtyRows,
        leadingBlankCols: 2,
        leadingBlankRows: 3
      }, {
        name: 'บาท',
        headers: yearlyHeadersBaht,
        rows: yearlyBahtRows,
        leadingBlankCols: 2,
        leadingBlankRows: 2
      }, {
        name: 'ตัน',
        headers: yearlyHeadersTon,
        rows: yearlyTonRows,
        leadingBlankCols: 3,
        leadingBlankRows: 4
      }];
      exportMonthlyYears.forEach(function (yearLabel) {
        var monthlyRowsInYear = monthlyRowsByYear[yearLabel] || [];
        var seedRows = getSeedRowsForMonthlyYear(yearLabel);
        var rowsBaht = buildRowsByColumns(monthlyRowsInYear, 'sales', getMonthValue, monthlyColumns, true, seedRows);
        var rowsTon = buildRowsByColumns(monthlyRowsInYear, 'ton', getMonthValue, monthlyColumns, true, seedRows);
        var rowsQty = buildRowsByColumns(monthlyRowsInYear, 'qty', getMonthValue, monthlyColumns, true, seedRows);
        sheets.push({
          name: "\u0E40\u0E14\u0E37\u0E2D\u0E19 \u0E1A\u0E32\u0E17 ".concat(yearLabel),
          headers: monthlyHeaders,
          rows: rowsBaht,
          leadingBlankCols: 1,
          leadingBlankRows: 1
        });
        sheets.push({
          name: "\u0E40\u0E14\u0E37\u0E2D\u0E19 \u0E15\u0E31\u0E19 ".concat(yearLabel),
          headers: monthlyHeaders,
          rows: rowsTon,
          leadingBlankCols: 0,
          leadingBlankRows: 1
        });
        sheets.push({
          name: "\u0E40\u0E14\u0E37\u0E2D\u0E19 \u0E0A\u0E34\u0E49\u0E19 ".concat(yearLabel),
          headers: monthlyHeaders,
          rows: rowsQty,
          leadingBlankCols: 0,
          leadingBlankRows: 1
        });
      });
      var workbook = XLSX.utils.book_new();
      sheets.forEach(function (sheet) {
        var ws = createSheet(sheet.headers, sheet.rows, sheet.leadingBlankCols || 0, sheet.leadingBlankRows || 0);
        XLSX.utils.book_append_sheet(workbook, ws, sheet.name);
      });
      var now = new Date();
      var timestamp = "".concat(now.getFullYear()).concat(String(now.getMonth() + 1).padStart(2, '0')).concat(String(now.getDate()).padStart(2, '0'), "_").concat(String(now.getHours()).padStart(2, '0')).concat(String(now.getMinutes()).padStart(2, '0'));
      XLSX.writeFile(workbook, "Sales_Database_".concat(timestamp, ".xlsx"), {
        compression: true,
        bookSST: true
      });
      showStatus("Export \u0E44\u0E1F\u0E25\u0E4C\u0E10\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Sales \u0E41\u0E25\u0E49\u0E27 (\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E0A\u0E35\u0E15\u0E23\u0E32\u0E22\u0E40\u0E14\u0E37\u0E2D\u0E19\u0E16\u0E36\u0E07\u0E1B\u0E35 ".concat(extraMonthlyYear, ")"), 'success');
    } catch (err) {
      console.error(err);
      showStatus('Export ข้อมูล Sales ไม่สำเร็จ', 'error');
    }
  };
  var exportTargetTemplate = function exportTargetTemplate() {
    try {
      var rawTargetSource = (targetData || []).filter(function (item) {
        return item && _typeof(item) === 'object' && (item.targetLevel || 'total') !== 'brand';
      });
      if (rawTargetSource.length === 0) {
        showStatus('ยังไม่มีข้อมูล Target สำหรับสร้างแบบฟอร์ม', 'error');
        return;
      }
      var dimensionFields = ['region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'];
      var dimensionHeaders = ['ภาค', 'จังหวัด', 'เขต', 'CV', 'กลุ่มสินค้า', 'แบรนด์', 'รุ่น', 'ขนาด', 'SKU'];
      var monthlyColumns = THAI_MONTHS.map(function (label, monthIndex) {
        return {
          key: monthIndex,
          label: label
        };
      });
      var buildTargetDimensionValue = function buildTargetDimensionValue(item, field) {
        var value = normalizeDimensionValue(item === null || item === void 0 ? void 0 : item[field]);
        if (value === '-' || value === 'Total Target' || value === 'Target Brand' || value === 'Total') return '';
        return value;
      };
      var normalizeTemplateTargetDimensions = function normalizeTemplateTargetDimensions(item) {
        var normalized = {};
        dimensionFields.forEach(function (field) {
          normalized[field] = buildTargetDimensionValue(item, field);
        });
        if (!normalized.region && normalized.district) normalized.region = getRegionFromDistrict(normalized.district);
        return normalized;
      };
      var getDimensionKey = function getDimensionKey(normalizedDimensions) {
        return dimensionFields.map(function (field) {
          return String(normalizedDimensions[field] || '');
        }).join('||');
      };
      var sortByDimensions = function sortByDimensions(a, b) {
        for (var idx = 0; idx < dimensionFields.length; idx++) {
          var field = dimensionFields[idx];
          var cmp = String(a[field] || '').localeCompare(String(b[field] || ''), 'th');
          if (cmp !== 0) return cmp;
        }
        return 0;
      };
      var getTargetMetricValue = function getTargetMetricValue(item, metric) {
        if (metric === 'ton') return parseNumericValue(item === null || item === void 0 ? void 0 : item.targetTon);
        return parseNumericValue((item === null || item === void 0 ? void 0 : item.targetValue) !== undefined ? item === null || item === void 0 ? void 0 : item.targetValue : item === null || item === void 0 ? void 0 : item.target);
      };
      var buildRowsByColumns = function buildRowsByColumns(sourceRows, metric, getTimeValue, columnDefs, seedRows) {
        var grouped = {};
        var ensureGroup = function ensureGroup(normalizedDimensions) {
          var dimKey = getDimensionKey(normalizedDimensions);
          if (!grouped[dimKey]) grouped[dimKey] = {
            region: normalizedDimensions.region || '',
            province: normalizedDimensions.province || '',
            district: normalizedDimensions.district || '',
            cv: normalizedDimensions.cv || '',
            group: normalizedDimensions.group || '',
            brand: normalizedDimensions.brand || '',
            model: normalizedDimensions.model || '',
            size: normalizedDimensions.size || '',
            sku: normalizedDimensions.sku || '',
            values: {}
          };
        };
        (seedRows || []).forEach(function (seedItem) {
          ensureGroup(normalizeTemplateTargetDimensions(seedItem));
        });
        (sourceRows || []).forEach(function (item) {
          var timeValue = getTimeValue(item);
          if (timeValue === null || timeValue === undefined || timeValue === '') return;
          var normalizedDimensions = normalizeTemplateTargetDimensions(item);
          var dimKey = getDimensionKey(normalizedDimensions);
          ensureGroup(normalizedDimensions);
          var metricValue = getTargetMetricValue(item, metric);
          if (!metricValue) return;
          var valueKey = String(timeValue);
          grouped[dimKey].values[valueKey] = (grouped[dimKey].values[valueKey] || 0) + metricValue;
        });
        return Object.values(grouped).sort(sortByDimensions).map(function (groupItem) {
          var values = columnDefs.map(function (column) {
            return groupItem.values[String(column.key)] || 0;
          });
          var total = values.reduce(function (sum, value) {
            return sum + value;
          }, 0);
          return [].concat(_toConsumableArray(dimensionFields.map(function (field) {
            return groupItem[field] || '';
          })), _toConsumableArray(values), [total]);
        });
      };
      var createSheet = function createSheet(headers, rows) {
        var ws = XLSX.utils.aoa_to_sheet([headers].concat(_toConsumableArray(rows)));
        var baseWidths = [14, 14, 16, 26, 20, 24, 18, 16, 18];
        var timeWidths = Array.from({
          length: Math.max(headers.length - baseWidths.length - 1, 0)
        }, function () {
          return 12;
        });
        ws['!cols'] = [].concat(_toConsumableArray(baseWidths.map(function (wch) {
          return {
            wch: wch
          };
        })), _toConsumableArray(timeWidths.map(function (wch) {
          return {
            wch: wch
          };
        })), [{
          wch: 14
        }]);
        return ws;
      };
      var createInstructionSheet = function createInstructionSheet() {
        var rows = [['หัวข้อ', 'รายละเอียด'], ['การใช้งาน', 'ใช้ไฟล์นี้เป็นแบบฟอร์มกรอก Target และอัปโหลดกลับเข้าระบบได้'], ['หลักการกรอก', 'แนะนำให้กรอก Target ระดับภาค/เขตเป็นหลัก เพื่อให้ dashboard เทียบ Target ได้เสถียร'], ['Target รายแบรนด์', 'ถ้ามีแบรนด์รวม เช่น SmartHeart + M&B ให้เว้น Target รายแบรนด์ไว้ก่อน และใช้ Target ระดับเขต/ภาคแทน'], ['ชีตรายเดือน', 'กรอกในชีต Target บาท รายเดือน <ปี> และ Target ตัน รายเดือน <ปี> โดยใช้คอลัมน์ ม.ค. - ธ.ค.'], ['ชีตรายปี', 'กรอกในชีต Target บาท รายปี และ Target ตัน รายปี โดยใช้คอลัมน์ ปี 2569, ปี 2570 ...'], ['คอลัมน์มิติ', 'ภาค / จังหวัด / เขต / CV / กลุ่มสินค้า / แบรนด์ / รุ่น / ขนาด / SKU กรอกเท่าที่จำเป็น ที่เหลือปล่อยว่างได้'], ['ข้อมูลเดิม', 'แถวที่มีอยู่แล้วถูกเติมจากข้อมูล Target ปัจจุบัน เพื่อให้คุณแก้ไขหรือเติมส่วนที่ขาดได้ทันที']];
        var ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{
          wch: 20
        }, {
          wch: 120
        }];
        return ws;
      };
      var getMonthValue = function getMonthValue(item) {
        var monthIndex = getMonthIndexFromItem(item);
        if (monthIndex === null || monthIndex < 0 || monthIndex > 11) return null;
        return monthIndex;
      };
      var getYearValue = function getYearValue(item) {
        var yearLabel = String(getYearLabelFromItem(item) || item && item.year || '').trim();
        return yearLabel || null;
      };
      var monthlyTargets = rawTargetSource.filter(function (item) {
        var monthIndex = getMonthIndexFromItem(item);
        return monthIndex !== null && monthIndex >= 0 && monthIndex <= 11;
      });
      var yearlyTargets = rawTargetSource.filter(function (item) {
        var monthIndex = getMonthIndexFromItem(item);
        return monthIndex === null || monthIndex < 0 || monthIndex > 11;
      });
      var monthlyYearKeys = Array.from(new Set(monthlyTargets.map(function (item) {
        return getYearLabelFromItem(item);
      }).filter(Boolean))).sort(sortYearLabels);
      var yearlyKeys = Array.from(new Set(yearlyTargets.map(function (item) {
        return String((item === null || item === void 0 ? void 0 : item.year) || '').trim();
      }).filter(Boolean))).sort(sortYearLabels);
      if (monthlyYearKeys.length === 0 && yearlyKeys.length > 0) monthlyYearKeys = yearlyKeys.slice(-1);
      if (monthlyYearKeys.length === 0) monthlyYearKeys = [normalizeYearLabel(new Date().getFullYear())];
      if (yearlyKeys.length === 0) yearlyKeys = monthlyYearKeys.slice();
      var latestMonthlyYear = monthlyYearKeys[monthlyYearKeys.length - 1];
      var getSeedRowsForMonthlyYear = function getSeedRowsForMonthlyYear(yearLabel) {
        var ownRows = monthlyTargets.filter(function (item) {
          return getYearLabelFromItem(item) === yearLabel;
        });
        if (ownRows.length > 0) return ownRows;
        var fallbackRows = monthlyTargets.filter(function (item) {
          return getYearLabelFromItem(item) === latestMonthlyYear;
        });
        return fallbackRows.length > 0 ? fallbackRows : rawTargetSource;
      };
      var yearlyColumns = yearlyKeys.map(function (yearLabel) {
        return {
          key: yearLabel,
          label: "ปี ".concat(yearLabel)
        };
      });
      var monthlyHeaders = [].concat(dimensionHeaders, _toConsumableArray(monthlyColumns.map(function (column) {
        return column.label;
      })), ['รวม (อ้างอิง)']);
      var yearlyHeaders = [].concat(dimensionHeaders, _toConsumableArray(yearlyColumns.map(function (column) {
        return column.label;
      })), ['รวม (อ้างอิง)']);
      var workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, createInstructionSheet(), 'คู่มือ');
      monthlyYearKeys.forEach(function (yearLabel) {
        var monthlyRowsInYear = monthlyTargets.filter(function (item) {
          return getYearLabelFromItem(item) === yearLabel;
        });
        var seedRows = getSeedRowsForMonthlyYear(yearLabel);
        var bahtRows = buildRowsByColumns(monthlyRowsInYear, 'value', getMonthValue, monthlyColumns, seedRows);
        var tonRows = buildRowsByColumns(monthlyRowsInYear, 'ton', getMonthValue, monthlyColumns, seedRows);
        XLSX.utils.book_append_sheet(workbook, createSheet(monthlyHeaders, bahtRows), "Target บาท รายเดือน ".concat(yearLabel));
        XLSX.utils.book_append_sheet(workbook, createSheet(monthlyHeaders, tonRows), "Target ตัน รายเดือน ".concat(yearLabel));
      });
      var yearlySeedRows = yearlyTargets.length > 0 ? yearlyTargets : rawTargetSource;
      var yearlyBahtRows = buildRowsByColumns(yearlyTargets, 'value', getYearValue, yearlyColumns, yearlySeedRows);
      var yearlyTonRows = buildRowsByColumns(yearlyTargets, 'ton', getYearValue, yearlyColumns, yearlySeedRows);
      XLSX.utils.book_append_sheet(workbook, createSheet(yearlyHeaders, yearlyBahtRows), 'Target บาท รายปี');
      XLSX.utils.book_append_sheet(workbook, createSheet(yearlyHeaders, yearlyTonRows), 'Target ตัน รายปี');
      var now = new Date();
      var timestamp = "".concat(now.getFullYear()).concat(String(now.getMonth() + 1).padStart(2, '0')).concat(String(now.getDate()).padStart(2, '0'), "_").concat(String(now.getHours()).padStart(2, '0')).concat(String(now.getMinutes()).padStart(2, '0'));
      XLSX.writeFile(workbook, "Target_Template_".concat(timestamp, ".xlsx"), {
        compression: true,
        bookSST: true
      });
      showStatus('Export แบบฟอร์ม Target พร้อมข้อมูลเดิมแล้ว', 'success');
    } catch (err) {
      console.error(err);
      showStatus('Export แบบฟอร์ม Target ไม่สำเร็จ', 'error');
    }
  };
  var clearSalesOnly = /*#__PURE__*/function () {
    var _ref36 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22() {
      var newData, saved;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            newData = _objectSpread(_objectSpread({}, allData), {}, {
              monthly: [],
              yearly: [],
              salesUpdateMeta: createEmptySalesUpdateMeta()
            });
            setAllData(newData);
            persistUploadedFileName('sales', '');
            setFilters(buildLockedFiltersState(lockedFilters));
            setLastGoogleSheetSyncAt('');
            setSelectedTrendYears([]);
            setRepeatGapFilters(createEmptyRepeatGapFilters());
            _context23.n = 1;
            return idb.remove(SALES_HANDLE_KEY);
          case 1:
            _context23.n = 2;
            return refreshAutoSyncFlag();
          case 2:
            _context23.n = 3;
            return saveToStorage(newData);
          case 3:
            saved = _context23.v;
            if (saved) showStatus('ล้างข้อมูล Sales แล้ว', 'success');
          case 4:
            return _context23.a(2);
        }
      }, _callee22);
    }));
    return function clearSalesOnly() {
      return _ref36.apply(this, arguments);
    };
  }();
  var clearTargetOnly = /*#__PURE__*/function () {
    var _ref37 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23() {
      var newData, saved;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.n) {
          case 0:
            newData = _objectSpread(_objectSpread({}, allData), {}, {
              targets: []
            });
            setAllData(newData);
            persistUploadedFileName('target', '');
            setFilters(buildLockedFiltersState(lockedFilters));
            setLastGoogleTargetSyncAt('');
            _context24.n = 1;
            return idb.remove(TARGET_HANDLE_KEY);
          case 1:
            _context24.n = 2;
            return refreshAutoSyncFlag();
          case 2:
            _context24.n = 3;
            return saveToStorage(newData);
          case 3:
            saved = _context24.v;
            if (saved) showStatus('ล้างข้อมูล Target แล้ว', 'success');
          case 4:
            return _context24.a(2);
        }
      }, _callee23);
    }));
    return function clearTargetOnly() {
      return _ref37.apply(this, arguments);
    };
  }();
  useEffect(function () {
    var onBridgeMessage = /*#__PURE__*/function () {
      var _ref38 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24(event) {
        var message, importType, file, failMsg, ok, msgText;
        return _regenerator().w(function (_context25) {
          while (1) switch (_context25.n) {
            case 0:
              message = event === null || event === void 0 ? void 0 : event.data;
              if (!(!message || message.scope !== 'pcg-dashboard')) {
                _context25.n = 1;
                break;
              }
              return _context25.a(2);
            case 1:
              if (!(message.target && message.target !== 'sales')) {
                _context25.n = 2;
                break;
              }
              return _context25.a(2);
            case 2:
              importType = message.type === 'pcg-import-sales' ? 'sales' : message.type === 'pcg-import-target' ? 'target' : '';
              if (!importType) {
                _context25.n = 5;
                break;
              }
              file = buildFileFromBridgePayload(message.payload, importType === 'sales' ? 'sales.xlsx' : 'target.xlsx');
              if (file) {
                _context25.n = 3;
                break;
              }
              failMsg = "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E1F\u0E25\u0E4C ".concat(importType, " \u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07");
              showStatus(failMsg, 'error');
              replyBridgeMessage(event, {
                type: 'pcg-import-result',
                dataset: importType,
                ok: false,
                message: failMsg
              });
              return _context25.a(2);
            case 3:
              _context25.n = 4;
              return processAndStoreFile(file, importType, {
                bindHandle: false,
                silentStatus: true
              });
            case 4:
              ok = _context25.v;
              msgText = ok ? "\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32 ".concat(importType === 'sales' ? 'Sales' : 'Target', " \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 (").concat(file.name, ")") : "\u0E19\u0E33\u0E40\u0E02\u0E49\u0E32 ".concat(importType === 'sales' ? 'Sales' : 'Target', " \u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
              showStatus(msgText, ok ? 'success' : 'error');
              replyBridgeMessage(event, {
                type: 'pcg-import-result',
                dataset: importType,
                ok: ok,
                message: msgText
              });
              return _context25.a(2);
            case 5:
              if (!(message.type === 'pcg-clear-sales')) {
                _context25.n = 7;
                break;
              }
              _context25.n = 6;
              return clearSalesOnly();
            case 6:
              replyBridgeMessage(event, {
                type: 'pcg-clear-result',
                dataset: 'sales',
                ok: true,
                message: 'ล้าง Sales แล้ว'
              });
              return _context25.a(2);
            case 7:
              if (!(message.type === 'pcg-clear-target')) {
                _context25.n = 9;
                break;
              }
              _context25.n = 8;
              return clearTargetOnly();
            case 8:
              replyBridgeMessage(event, {
                type: 'pcg-clear-result',
                dataset: 'target',
                ok: true,
                message: 'ล้าง Target แล้ว'
              });
              return _context25.a(2);
            case 9:
              if (!(message.type === 'pcg-clear-all')) {
                _context25.n = 11;
                break;
              }
              _context25.n = 10;
              return clearStorage();
            case 10:
              replyBridgeMessage(event, {
                type: 'pcg-clear-result',
                dataset: 'all',
                ok: true,
                message: 'ล้างข้อมูลทั้งหมดแล้ว'
              });
            case 11:
              return _context25.a(2);
          }
        }, _callee24);
      }));
      return function onBridgeMessage(_x23) {
        return _ref38.apply(this, arguments);
      };
    }();
    window.addEventListener('message', onBridgeMessage);
    return function () {
      return window.removeEventListener('message', onBridgeMessage);
    };
  }, [allData, processAndStoreFile, clearSalesOnly, clearTargetOnly, clearStorage]);
  useEffect(function () {
    if (isLoading) return;
    if (didAutoSyncRef.current) return;
    didAutoSyncRef.current = true;
    return;
  }, [isLoading]);
  var handleFilterChange = function handleFilterChange(key, val) {
    if (lockedFilters[key] && lockedFilters[key].length > 0) return;
    setFilters(function (prev) {
      var next = _objectSpread({}, prev);
      if (!val || val.length === 0) delete next[key];else next[key] = val;
      return mergeFiltersWithLocks(next, lockedFilters);
    });
  };
  var handleRepeatGapFilterChange = function handleRepeatGapFilterChange(key, val) {
    setRepeatGapFilters(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, val));
    });
  };
  var clearRepeatGapFilters = function clearRepeatGapFilters() {
    setRepeatGapFilters(createEmptyRepeatGapFilters());
  };
  useEffect(function () {
    if (viewMode === 'monthly') return;
    setFilters(function (prev) {
      if (!prev.month || prev.month.length === 0) return prev;
      var next = _objectSpread({}, prev);
      delete next.month;
      return next;
    });
  }, [viewMode]);
  var getFilterItemValue = function getFilterItemValue(item, key) {
    if (key === 'month') {
      var monthIndex = getMonthIndexFromItem(item);
      if (monthIndex === null || monthIndex < 0 || monthIndex > 11) return null;
      return THAI_MONTHS[monthIndex];
    }
    return item === null || item === void 0 ? void 0 : item[key];
  };
  var matchesFilters = function matchesFilters(item) {
    var isTarget = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    var ignoredFilterKeys = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
    return Object.entries(filters).every(function (_ref40) {
      var _ref41 = _slicedToArray(_ref40, 2),
        k = _ref41[0],
        v = _ref41[1];
      if ((ignoredFilterKeys || []).includes(k)) return true;
      if (!v || v.length === 0) return true;
      var itemValue = getFilterItemValue(item, k);
      if (k === 'month') {
        if (!itemValue) return isTarget;
        return v.includes(itemValue);
      }
      if (isTarget && (item.targetLevel || 'total') === 'total' && TARGET_RELAXED_FILTER_KEYS.includes(k)) {
        return true;
      }
      if (isTarget && k === 'district') {
        var normalizedTargetDistrict = normalizeTargetDistrictFilterName(itemValue);
        var selectedDistricts = v.map(function (selectedDistrict) {
          return normalizeTargetDistrictFilterName(selectedDistrict);
        }).filter(Boolean);
        if ((item.targetLevel || 'total') === 'district') {
          return selectedDistricts.includes(normalizedTargetDistrict);
        }
        if (normalizedTargetDistrict === 'NORTHEAST') {
          return selectedDistricts.some(function (selectedDistrict) {
            return /^NE\.3\/[1-8]$/i.test(String(selectedDistrict || '')) || selectedDistrict === 'NORTHEAST';
          });
        }
        if (normalizedTargetDistrict === 'Van Sales NE') {
          return selectedDistricts.includes('Van Sales NE');
        }
      }
      if (isTarget && (itemValue === null || itemValue === undefined || itemValue === '' || itemValue === '-')) {
        return true;
      }
      return v.includes(itemValue);
    });
  };
  var filteredData = useMemo(function () {
    return rawData.filter(function (item) {
      return item && _typeof(item) === 'object' && matchesFilters(item, false);
    });
  }, [rawData, filters]);
  var currentFilteredSalesRowsForAI = useMemo(function () {
    return fullSalesRowsForAI.filter(function (item) {
      return item && _typeof(item) === 'object' && matchesFilters(item, false);
    });
  }, [fullSalesRowsForAI, filters]);
  var filteredTargets = useMemo(function () {
    return targetData.filter(function (item) {
      if ((item.targetLevel || 'total') === 'brand') return false;
      return matchesFilters(item, true);
    });
  }, [targetData, filters]);
  var currentFilteredTargetRowsForAI = useMemo(function () {
    return targetData.filter(function (item) {
      return item && _typeof(item) === 'object' && matchesFilters(item, true);
    });
  }, [targetData, filters]);
  var monthlyFilteredTargets = useMemo(function () {
    return filteredTargets.filter(function (item) {
      var monthIndex = getMonthIndexFromItem(item);
      return monthIndex !== null && monthIndex >= 0 && monthIndex <= 11;
    });
  }, [filteredTargets]);
  var yearlyFilteredTargets = useMemo(function () {
    return filteredTargets.filter(function (item) {
      var monthIndex = getMonthIndexFromItem(item);
      return monthIndex === null || monthIndex < 0 || monthIndex > 11;
    });
  }, [filteredTargets]);
  var getUniqueValues = function getUniqueValues(key) {
    if (lockedFilters[key] && lockedFilters[key].length > 0) return lockedFilters[key];
    var context = rawData.filter(function (item) {
      return item && _typeof(item) === 'object' && Object.entries(filters).every(function (_ref42) {
        var _ref43 = _slicedToArray(_ref42, 2),
          k = _ref43[0],
          v = _ref43[1];
        if (k === key || !v || v.length === 0) return true;
        var itemValue = getFilterItemValue(item, k);
        if (k === 'month') {
          if (!itemValue) return true;
          return v.includes(itemValue);
        }
        return v.includes(itemValue);
      });
    });
    if (key === 'month') {
      return THAI_MONTHS.filter(function (monthLabel) {
        return context.some(function (item) {
          return getFilterItemValue(item, 'month') === monthLabel;
        });
      });
    }
    return Array.from(new Set(context.map(function (i) {
      return getFilterItemValue(i, key);
    }).filter(function (value) {
      return value !== null && value !== undefined && value !== '';
    }))).sort();
  };
  var getValue = function getValue(item) {
    if (item.qty !== undefined && metricMode === 'qty') return item.qty;
    if (item.ton !== undefined && metricMode === 'ton') return item.ton;
    return item.sales || 0;
  };
  var getTarget = function getTarget(item) {
    if (!item) return 0;
    if (metricMode === 'ton') return item.targetTon || 0;
    if (metricMode === 'value') return (item.targetValue !== undefined ? item.targetValue : item.target) || 0;
    return 0;
  };
  var aggregateDistrictWithTarget = function aggregateDistrictWithTarget(sData, tData) {
    var grouped = {};
    var hasExplicitDistrictTargets = tData.some(function (item) {
      return (item.targetLevel || 'total') === 'district' && /^NE\.3\/[1-8]$/i.test(normalizeTargetDistrictFilterName(item === null || item === void 0 ? void 0 : item.district));
    });
    var normalizeName = function normalizeName(n) {
      return normalizeTargetDistrictFilterName(n) || normalizeDistrictName(n);
    };
    sData.forEach(function (item) {
      var k = normalizeName(item.district || 'Unknown');
      if (!grouped[k]) grouped[k] = {
        sales: 0,
        target: 0
      };
      grouped[k].sales += getValue(item);
    });
    tData.forEach(function (item) {
      var k = normalizeName(item.district || 'Unknown');
      var targetLevel = item.targetLevel || 'total';
      if (!grouped[k]) grouped[k] = {
        sales: 0,
        target: 0
      };
      if (metricMode === 'qty') return;
      if (String(k).toUpperCase() === 'NORTHEAST') {
        if (hasExplicitDistrictTargets && targetLevel === 'district') return;
        var neDistrictKeys = Object.keys(grouped).filter(function (name) {
          return String(name).toLowerCase().includes('ne.3/');
        });
        if (neDistrictKeys.length === 0) {
          grouped[k].target += getTarget(item);
        } else {
          var totalSalesInNe = neDistrictKeys.reduce(function (sum, districtName) {
            return sum + grouped[districtName].sales;
          }, 0);
          var defaultWeight = 1 / neDistrictKeys.length;
          neDistrictKeys.forEach(function (districtName) {
            var weight = totalSalesInNe > 0 ? grouped[districtName].sales / totalSalesInNe : defaultWeight;
            grouped[districtName].target += getTarget(item) * weight;
          });
        }
      } else {
        grouped[k].target += getTarget(item);
      }
    });
    return Object.entries(grouped).map(function (_ref46) {
      var _ref47 = _slicedToArray(_ref46, 2),
        name = _ref47[0],
        obj = _ref47[1];
      var pct = obj.target ? obj.sales / obj.target : 0;
      return {
        name: name,
        value: obj.sales,
        target: obj.target,
        percent: pct
      };
    }).sort(function (a, b) {
      return getDistrictSortIndex(a.name) - getDistrictSortIndex(b.name);
    });
  };
  var filteredMonthlyTrendData = useMemo(function () {
    return (allData.monthly || []).filter(function (item) {
      return matchesFilters(item, false);
    });
  }, [allData, filters]);
  var filteredYearlyTrendData = useMemo(function () {
    return (effectiveYearlyData || []).filter(function (item) {
      return matchesFilters(item, false);
    });
  }, [effectiveYearlyData, filters]);
  var trendMonthlyTargets = useMemo(function () {
    return monthlyFilteredTargets;
  }, [monthlyFilteredTargets]);
  var trendYearlyTargets = useMemo(function () {
    return yearlyFilteredTargets;
  }, [yearlyFilteredTargets]);
  var monthlyTrendYearsAvailable = useMemo(function () {
    return Array.from(new Set([].concat(_toConsumableArray(filteredMonthlyTrendData.map(function (item) {
      return getYearLabelFromItem(item);
    })), _toConsumableArray(trendMonthlyTargets.map(function (item) {
      return getYearLabelFromItem(item);
    })).filter(function (yearLabel) {
      return yearLabel && isReasonableYearLabel(yearLabel);
    })))).sort(sortYearLabels);
  }, [filteredMonthlyTrendData, trendMonthlyTargets]);
  var yearlyTrendYearsAvailable = useMemo(function () {
    return Array.from(new Set([].concat(_toConsumableArray(filteredYearlyTrendData.map(function (item) {
      return getYearLabelFromItem(item, false);
    })), _toConsumableArray(trendYearlyTargets.map(function (item) {
      return getYearLabelFromItem(item, false);
    })).filter(function (yearLabel) {
      return yearLabel && isReasonableYearLabel(yearLabel);
    })))).sort(sortYearLabels);
  }, [filteredYearlyTrendData, trendYearlyTargets]);
  var trendYearsAvailable = useMemo(function () {
    return viewMode === 'monthly' ? monthlyTrendYearsAvailable : yearlyTrendYearsAvailable;
  }, [viewMode, monthlyTrendYearsAvailable, yearlyTrendYearsAvailable]);
  var trendYearsDisplay = useMemo(function () {
    return _toConsumableArray(trendYearsAvailable).sort(function (a, b) {
      return sortYearLabels(b, a);
    });
  }, [trendYearsAvailable]);
  useEffect(function () {
    setSelectedTrendYears(function (prev) {
      var validPrev = (prev || []).filter(function (year) {
        return trendYearsAvailable.includes(year);
      });
      if (validPrev.length > 0) return validPrev;
      var sortedYears = _toConsumableArray(trendYearsAvailable).sort(function (a, b) {
        return sortYearLabels(b, a);
      });
      if (sortedYears.length <= 2) return sortedYears;
      return sortedYears.slice(0, 2);
    });
  }, [trendYearsAvailable]);
  var activeTrendYears = useMemo(function () {
    if (trendYearsAvailable.length === 0) return [];
    var validSelected = (selectedTrendYears || []).filter(function (year) {
      return trendYearsAvailable.includes(year);
    });
    if (validSelected.length > 0) return _toConsumableArray(validSelected).sort(function (a, b) {
      return sortYearLabels(b, a);
    });
    if (trendYearsAvailable.length <= 2) return _toConsumableArray(trendYearsAvailable).sort(function (a, b) {
      return sortYearLabels(b, a);
    });
    return _toConsumableArray(trendYearsAvailable).sort(function (a, b) {
      return sortYearLabels(b, a);
    }).slice(0, 2);
  }, [selectedTrendYears, trendYearsAvailable]);
  var salesSourceUpdateLabel = useMemo(function () {
    var metricKey = metricMode === 'qty' ? 'qty' : metricMode === 'ton' ? 'ton' : 'sales';
    var salesUpdateMeta = normalizeSalesUpdateMeta(allData && allData.salesUpdateMeta);
    if (viewMode === 'monthly') {
      var monthlyMetricMap = salesUpdateMeta.monthly && salesUpdateMeta.monthly[metricKey] ? salesUpdateMeta.monthly[metricKey] : {};
      var monthlyCandidates = activeTrendYears.length > 0 ? activeTrendYears : _toConsumableArray(trendYearsAvailable).sort(function (a, b) {
        return sortYearLabels(b, a);
      });
      for (var monthlyIndex = 0; monthlyIndex < monthlyCandidates.length; monthlyIndex++) {
        var monthlyYearLabel = monthlyCandidates[monthlyIndex];
        if (monthlyMetricMap[monthlyYearLabel]) return monthlyMetricMap[monthlyYearLabel];
      }
      return '';
    }
    var yearlyMetricMap = salesUpdateMeta.yearly && salesUpdateMeta.yearly[metricKey] ? salesUpdateMeta.yearly[metricKey] : {};
    var yearlyCandidates = activeTrendYears.length > 0 ? activeTrendYears : Object.keys(yearlyMetricMap).filter(function (key) {
      return key !== 'default';
    }).sort(function (a, b) {
      return sortYearLabels(b, a);
    });
    for (var yearlyIndex = 0; yearlyIndex < yearlyCandidates.length; yearlyIndex++) {
      var yearlyYearLabel = yearlyCandidates[yearlyIndex];
      if (yearlyMetricMap[yearlyYearLabel]) return yearlyMetricMap[yearlyYearLabel];
    }
    return yearlyMetricMap.default || '';
  }, [allData && allData.salesUpdateMeta, metricMode, viewMode, activeTrendYears, trendYearsAvailable]);
  var toggleTrendYearSelection = function toggleTrendYearSelection(yearLabel) {
    setSelectedTrendYears(function (prev) {
      var current = Array.isArray(prev) ? prev : [];
      if (current.includes(yearLabel)) {
        if (current.length <= 1) return current;
        var next = current.filter(function (year) {
          return year !== yearLabel;
        });
        return next;
      }
      return Array.from(new Set([].concat(_toConsumableArray(current), [yearLabel]))).sort(function (a, b) {
        return sortYearLabels(b, a);
      });
    });
  };
  var chartData = useMemo(function () {
    if (viewMode === 'monthly') {
      var _grouped = {};
      THAI_MONTHS.forEach(function (monthLabel, index) {
        var key = String(index).padStart(2, '0');
        _grouped[key] = {
          sortKey: key,
          name: monthLabel,
          monthIndex: index
        };
        activeTrendYears.forEach(function (yearLabel) {
          _grouped[key]["sales_".concat(yearLabel)] = 0;
          _grouped[key]["target_".concat(yearLabel)] = 0;
        });
      });
      filteredMonthlyTrendData.forEach(function (item) {
        var monthIndex = getMonthIndexFromItem(item);
        if (monthIndex === null || monthIndex < 0 || monthIndex > 11) return;
        var yearLabel = getYearLabelFromItem(item);
        if (!activeTrendYears.includes(yearLabel)) return;
        var key = String(monthIndex).padStart(2, '0');
        _grouped[key]["sales_".concat(yearLabel)] = (_grouped[key]["sales_".concat(yearLabel)] || 0) + getValue(item);
      });
      trendMonthlyTargets.forEach(function (item) {
        if (metricMode === 'qty') return;
        var monthIndex = getMonthIndexFromItem(item);
        if (monthIndex === null || monthIndex < 0 || monthIndex > 11) return;
        var yearLabel = getYearLabelFromItem(item);
        if (!activeTrendYears.includes(yearLabel)) return;
        var key = String(monthIndex).padStart(2, '0');
        _grouped[key]["target_".concat(yearLabel)] = (_grouped[key]["target_".concat(yearLabel)] || 0) + getTarget(item);
      });
      if (metricMode !== 'qty' && activeTrendYears.length > 0) {
        Object.values(_grouped).forEach(function (row) {
          activeTrendYears.forEach(function (yearLabel) {
            var salesVal = Number(row["sales_".concat(yearLabel)] || 0);
            var targetVal = Number(row["target_".concat(yearLabel)] || 0);
            row["pct_vs_target_".concat(yearLabel)] = targetVal > 0 ? salesVal / targetVal * 100 : null;
          });
        });
      }
      return Object.values(_grouped).sort(function (a, b) {
        return a.sortKey.localeCompare(b.sortKey);
      });
    }
    var grouped = {};
    var selectedYearSet = new Set(activeTrendYears || []);
    filteredData.forEach(function (item) {
      var yearLabel = getYearLabelFromItem(item, false);
      if (!yearLabel) return;
      if (selectedYearSet.size > 0 && !selectedYearSet.has(yearLabel)) return;
      if (!grouped[yearLabel]) grouped[yearLabel] = {
        sales: 0,
        target: 0,
        sortKey: yearLabel,
        name: yearLabel,
        percentAchieved: 0,
        growthPct: null
      };
      grouped[yearLabel].sales += getValue(item);
    });
    trendYearlyTargets.forEach(function (item) {
      if (metricMode === 'qty') return;
      var yearLabel = getYearLabelFromItem(item, false);
      if (selectedYearSet.size > 0 && !selectedYearSet.has(yearLabel)) return;
      if (!yearLabel) return;
      if (!grouped[yearLabel]) grouped[yearLabel] = {
        sales: 0,
        target: 0,
        sortKey: yearLabel,
        name: yearLabel,
        percentAchieved: 0,
        growthPct: null
      };
      grouped[yearLabel].target += getTarget(item);
    });
    var sorted = Object.values(grouped).sort(function (a, b) {
      return sortYearLabels(a.sortKey, b.sortKey);
    });
    for (var i = 0; i < sorted.length; i++) {
      var row = sorted[i];
      if (row.target > 0) row.percentAchieved = row.sales / row.target * 100;
      if (i > 0) {
        var prevSales = sorted[i - 1].sales;
        if (prevSales > 0) row.growthPct = (row.sales - prevSales) / prevSales * 100;
      }
    }
    return sorted;
  }, [viewMode, filteredData, filteredMonthlyTrendData, trendMonthlyTargets, trendYearlyTargets, activeTrendYears, metricMode]);
  var monthlyYearStats = useMemo(function () {
    var map = {};
    var ensureYear = function ensureYear(yearLabel) {
      if (!map[yearLabel]) map[yearLabel] = {
        year: yearLabel,
        salesByMonth: {},
        targetByMonth: {}
      };
      return map[yearLabel];
    };
    filteredMonthlyTrendData.forEach(function (item) {
      var monthIndex = getMonthIndexFromItem(item);
      if (monthIndex === null || monthIndex < 0 || monthIndex > 11) return;
      var yearLabel = getYearLabelFromItem(item);
      if (!yearLabel) return;
      var row = ensureYear(yearLabel);
      row.salesByMonth[monthIndex] = (row.salesByMonth[monthIndex] || 0) + getValue(item);
    });
    trendMonthlyTargets.forEach(function (item) {
      if (metricMode === 'qty') return;
      var monthIndex = getMonthIndexFromItem(item);
      if (monthIndex === null || monthIndex < 0 || monthIndex > 11) return;
      var yearLabel = getYearLabelFromItem(item);
      if (!yearLabel) return;
      var row = ensureYear(yearLabel);
      row.targetByMonth[monthIndex] = (row.targetByMonth[monthIndex] || 0) + getTarget(item);
    });
    var rows = Object.values(map).map(function (row) {
      var salesValues = Object.values(row.salesByMonth);
      var targetValues = Object.values(row.targetByMonth);
      var salesTotal = salesValues.reduce(function (sum, value) {
        return sum + value;
      }, 0);
      var targetTotal = targetValues.reduce(function (sum, value) {
        return sum + value;
      }, 0);
      var salesMonthCount = salesValues.filter(function (value) {
        return value > 0;
      }).length;
      var targetMonthCount = targetValues.filter(function (value) {
        return value > 0;
      }).length;
      return {
        year: row.year,
        salesTotal: salesTotal,
        targetTotal: targetTotal,
        salesMonthCount: salesMonthCount,
        targetMonthCount: targetMonthCount,
        salesAvg: salesMonthCount > 0 ? salesTotal / salesMonthCount : 0,
        targetAvg: targetMonthCount > 0 ? targetTotal / targetMonthCount : 0,
        salesByMonth: _objectSpread({}, row.salesByMonth),
        targetByMonth: _objectSpread({}, row.targetByMonth),
        growthPct: null
      };
    }).sort(function (a, b) {
      return sortYearLabels(a.year, b.year);
    });
    for (var i = 1; i < rows.length; i++) {
      var prevSales = rows[i - 1].salesTotal;
      if (prevSales > 0) rows[i].growthPct = (rows[i].salesTotal - prevSales) / prevSales * 100;
    }
    return rows;
  }, [filteredMonthlyTrendData, trendMonthlyTargets, metricMode]);
  var yearlyTrendStats = useMemo(function () {
    var rows = [];
    if (viewMode === 'monthly') {
      rows = monthlyYearStats.map(function (row) {
        return {
          year: row.year,
          total: row.salesTotal,
          growthPct: null
        };
      }).sort(function (a, b) {
        return sortYearLabels(a.year, b.year);
      });
    } else {
      var grouped = {};
      filteredYearlyTrendData.forEach(function (item) {
        var yearLabel = getYearLabelFromItem(item, false);
        if (!yearLabel) return;
        grouped[yearLabel] = (grouped[yearLabel] || 0) + getValue(item);
      });
      rows = Object.entries(grouped).map(function (_ref48) {
        var _ref49 = _slicedToArray(_ref48, 2),
          year = _ref49[0],
          total = _ref49[1];
        return {
          year: year,
          total: total,
          growthPct: null
        };
      }).sort(function (a, b) {
        return sortYearLabels(a.year, b.year);
      });
    }
    for (var i = 1; i < rows.length; i++) {
      var prev = rows[i - 1].total;
      if (prev > 0) rows[i].growthPct = (rows[i].total - prev) / prev * 100;
    }
    return rows;
  }, [viewMode, metricMode, monthlyYearStats, filteredYearlyTrendData]);
  var latestYearlyTargetPct = useMemo(function () {
    if (metricMode === 'qty') return null;
    var grouped = {};
    filteredData.forEach(function (item) {
      var yearLabel = getYearLabelFromItem(item, false);
      if (!yearLabel) return;
      if (!grouped[yearLabel]) grouped[yearLabel] = {
        year: yearLabel,
        sales: 0,
        target: 0
      };
      grouped[yearLabel].sales += getValue(item);
    });
    yearlyFilteredTargets.forEach(function (item) {
      var yearLabel = getYearLabelFromItem(item, false);
      if (!yearLabel) return;
      if (!grouped[yearLabel]) grouped[yearLabel] = {
        year: yearLabel,
        sales: 0,
        target: 0
      };
      grouped[yearLabel].target += getTarget(item);
    });
    var rows = Object.values(grouped).sort(function (a, b) {
      return sortYearLabels(a.year, b.year);
    });
    if (rows.length === 0) return null;
    var latest = rows[rows.length - 1];
    if (!latest || Number(latest.target || 0) <= 0) return null;
    return Number(latest.sales || 0) / Number(latest.target || 0) * 100;
  }, [filteredData, yearlyFilteredTargets, metricMode]);
  var latestMonthlyStats = monthlyYearStats.length > 0 ? monthlyYearStats[monthlyYearStats.length - 1] : null;
  var latestYearlyStats = yearlyTrendStats.length > 0 ? yearlyTrendStats[yearlyTrendStats.length - 1] : null;
  var latestMonthlyYoYStats = useMemo(function () {
    var _rowsSorted, _latestRow$salesByMon, _prevRow$salesByMonth;
    if (!Array.isArray(monthlyYearStats) || monthlyYearStats.length === 0) {
      return {
        latestYear: '',
        prevYear: '',
        monthIndex: null,
        growthPct: null,
        latestValue: 0,
        prevValue: 0
      };
    }
    var rowsSorted = _toConsumableArray(monthlyYearStats).sort(function (a, b) {
      return sortYearLabels(a.year, b.year);
    });
    var yearLookup = {};
    rowsSorted.forEach(function (row) {
      yearLookup[String(row.year)] = row;
    });
    var latestYear = String(((_rowsSorted = rowsSorted[rowsSorted.length - 1]) === null || _rowsSorted === void 0 ? void 0 : _rowsSorted.year) || '');
    var latestYearNum = Number(latestYear);
    var inferredPrevYear = Number.isFinite(latestYearNum) ? String(latestYearNum - 1) : '';
    var prevYear = inferredPrevYear || '';
    var latestRow = yearLookup[String(latestYear)];
    var prevRow = yearLookup[String(prevYear)];
    if (!latestRow) {
      return {
        latestYear: latestYear,
        prevYear: prevYear,
        monthIndex: null,
        growthPct: null,
        latestValue: 0,
        prevValue: 0
      };
    }
    var latestMonthIndexes = Object.keys(latestRow.salesByMonth || {}).map(function (month) {
      return Number(month);
    }).filter(function (month) {
      return Number.isInteger(month) && month >= 0 && month <= 11;
    }).sort(function (a, b) {
      return a - b;
    });
    if (latestMonthIndexes.length === 0) {
      return {
        latestYear: latestYear,
        prevYear: prevYear,
        monthIndex: null,
        growthPct: null,
        latestValue: 0,
        prevValue: 0
      };
    }
    var monthIndex = latestMonthIndexes[latestMonthIndexes.length - 1];
    var latestValue = Number(((_latestRow$salesByMon = latestRow.salesByMonth) === null || _latestRow$salesByMon === void 0 ? void 0 : _latestRow$salesByMon[monthIndex]) || 0);
    var prevValue = Number((prevRow === null || prevRow === void 0 || (_prevRow$salesByMonth = prevRow.salesByMonth) === null || _prevRow$salesByMonth === void 0 ? void 0 : _prevRow$salesByMonth[monthIndex]) || 0);
    var growthPct = prevValue > 0 ? (latestValue - prevValue) / prevValue * 100 : null;
    return {
      latestYear: latestYear,
      prevYear: prevYear,
      monthIndex: monthIndex,
      growthPct: growthPct,
      latestValue: latestValue,
      prevValue: prevValue
    };
  }, [monthlyYearStats]);
  var latestMonthlyVsPrevYearAvgStats = useMemo(function () {
    var _rowsSorted2, _latestRow$salesByMon2;
    if (!Array.isArray(monthlyYearStats) || monthlyYearStats.length === 0) {
      return {
        latestYear: '',
        prevYear: '',
        monthIndex: null,
        latestValue: 0,
        prevYearAvg: 0,
        pct: null
      };
    }
    var rowsSorted = _toConsumableArray(monthlyYearStats).sort(function (a, b) {
      return sortYearLabels(a.year, b.year);
    });
    var yearLookup = {};
    rowsSorted.forEach(function (row) {
      yearLookup[String(row.year)] = row;
    });
    var latestYear = String(((_rowsSorted2 = rowsSorted[rowsSorted.length - 1]) === null || _rowsSorted2 === void 0 ? void 0 : _rowsSorted2.year) || '');
    var latestYearNum = Number(latestYear);
    var prevYear = Number.isFinite(latestYearNum) ? String(latestYearNum - 1) : '';
    var latestRow = yearLookup[String(latestYear)];
    var prevRow = yearLookup[String(prevYear)];
    if (!latestRow) {
      return {
        latestYear: latestYear,
        prevYear: prevYear,
        monthIndex: null,
        latestValue: 0,
        prevYearAvg: 0,
        pct: null
      };
    }
    var latestMonthIndexes = Object.keys(latestRow.salesByMonth || {}).map(function (month) {
      return Number(month);
    }).filter(function (month) {
      return Number.isInteger(month) && month >= 0 && month <= 11;
    }).sort(function (a, b) {
      return a - b;
    });
    if (latestMonthIndexes.length === 0) {
      return {
        latestYear: latestYear,
        prevYear: prevYear,
        monthIndex: null,
        latestValue: 0,
        prevYearAvg: Number((prevRow === null || prevRow === void 0 ? void 0 : prevRow.salesAvg) || 0),
        pct: null
      };
    }
    var monthIndex = latestMonthIndexes[latestMonthIndexes.length - 1];
    var latestValue = Number(((_latestRow$salesByMon2 = latestRow.salesByMonth) === null || _latestRow$salesByMon2 === void 0 ? void 0 : _latestRow$salesByMon2[monthIndex]) || 0);
    var prevYearAvg = Number((prevRow === null || prevRow === void 0 ? void 0 : prevRow.salesAvg) || 0);
    return {
      latestYear: latestYear,
      prevYear: prevYear,
      monthIndex: monthIndex,
      latestValue: latestValue,
      prevYearAvg: prevYearAvg,
      pct: prevYearAvg > 0 ? (latestValue / prevYearAvg - 1) * 100 : null
    };
  }, [monthlyYearStats]);
  var formatYearShort = function formatYearShort(yearLabel) {
    var normalized = String(yearLabel || '').trim();
    return normalized.length >= 2 ? normalized.slice(-2) : normalized || '--';
  };
  var formatGrowthText = function formatGrowthText(value) {
    if (value === null || value === undefined) return '-';
    if (!Number.isFinite(Number(value))) return '-';
    var numeric = Number(value);
    return "".concat(numeric > 0 ? '+' : '').concat(numeric.toFixed(1), "%");
  };
  var selectedYearsScope = useMemo(function () {
    var fromTrend = (activeTrendYears || []).filter(Boolean).sort(function (a, b) {
      return sortYearLabels(b, a);
    });
    if (fromTrend.length > 0) return fromTrend;
    var allYears = Array.from(new Set((filteredData || []).map(function (item) {
      return getYearLabelFromItem(item, false);
    }).filter(Boolean))).sort(function (a, b) {
      return sortYearLabels(b, a);
    });
    if (allYears.length === 0) return [];
    return [allYears[0]];
  }, [activeTrendYears, filteredData]);
  var scopedData = useMemo(function () {
    if (!selectedYearsScope || selectedYearsScope.length === 0) return filteredData;
    var yearSet = new Set(selectedYearsScope);
    return filteredData.filter(function (item) {
      return yearSet.has(getYearLabelFromItem(item, false));
    });
  }, [filteredData, selectedYearsScope]);
  var filteredTargetsByView = useMemo(function () {
    return viewMode === 'monthly' ? monthlyFilteredTargets : yearlyFilteredTargets;
  }, [viewMode, monthlyFilteredTargets, yearlyFilteredTargets]);
  var scopedTargets = useMemo(function () {
    if (!selectedYearsScope || selectedYearsScope.length === 0) return filteredTargetsByView;
    var yearSet = new Set(selectedYearsScope);
    return filteredTargetsByView.filter(function (item) {
      return yearSet.has(getYearLabelFromItem(item, false));
    });
  }, [filteredTargetsByView, selectedYearsScope]);
  var kpiYearRows = useMemo(function () {
    var years = selectedYearsScope || [];
    return years.map(function (yearLabel) {
      var rows = (filteredData || []).filter(function (item) {
        return getYearLabelFromItem(item, false) === yearLabel;
      });
      var totalValue = rows.reduce(function (acc, curr) {
        return acc + getValue(curr);
      }, 0);
      var cvCount = new Set(rows.map(function (d) {
        return normalizeDimensionValue(d.cv);
      }).filter(function (cvName) {
        return cvName && cvName !== '-';
      })).size;
      var skuCount = new Set(rows.map(function (d) {
        return d.sku;
      })).size;
      return {
        year: yearLabel,
        totalValue: totalValue,
        skuCount: skuCount,
        cvCount: cvCount
      };
    });
  }, [selectedYearsScope, filteredData, metricMode]);
  var latestSelectedScopeYear = useMemo(function () {
    return selectedYearsScope && selectedYearsScope.length > 0 ? selectedYearsScope[0] : '';
  }, [selectedYearsScope]);
  var topBrandsYearsAvailable = useMemo(function () {
    return Array.from(new Set([].concat(_toConsumableArray((filteredData || []).map(function (item) {
      return getYearLabelFromItem(item, false);
    })), _toConsumableArray((allData.monthly || []).filter(function (item) {
      return item && _typeof(item) === 'object' && matchesFilters(item, false, ['month']);
    }).map(function (item) {
      return getYearLabelFromItem(item, false);
    }))).filter(function (yearLabel) {
      return yearLabel && isReasonableYearLabel(yearLabel);
    }))).sort(function (a, b) {
      return sortYearLabels(b, a);
    });
  }, [filteredData, allData.monthly, filters]);
  useEffect(function () {
    setTopBrandsYear(function (prev) {
      if (prev && topBrandsYearsAvailable.includes(prev)) return prev;
      return topBrandsYearsAvailable[0] || '';
    });
  }, [topBrandsYearsAvailable]);
  var selectedTopBrandsYear = useMemo(function () {
    return topBrandsYear && topBrandsYearsAvailable.includes(topBrandsYear) ? topBrandsYear : topBrandsYearsAvailable[0] || '';
  }, [topBrandsYear, topBrandsYearsAvailable]);
  var latestYearScopedData = useMemo(function () {
    if (!latestSelectedScopeYear) return scopedData;
    return scopedData.filter(function (item) {
      return String(getYearLabelFromItem(item, false)) === String(latestSelectedScopeYear);
    });
  }, [scopedData, latestSelectedScopeYear]);
  var latestYearScopedTargets = useMemo(function () {
    if (!latestSelectedScopeYear) return scopedTargets;
    return scopedTargets.filter(function (item) {
      return String(getYearLabelFromItem(item, false)) === String(latestSelectedScopeYear);
    });
  }, [scopedTargets, latestSelectedScopeYear]);
  var topBrandsScopedData = useMemo(function () {
    if (!selectedTopBrandsYear) return filteredData;
    return filteredData.filter(function (item) {
      return String(getYearLabelFromItem(item, false)) === String(selectedTopBrandsYear);
    });
  }, [filteredData, selectedTopBrandsYear]);
  var topBrandsData = useMemo(function () {
    var brandSales = {},
      brandSizeSales = {},
      brandMonthTotals = {},
      brandSizeMonthTotals = {};
    topBrandsScopedData.forEach(function (item) {
      var groupName = normalizeDimensionValue(item.group);
      var brandName = normalizeDimensionValue(item.brand);
      var sizeName = normalizeDimensionValue(item.size);
      var combinedName = brandName && brandName !== '-' ? groupName && groupName !== '-' ? "".concat(groupName, " ").concat(brandName) : brandName : groupName;
      var key = [groupName || '-', brandName || '-'].join('||');
      var val = getValue(item);
      if (!combinedName || combinedName === '-') return;
      if (!brandSales[key]) {
        brandSales[key] = {
          name: combinedName,
          groupName: groupName,
          brandName: brandName,
          value: 0
        };
      }
      brandSales[key].value += val;
      if (!brandSizeSales[key]) brandSizeSales[key] = {};
      brandSizeSales[key][sizeName] = (brandSizeSales[key][sizeName] || 0) + val;
    });
    (allData.monthly || []).filter(function (item) {
      if (!(item && _typeof(item) === 'object')) return false;
      if (!matchesFilters(item, false, ['month'])) return false;
      if (selectedTopBrandsYear && String(getYearLabelFromItem(item, false)) !== String(selectedTopBrandsYear)) return false;
      return true;
    }).forEach(function (item) {
      var groupName = normalizeDimensionValue(item.group);
      var brandName = normalizeDimensionValue(item.brand);
      var sizeName = normalizeDimensionValue(item.size);
      var combinedName = brandName && brandName !== '-' ? groupName && groupName !== '-' ? "".concat(groupName, " ").concat(brandName) : brandName : groupName;
      var key = [groupName || '-', brandName || '-'].join('||');
      var monthSerial = getMonthSerialFromItem(item);
      var val = getValue(item);
      if (!combinedName || combinedName === '-' || monthSerial === null) return;
      if (!brandMonthTotals[key]) brandMonthTotals[key] = {};
      brandMonthTotals[key][monthSerial] = (brandMonthTotals[key][monthSerial] || 0) + val;
      if (!brandSizeMonthTotals[key]) brandSizeMonthTotals[key] = {};
      if (!brandSizeMonthTotals[key][sizeName]) brandSizeMonthTotals[key][sizeName] = {};
      brandSizeMonthTotals[key][sizeName][monthSerial] = (brandSizeMonthTotals[key][sizeName][monthSerial] || 0) + val;
    });
    var calcAverageFromMonthMap = function calcAverageFromMonthMap(monthMap) {
      var values = Object.values(monthMap || {}).map(function (value) {
        return Number(value || 0);
      }).filter(function (value) {
        return Number.isFinite(value);
      });
      if (values.length === 0) return 0;
      return values.reduce(function (sum, value) {
        return sum + value;
      }, 0) / values.length;
    };
    return Object.entries(brandSales).map(function (_ref50) {
      var _ref51 = _slicedToArray(_ref50, 2),
        key = _ref51[0],
        entry = _ref51[1];
      return {
        key: key,
        name: entry.name,
        groupName: entry.groupName,
        brandName: entry.brandName,
        value: entry.value,
        avgValue: calcAverageFromMonthMap(brandMonthTotals[key])
      };
    }).sort(function (a, b) {
      return b.value - a.value;
    }).map(function (b) {
      return _objectSpread(_objectSpread({}, b), {}, {
        breakdown: Object.entries(brandSizeSales[b.key] || {}).map(function (_ref52) {
          var _ref53 = _slicedToArray(_ref52, 2),
            n = _ref53[0],
            v = _ref53[1];
          return {
            name: n,
            value: v,
            avgValue: calcAverageFromMonthMap(brandSizeMonthTotals[b.key] && brandSizeMonthTotals[b.key][n]),
            percent: b.value ? v / b.value : 0
          };
        }).sort(function (x, y) {
          return y.value - x.value;
        })
      });
    });
  }, [topBrandsScopedData, allData.monthly, filters, selectedTopBrandsYear, metricMode]);
  var scopedMonthlyData = useMemo(function () {
    if (!selectedYearsScope || selectedYearsScope.length === 0) return filteredMonthlyTrendData;
    var yearSet = new Set(selectedYearsScope);
    return filteredMonthlyTrendData.filter(function (item) {
      return yearSet.has(getYearLabelFromItem(item, false));
    });
  }, [filteredMonthlyTrendData, selectedYearsScope]);
  var salesGuideMonthlyBase = useMemo(function () {
    return (allData.monthly || []).filter(function (item) {
      return item && _typeof(item) === 'object' && matchesFilters(item, false, ['month']);
    });
  }, [allData, filters]);
  var salesGuideMonthlyTargetsBase = useMemo(function () {
    return targetData.filter(function (item) {
      var monthIndex = getMonthIndexFromItem(item);
      if ((item.targetLevel || 'total') === 'brand') return false;
      if (monthIndex === null || monthIndex < 0 || monthIndex > 11) return false;
      return matchesFilters(item, true, ['month']);
    });
  }, [targetData, filters]);
  var normalizedSalesGuideWeights = useMemo(function () {
    return getNormalizedSalesGuideWeights(salesGuideWeights);
  }, [salesGuideWeights]);
  var salesGuideWeightSummaryLabel = useMemo(function () {
    return buildSalesGuideWeightSummaryLabel(salesGuideWeights);
  }, [salesGuideWeights]);
  var salesGuideSummary = useMemo(function () {
    if (metricMode === 'qty') {
      return {
        supported: false,
        message: "\u0E23\u0E30\u0E1A\u0E1A\u0E41\u0E19\u0E30\u0E19\u0E33\u0E01\u0E32\u0E23\u0E02\u0E32\u0E22\u0E22\u0E31\u0E07\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E01\u0E31\u0E1A\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E1A\u0E32\u0E17\u0E2B\u0E23\u0E37\u0E2D\u0E15\u0E31\u0E19 \u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E32\u0E01 Target \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E0A\u0E34\u0E49\u0E19",
        focusMonthLabel: '-',
        currentTarget: 0,
        currentSales: 0,
        targetGap: 0,
        totalPotential: 0,
        coverStoreCount: 0,
        coverPotential: 0,
        visibleItems: []
      };
    }
    var yearSet = selectedYearsScope && selectedYearsScope.length > 0 ? new Set(selectedYearsScope) : null;
    var salesRows = salesGuideMonthlyBase.map(function (item) {
      var monthSerial = getMonthSerialFromItem(item);
      if (!Number.isFinite(monthSerial)) return null;
      return _objectSpread(_objectSpread({}, item), {}, {
        monthSerial: monthSerial
      });
    }).filter(Boolean).filter(function (item) {
      return !yearSet || yearSet.has(getYearLabelFromItem(item, false));
    });
    var targetRows = salesGuideMonthlyTargetsBase.map(function (item) {
      var monthSerial = getMonthSerialFromItem(item);
      if (!Number.isFinite(monthSerial)) return null;
      return _objectSpread(_objectSpread({}, item), {}, {
        monthSerial: monthSerial
      });
    }).filter(Boolean).filter(function (item) {
      return !yearSet || yearSet.has(getYearLabelFromItem(item, false));
    });
    var selectedMonths = (filters.month || []).filter(Boolean);
    var salesMonthCandidates = salesRows.filter(function (item) {
      return getValue(item) > 0;
    }).map(function (item) {
      return item.monthSerial;
    });
    var allMonthCandidates = [].concat(_toConsumableArray(salesRows.map(function (item) {
      return item.monthSerial;
    })), _toConsumableArray(targetRows.map(function (item) {
      return item.monthSerial;
    })));
    var preferredMonthCandidates = salesMonthCandidates.length > 0 ? salesMonthCandidates : allMonthCandidates;
    var candidateMonthSerials = Array.from(new Set(preferredMonthCandidates)).filter(function (serial) {
      return Number.isFinite(serial);
    }).filter(function (serial) {
      return selectedMonths.length === 0 || selectedMonths.includes(THAI_MONTHS[serial % 12]);
    }).sort(function (a, b) {
      return b - a;
    });
    if (candidateMonthSerials.length === 0) {
      return {
        supported: true,
        message: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E23\u0E32\u0E22\u0E40\u0E14\u0E37\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E40\u0E1E\u0E35\u0E22\u0E07\u0E1E\u0E2D\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E04\u0E33\u0E19\u0E27\u0E13\u0E04\u0E33\u0E41\u0E19\u0E30\u0E19\u0E33",
        focusMonthLabel: '-',
        currentTarget: 0,
        currentSales: 0,
        targetGap: 0,
        totalPotential: 0,
        coverStoreCount: 0,
        coverPotential: 0,
        visibleItems: []
      };
    }
    var focusMonthSerial = candidateMonthSerials[0];
    var focusMonthLabel = formatMonthSerialLabel(focusMonthSerial);
    var previousMonthSerials = [focusMonthSerial - 3, focusMonthSerial - 2, focusMonthSerial - 1];
    var currentSales = salesRows.filter(function (item) {
      return item.monthSerial === focusMonthSerial;
    }).reduce(function (sum, item) {
      return sum + getValue(item);
    }, 0);
    var currentTarget = targetRows.filter(function (item) {
      return item.monthSerial === focusMonthSerial;
    }).reduce(function (sum, item) {
      return sum + getTarget(item);
    }, 0);
    var targetGap = Math.max(0, currentTarget - currentSales);
    var storeMap = {};
    salesRows.forEach(function (item) {
      if (item.monthSerial !== focusMonthSerial && !previousMonthSerials.includes(item.monthSerial)) return;
      var cv = normalizeDimensionValue(item.cv);
      if (!cv || cv === '-') return;
      var groupName = normalizeDimensionValue(item.group);
      var brand = normalizeDimensionValue(item.brand);
      if (shouldExcludeSalesGuideRow(groupName, brand)) return;
      var value = getValue(item);
      if (!storeMap[cv]) {
        storeMap[cv] = {
          cv: cv,
          byMonth: {},
          lastOrderSerial: null,
          breakdownMap: {}
        };
      }
      storeMap[cv].byMonth[item.monthSerial] = (storeMap[cv].byMonth[item.monthSerial] || 0) + value;
      var breakdownKey = [groupName, brand].join('||');
      if (!storeMap[cv].breakdownMap[breakdownKey]) {
        storeMap[cv].breakdownMap[breakdownKey] = {
          groupName: groupName,
          brand: brand,
          byMonth: {}
        };
      }
      storeMap[cv].breakdownMap[breakdownKey].byMonth[item.monthSerial] = (storeMap[cv].breakdownMap[breakdownKey].byMonth[item.monthSerial] || 0) + value;
      if (value > 0 && (storeMap[cv].lastOrderSerial === null || item.monthSerial > storeMap[cv].lastOrderSerial)) {
        storeMap[cv].lastOrderSerial = item.monthSerial;
      }
    });
    var items = Object.values(storeMap).map(function (entry) {
      var currentMonthSales = Number(entry.byMonth[focusMonthSerial] || 0);
      var trendValues = previousMonthSerials.map(function (serial) {
        return Number(entry.byMonth[serial] || 0);
      }).concat([currentMonthSales]);
      var weightedExpectedSales = Number(entry.byMonth[focusMonthSerial - 1] || 0) * normalizedSalesGuideWeights.month1 + Number(entry.byMonth[focusMonthSerial - 2] || 0) * normalizedSalesGuideWeights.month2 + Number(entry.byMonth[focusMonthSerial - 3] || 0) * normalizedSalesGuideWeights.month3;
      var recommendedUplift = Math.max(0, weightedExpectedSales - currentMonthSales);
      var rawBreakdown = Object.values(entry.breakdownMap || {}).map(function (breakdownEntry) {
        var currentBreakdownSales = Number(breakdownEntry.byMonth[focusMonthSerial] || 0);
        var weightedBreakdownExpected = Number(breakdownEntry.byMonth[focusMonthSerial - 1] || 0) * normalizedSalesGuideWeights.month1 + Number(breakdownEntry.byMonth[focusMonthSerial - 2] || 0) * normalizedSalesGuideWeights.month2 + Number(breakdownEntry.byMonth[focusMonthSerial - 3] || 0) * normalizedSalesGuideWeights.month3;
        var rawGap = Math.max(0, weightedBreakdownExpected - currentBreakdownSales);
        return {
          groupName: breakdownEntry.groupName,
          brand: breakdownEntry.brand,
          weightedExpectedSales: weightedBreakdownExpected,
          currentMonthSales: currentBreakdownSales,
          rawGap: rawGap,
          trendValues: previousMonthSerials.map(function (serial) {
            return Number(breakdownEntry.byMonth[serial] || 0);
          }).concat([currentBreakdownSales])
        };
      }).filter(function (row) {
        return row.rawGap > 0;
      }).sort(function (a, b) {
        return b.rawGap - a.rawGap;
      });
      var totalRawGap = rawBreakdown.reduce(function (sum, row) {
        return sum + row.rawGap;
      }, 0);
      var breakdown = rawBreakdown.map(function (row) {
        return _objectSpread(_objectSpread({}, row), {}, {
          recommendedUplift: totalRawGap > 0 && recommendedUplift > 0 ? row.rawGap / totalRawGap * recommendedUplift : 0
        });
      }).filter(function (row) {
        return row.recommendedUplift > 0;
      });
      return {
        cv: entry.cv,
        currentMonthSales: currentMonthSales,
        weightedExpectedSales: weightedExpectedSales,
        recommendedUplift: recommendedUplift,
        lastOrderLabel: entry.lastOrderSerial !== null ? formatMonthSerialLabel(entry.lastOrderSerial) : '-',
        breakdown: breakdown,
        trendValues: trendValues
      };
    }).filter(function (item) {
      return item.weightedExpectedSales > 0 && item.recommendedUplift > 0;
    }).sort(function (a, b) {
      if (b.recommendedUplift !== a.recommendedUplift) return b.recommendedUplift - a.recommendedUplift;
      if (b.weightedExpectedSales !== a.weightedExpectedSales) return b.weightedExpectedSales - a.weightedExpectedSales;
      return String(a.cv).localeCompare(String(b.cv), 'th');
    });
    var runningPotential = 0;
    var coverStoreCount = 0;
    var coverPotential = 0;
    var rankedItems = items.map(function (item, index) {
      var withinCoverage = targetGap > 0 && runningPotential < targetGap;
      runningPotential += item.recommendedUplift;
      if (withinCoverage) {
        coverStoreCount = index + 1;
        coverPotential = Math.min(runningPotential, targetGap);
      }
      return _objectSpread(_objectSpread({}, item), {}, {
        cumulativePotential: runningPotential,
        withinCoverage: withinCoverage
      });
    });
    var totalPotential = rankedItems.reduce(function (sum, item) {
      return sum + item.recommendedUplift;
    }, 0);
    var gapCoveragePct = targetGap > 0 ? Math.min(totalPotential / targetGap * 100, 100) : 100;
    var projectedClosePct = currentTarget > 0 ? (currentSales + totalPotential) / currentTarget * 100 : null;
    var message = currentTarget <= 0 ? "\u0E40\u0E14\u0E37\u0E2D\u0E19 ".concat(focusMonthLabel, " \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E1E\u0E1A Target \u0E43\u0E19 scope \u0E19\u0E35\u0E49 \u0E08\u0E36\u0E07\u0E41\u0E2A\u0E14\u0E07\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E42\u0E2D\u0E01\u0E32\u0E2A\u0E02\u0E32\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21") : targetGap > 0 ? "\u0E40\u0E14\u0E37\u0E2D\u0E19 ".concat(focusMonthLabel, " \u0E22\u0E31\u0E07\u0E02\u0E32\u0E14\u0E08\u0E32\u0E01 Target \u0E2D\u0E35\u0E01 ").concat(formatValue(targetGap, metricMode, unitMode), " ").concat(getUnitLabel(metricMode, unitMode)) : "\u0E40\u0E14\u0E37\u0E2D\u0E19 ".concat(focusMonthLabel, " \u0E17\u0E33 Target \u0E44\u0E14\u0E49\u0E04\u0E23\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E01\u0E34\u0E19\u0E41\u0E25\u0E49\u0E27");
    return {
      supported: true,
      message: message,
      focusMonthLabel: focusMonthLabel,
      currentTarget: currentTarget,
      currentSales: currentSales,
      targetGap: targetGap,
      totalPotential: totalPotential,
      coverStoreCount: coverStoreCount,
      coverPotential: coverPotential,
      gapCoveragePct: gapCoveragePct,
      projectedClosePct: projectedClosePct,
      visibleItems: rankedItems.slice(0, SALES_GUIDE_LIMIT),
      totalStores: rankedItems.length,
      weightSummaryLabel: salesGuideWeightSummaryLabel
    };
  }, [metricMode, salesGuideMonthlyBase, salesGuideMonthlyTargetsBase, selectedYearsScope, filters, unitMode, normalizedSalesGuideWeights, salesGuideWeightSummaryLabel]);
  var repeatPurchaseGapSummary = useMemo(function () {
    var monthlyRows = (scopedMonthlyData || []).map(function (item) {
      var monthSerial = getMonthSerialFromItem(item);
      if (!Number.isFinite(monthSerial)) return null;
      return _objectSpread(_objectSpread({}, item), {}, {
        monthSerial: monthSerial
      });
    }).filter(Boolean);
    if (monthlyRows.length === 0) {
      return {
        items: [],
        latestMonthLabel: '-',
        startMonthLabel: '-'
      };
    }
    var latestMonthSerial = monthlyRows[0].monthSerial;
    for (var i = 1; i < monthlyRows.length; i++) {
      if (monthlyRows[i].monthSerial > latestMonthSerial) latestMonthSerial = monthlyRows[i].monthSerial;
    }
    var startMonthSerial = latestMonthSerial - 11;
    var recentRows = monthlyRows.filter(function (item) {
      return item.monthSerial >= startMonthSerial && item.monthSerial <= latestMonthSerial;
    });
    var grouped = {};
    recentRows.forEach(function (item) {
      var cv = normalizeDimensionValue(item.cv);
      var groupName = normalizeDimensionValue(item.group);
      var brand = normalizeDimensionValue(item.brand);
      if (cv === '-' && groupName === '-' && brand === '-') return;
      var key = [cv, groupName, brand].join('||');
      if (!grouped[key]) {
        grouped[key] = {
          cv: cv,
          groupName: groupName,
          brand: brand,
          byMonth: {},
          skuHistory: {}
        };
      }
      var monthKey = item.monthSerial;
      if (!grouped[key].byMonth[monthKey]) {
        grouped[key].byMonth[monthKey] = {
          sales: 0,
          qty: 0,
          ton: 0,
          sizeMetrics: {}
        };
      }
      var salesValue = Number(item.sales || 0);
      var qtyValue = Number(item.qty || 0);
      var tonValue = Number(item.ton || 0);
      grouped[key].byMonth[monthKey].sales += salesValue;
      grouped[key].byMonth[monthKey].qty += qtyValue;
      grouped[key].byMonth[monthKey].ton += tonValue;
      var sizeName = normalizeDimensionValue(item.size);
      var skuName = normalizeDimensionValue(item.sku) === '-' ? 'ไม่ระบุรหัสสินค้า' : normalizeDimensionValue(item.sku);
      if (!grouped[key].byMonth[monthKey].sizeMetrics[sizeName]) {
        grouped[key].byMonth[monthKey].sizeMetrics[sizeName] = {
          sales: 0,
          qty: 0,
          ton: 0
        };
      }
      grouped[key].byMonth[monthKey].sizeMetrics[sizeName].sales += salesValue;
      grouped[key].byMonth[monthKey].sizeMetrics[sizeName].qty += qtyValue;
      grouped[key].byMonth[monthKey].sizeMetrics[sizeName].ton += tonValue;
      if (!grouped[key].skuHistory[sizeName]) {
        grouped[key].skuHistory[sizeName] = {};
      }
      if (!grouped[key].skuHistory[sizeName][skuName]) {
        grouped[key].skuHistory[sizeName][skuName] = {
          name: skuName,
          byMonth: {}
        };
      }
      if (!grouped[key].skuHistory[sizeName][skuName].byMonth[monthKey]) {
        grouped[key].skuHistory[sizeName][skuName].byMonth[monthKey] = {
          sales: 0,
          qty: 0,
          ton: 0
        };
      }
      grouped[key].skuHistory[sizeName][skuName].byMonth[monthKey].sales += salesValue;
      grouped[key].skuHistory[sizeName][skuName].byMonth[monthKey].qty += qtyValue;
      grouped[key].skuHistory[sizeName][skuName].byMonth[monthKey].ton += tonValue;
    });
    var items = Object.values(grouped).map(function (entry) {
      var monthKeys = Object.keys(entry.byMonth).map(Number).sort(function (a, b) {
        return a - b;
      });
      if (monthKeys.length === 0) return null;
      var lastMonthSerial = monthKeys[monthKeys.length - 1];
      var monthsSinceLastOrder = latestMonthSerial - lastMonthSerial;
      if (monthsSinceLastOrder <= 0) return null;
      var latestMonthData = entry.byMonth[lastMonthSerial];
      var latestSales = Number((latestMonthData === null || latestMonthData === void 0 ? void 0 : latestMonthData.sales) || 0);
      var latestQty = Number((latestMonthData === null || latestMonthData === void 0 ? void 0 : latestMonthData.qty) || 0);
      var latestTon = Number((latestMonthData === null || latestMonthData === void 0 ? void 0 : latestMonthData.ton) || 0);
      if (!Number.isFinite(latestSales) && !Number.isFinite(latestQty) && !Number.isFinite(latestTon)) return null;
      if (latestSales <= 0 && latestQty <= 0 && latestTon <= 0) return null;
      var breakdownBase = Object.entries((latestMonthData === null || latestMonthData === void 0 ? void 0 : latestMonthData.sizeMetrics) || {}).map(function (_ref54) {
        var _ref55 = _slicedToArray(_ref54, 2),
          name = _ref55[0],
          value = _ref55[1];
        var skuRows = Object.values(entry.skuHistory[name] || {}).map(function (skuEntry) {
          var skuMonthKeys = Object.keys(skuEntry.byMonth || {}).map(Number).sort(function (a, b) {
            return a - b;
          });
          if (skuMonthKeys.length === 0) return null;
          var skuLastMonthSerial = skuMonthKeys[skuMonthKeys.length - 1];
          var skuLatestData = skuEntry.byMonth[skuLastMonthSerial] || {};
          return {
            name: skuEntry.name,
            latestSales: Number(skuLatestData.sales || 0),
            latestQty: Number(skuLatestData.qty || 0),
            latestTon: Number(skuLatestData.ton || 0),
            monthsSinceLastOrder: latestMonthSerial - skuLastMonthSerial,
            lastOrderLabel: formatMonthSerialLabel(skuLastMonthSerial)
          };
        }).filter(Boolean).filter(function (row) {
          return row.latestSales > 0 || row.latestQty > 0 || row.latestTon > 0;
        }).sort(function (a, b) {
          var metricA = a.latestSales > 0 ? a.latestSales : a.latestQty > 0 ? a.latestQty : a.latestTon;
          var metricB = b.latestSales > 0 ? b.latestSales : b.latestQty > 0 ? b.latestQty : b.latestTon;
          if (metricB !== metricA) return metricB - metricA;
          return b.monthsSinceLastOrder - a.monthsSinceLastOrder;
        });
        var sizeLastMonthSerial = skuRows.reduce(function (maxSerial, row) {
          if (!(row !== null && row !== void 0 && row.lastOrderLabel)) return maxSerial;
          var rowSerial = latestMonthSerial - Number(row.monthsSinceLastOrder || 0);
          return rowSerial > maxSerial ? rowSerial : maxSerial;
        }, -Infinity);
        return {
          name: name,
          sales: Number((value === null || value === void 0 ? void 0 : value.sales) || 0),
          qty: Number((value === null || value === void 0 ? void 0 : value.qty) || 0),
          ton: Number((value === null || value === void 0 ? void 0 : value.ton) || 0),
          skus: skuRows,
          monthsSinceLastOrder: Number.isFinite(sizeLastMonthSerial) ? latestMonthSerial - sizeLastMonthSerial : 0,
          lastOrderLabel: Number.isFinite(sizeLastMonthSerial) ? formatMonthSerialLabel(sizeLastMonthSerial) : '-'
        };
      }).filter(function (row) {
        return row.sales > 0 || row.qty > 0 || row.ton > 0;
      }).sort(function (a, b) {
        return b.sales - a.sales;
      });
      return {
        cv: entry.cv,
        groupName: entry.groupName,
        brand: entry.brand,
        latestSales: latestSales,
        latestQty: latestQty,
        latestTon: latestTon,
        monthsSinceLastOrder: monthsSinceLastOrder,
        lastOrderLabel: formatMonthSerialLabel(lastMonthSerial),
        breakdown: breakdownBase.map(function (row) {
          var rowBaseValue = row.sales > 0 ? row.sales : row.qty > 0 ? row.qty : row.ton;
          var latestBaseValue = latestSales > 0 ? latestSales : latestQty > 0 ? latestQty : latestTon;
          return _objectSpread(_objectSpread({}, row), {}, {
            percent: latestBaseValue > 0 ? rowBaseValue / latestBaseValue : 0
          });
        })
      };
    }).filter(Boolean).sort(function (a, b) {
      if (b.latestSales !== a.latestSales) return b.latestSales - a.latestSales;
      return b.monthsSinceLastOrder - a.monthsSinceLastOrder;
    });
    return {
      items: items,
      latestMonthLabel: formatMonthSerialLabel(latestMonthSerial),
      startMonthLabel: formatMonthSerialLabel(startMonthSerial)
    };
  }, [scopedMonthlyData]);
  if (window.__dashboardBoot) window.__dashboardBoot.phase = 'app:repeat-gap';
  var repeatGapBaseItems = repeatPurchaseGapSummary.items || [];
  var repeatGapItemsForCvOptions = useMemo(function () {
    return repeatGapBaseItems.filter(function (item) {
      return matchesRepeatGapFilters(item, repeatGapFilters, 'cv');
    });
  }, [repeatGapBaseItems, repeatGapFilters]);
  var repeatGapItemsForGroupOptions = useMemo(function () {
    return repeatGapBaseItems.filter(function (item) {
      return matchesRepeatGapFilters(item, repeatGapFilters, 'group');
    });
  }, [repeatGapBaseItems, repeatGapFilters]);
  var repeatGapItemsForBrandOptions = useMemo(function () {
    return repeatGapBaseItems.filter(function (item) {
      return matchesRepeatGapFilters(item, repeatGapFilters, 'brand');
    });
  }, [repeatGapBaseItems, repeatGapFilters]);
  var repeatGapItemsForSizeOptions = useMemo(function () {
    return repeatGapBaseItems.filter(function (item) {
      return matchesRepeatGapFilters(item, repeatGapFilters, 'size');
    });
  }, [repeatGapBaseItems, repeatGapFilters]);
  var repeatGapItemsForGapMonthOptions = useMemo(function () {
    return repeatGapBaseItems.filter(function (item) {
      return matchesRepeatGapFilters(item, repeatGapFilters, 'gapMonths');
    });
  }, [repeatGapBaseItems, repeatGapFilters]);
  var repeatGapCvOptions = useMemo(function () {
    return buildUniqueDimensionOptions(repeatGapItemsForCvOptions.map(function (item) {
      return item.cv;
    }));
  }, [repeatGapItemsForCvOptions]);
  var repeatGapGroupOptions = useMemo(function () {
    return buildUniqueDimensionOptions(repeatGapItemsForGroupOptions.map(function (item) {
      return item.groupName;
    }));
  }, [repeatGapItemsForGroupOptions]);
  var repeatGapBrandOptions = useMemo(function () {
    return buildUniqueDimensionOptions(repeatGapItemsForBrandOptions.map(function (item) {
      return item.brand;
    }));
  }, [repeatGapItemsForBrandOptions]);
  var repeatGapSizeOptions = useMemo(function () {
    var names = [];
    repeatGapItemsForSizeOptions.forEach(function (item) {
      (item.breakdown || []).forEach(function (row) {
        names.push(row.name);
      });
    });
    return buildUniqueDimensionOptions(names);
  }, [repeatGapItemsForSizeOptions]);
  var repeatGapGapMonthOptions = useMemo(function () {
    return Array.from(new Set(repeatGapItemsForGapMonthOptions.map(function (item) {
      return String(item.monthsSinceLastOrder);
    }).filter(Boolean))).sort(function (a, b) {
      return Number(a) - Number(b);
    });
  }, [repeatGapItemsForGapMonthOptions]);
  useEffect(function () {
    setRepeatGapFilters(function (prev) {
      var next = {
        cv: (prev.cv || []).filter(function (value) {
          return repeatGapCvOptions.includes(value);
        }),
        group: (prev.group || []).filter(function (value) {
          return repeatGapGroupOptions.includes(value);
        }),
        brand: (prev.brand || []).filter(function (value) {
          return repeatGapBrandOptions.includes(value);
        }),
        size: (prev.size || []).filter(function (value) {
          return repeatGapSizeOptions.includes(value);
        }),
        gapMonths: (prev.gapMonths || []).filter(function (value) {
          return repeatGapGapMonthOptions.includes(value);
        })
      };
      if (areStringArraysEqual(prev.cv || [], next.cv) && areStringArraysEqual(prev.group || [], next.group) && areStringArraysEqual(prev.brand || [], next.brand) && areStringArraysEqual(prev.size || [], next.size) && areStringArraysEqual(prev.gapMonths || [], next.gapMonths)) {
        return prev;
      }
      return next;
    });
  }, [repeatGapCvOptions, repeatGapGroupOptions, repeatGapBrandOptions, repeatGapSizeOptions, repeatGapGapMonthOptions]);
  var filteredRepeatPurchaseGapItems = useMemo(function () {
    return repeatGapBaseItems.filter(function (item) {
      return matchesRepeatGapFilters(item, repeatGapFilters) && getRepeatGapMetricValue(item, metricMode) > 0;
    }).sort(function (a, b) {
      var metricDiff = getRepeatGapMetricValue(b, metricMode) - getRepeatGapMetricValue(a, metricMode);
      if (metricDiff !== 0) return metricDiff;
      return b.monthsSinceLastOrder - a.monthsSinceLastOrder;
    });
  }, [repeatGapBaseItems, repeatGapFilters, metricMode]);
  var limitedRepeatPurchaseGapItems = useMemo(function () {
    return filteredRepeatPurchaseGapItems.slice(0, REPEAT_GAP_LIMIT);
  }, [filteredRepeatPurchaseGapItems]);
  var repeatGapActiveFilterCount = useMemo(function () {
    return Object.values(repeatGapFilters || {}).reduce(function (total, values) {
      return total + (values || []).length;
    }, 0);
  }, [repeatGapFilters]);
  var topShopsYearSeries = useMemo(function () {
    var years = selectedYearsScope && selectedYearsScope.length > 0 ? _toConsumableArray(selectedYearsScope) : Array.from(new Set((scopedData || []).map(function (item) {
      return getYearLabelFromItem(item, false);
    }).filter(Boolean))).sort(function (a, b) {
      return sortYearLabels(b, a);
    });
    return years.map(function (yearLabel, index) {
      return {
        year: yearLabel,
        dataKey: "value_".concat(yearLabel),
        name: "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22 ".concat(yearLabel),
        color: COLORS[index % COLORS.length]
      };
    });
  }, [selectedYearsScope, scopedData]);
  var topShopsComparisonMonthIndex = useMemo(function () {
    if ((filters.month || []).length > 0) return null;
    if (!topShopsYearSeries || topShopsYearSeries.length === 0) return null;
    var latestYearLabel = String((topShopsYearSeries[0] === null || topShopsYearSeries[0] === void 0 ? void 0 : topShopsYearSeries[0].year) || '').trim();
    if (!latestYearLabel) return null;
    var monthIndexes = (scopedData || []).filter(function (item) {
      return getYearLabelFromItem(item, false) === latestYearLabel;
    }).map(function (item) {
      return getMonthIndexFromItem(item);
    }).filter(function (monthIndex) {
      return monthIndex !== null && monthIndex >= 0 && monthIndex <= 11;
    });
    if (monthIndexes.length === 0) return null;
    return monthIndexes.reduce(function (maxMonth, monthIndex) {
      return monthIndex > maxMonth ? monthIndex : maxMonth;
    }, monthIndexes[0]);
  }, [filters.month, scopedData, topShopsYearSeries]);
  var topShopsData = useMemo(function () {
    if (!topShopsYearSeries || topShopsYearSeries.length === 0) return [];
    var years = topShopsYearSeries.map(function (series) {
      return series.year;
    });
    var yearSet = new Set(years);
    var grouped = {};
    scopedData.forEach(function (item) {
      var shopName = normalizeDimensionValue(item.cv);
      if (shopName === '-') return;
      var yearLabel = getYearLabelFromItem(item, false);
      if (!yearSet.has(yearLabel)) return;
      var monthIndex = getMonthIndexFromItem(item);
      if (topShopsComparisonMonthIndex !== null && monthIndex !== null && monthIndex >= 0 && monthIndex <= 11 && monthIndex > topShopsComparisonMonthIndex) return;
      if (!grouped[shopName]) {
        grouped[shopName] = {
          name: shopName
        };
        years.forEach(function (year) {
          grouped[shopName]["value_".concat(year)] = 0;
        });
      }
      grouped[shopName]["value_".concat(yearLabel)] += getValue(item);
    });
    var rows = Object.values(grouped).map(function (row) {
      var latestValue = Number(row["value_".concat(years[0])] || 0);
      var totalAcrossYears = years.reduce(function (sum, year) {
        return sum + Number(row["value_".concat(year)] || 0);
      }, 0);
      return _objectSpread(_objectSpread({}, row), {}, {
        latestValue: latestValue,
        totalAcrossYears: totalAcrossYears
      });
    });
    var sorted = rows.sort(function (a, b) {
      if (b.latestValue !== a.latestValue) return b.latestValue - a.latestValue;
      return b.totalAcrossYears - a.totalAcrossYears;
    });
    if (sorted.length <= 20) return sorted;
    var top20 = sorted.slice(0, 20);
    var others = {
      name: 'อื่นๆ (Others)',
      latestValue: 0,
      totalAcrossYears: 0
    };
    years.forEach(function (year) {
      others["value_".concat(year)] = 0;
    });
    sorted.slice(20).forEach(function (row) {
      years.forEach(function (year) {
        others["value_".concat(year)] += Number(row["value_".concat(year)] || 0);
      });
    });
    others.latestValue = Number(others["value_".concat(years[0])] || 0);
    others.totalAcrossYears = years.reduce(function (sum, year) {
      return sum + Number(others["value_".concat(year)] || 0);
    }, 0);
    return [].concat(_toConsumableArray(top20), [others]);
  }, [scopedData, topShopsYearSeries, metricMode, topShopsComparisonMonthIndex]);
  var selectedDistrictFilters = useMemo(function () {
    return (filters.district || []).map(function (districtName) {
      return normalizeTargetDistrictFilterName(districtName) || normalizeDistrictName(districtName);
    }).filter(Boolean);
  }, [filters.district]);
  var districtData = useMemo(function () {
    var normalizeDistrictKey = function normalizeDistrictKey(districtName) {
      return String(normalizeTargetDistrictFilterName(districtName) || normalizeDistrictName(districtName) || '').toUpperCase().replace(/\s+/g, '').replace(/[^A-Z0-9ก-๙/.-]/g, '');
    };
    var salesSource = selectedDistrictFilters.length > 0 ? latestYearScopedData.filter(function (item) {
      return selectedDistrictFilters.includes(normalizeTargetDistrictFilterName(item === null || item === void 0 ? void 0 : item.district) || normalizeDistrictName(item === null || item === void 0 ? void 0 : item.district));
    }) : latestYearScopedData;
    var targetSource = selectedDistrictFilters.length > 0 ? latestYearScopedTargets.filter(function (item) {
      return selectedDistrictFilters.includes(normalizeTargetDistrictFilterName(item === null || item === void 0 ? void 0 : item.district) || normalizeDistrictName(item === null || item === void 0 ? void 0 : item.district));
    }) : latestYearScopedTargets;
    var rows = aggregateDistrictWithTarget(salesSource, targetSource).filter(function (row) {
      var normalized = normalizeTargetDistrictFilterName(row === null || row === void 0 ? void 0 : row.name) || normalizeDistrictName(row === null || row === void 0 ? void 0 : row.name);
      return normalized && normalized !== 'NORTHEAST';
    });
    if (selectedDistrictFilters.length > 0) {
      var rowMap = {};
      rows.forEach(function (row) {
        rowMap[normalizeDistrictKey(row === null || row === void 0 ? void 0 : row.name)] = row;
      });
      rows = selectedDistrictFilters.map(function (districtName) {
        return rowMap[normalizeDistrictKey(districtName)] || null;
      }).filter(Boolean);
    }
    return rows.filter(function (row) {
      return Number((row === null || row === void 0 ? void 0 : row.value) || 0) > 0 || Number((row === null || row === void 0 ? void 0 : row.target) || 0) > 0;
    });
  }, [latestYearScopedData, latestYearScopedTargets, metricMode, selectedDistrictFilters]);
  var provinceSummaryData = useMemo(function () {
    var salesSource = (latestYearScopedData || []).length > 0 ? latestYearScopedData : scopedData;
    var grouped = {};
    (salesSource || []).forEach(function (item) {
      var provinceName = normalizeDimensionValue(item === null || item === void 0 ? void 0 : item.province);
      if (!provinceName || provinceName === '-') return;
      if (!grouped[provinceName]) {
        grouped[provinceName] = {
          province: provinceName,
          sales: 0
        };
      }
      grouped[provinceName].sales += Number(getValue(item) || 0);
    });
    return Object.values(grouped).sort(function (a, b) {
      return Number(b.sales || 0) - Number(a.sales || 0);
    });
  }, [latestYearScopedData, scopedData, metricMode]);
  var provinceMonthlySummaryData = useMemo(function () {
    var salesSource = (latestYearScopedData || []).length > 0 ? latestYearScopedData : scopedData;
    var monthMap = {};
    var parseMonthLabelSerial = function parseMonthLabelSerial(label) {
      if (!label) return -1;
      var thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
      var matchedMonthIndex = thaiMonths.findIndex(function (monthName) {
        return label.indexOf(monthName) === 0;
      });
      var yearMatch = String(label).match(/(25\d{2})/);
      if (matchedMonthIndex < 0 || !yearMatch) return -1;
      return Number(yearMatch[1]) * 12 + matchedMonthIndex;
    };
    (salesSource || []).forEach(function (item) {
      var provinceName = normalizeDimensionValue(item === null || item === void 0 ? void 0 : item.province);
      var monthLabel = formatMonthSerialLabel(getMonthSerialFromItem(item));
      if (!provinceName || provinceName === '-' || !monthLabel || monthLabel === '-') return;
      if (!monthMap[monthLabel]) monthMap[monthLabel] = {};
      if (!monthMap[monthLabel][provinceName]) {
        monthMap[monthLabel][provinceName] = {
          province: provinceName,
          sales: 0
        };
      }
      monthMap[monthLabel][provinceName].sales += Number(getValue(item) || 0);
    });
    var orderedLabels = Object.keys(monthMap).sort(function (a, b) {
      return parseMonthLabelSerial(a) - parseMonthLabelSerial(b);
    });
    var result = {};
    orderedLabels.forEach(function (monthLabel) {
      result[monthLabel] = Object.values(monthMap[monthLabel]).sort(function (a, b) {
        return Number(b.sales || 0) - Number(a.sales || 0);
      });
    });
    return result;
  }, [latestYearScopedData, scopedData, metricMode]);
  var dashboardContextSummary = useMemo(function () {
    var activeFilters = {};
    Object.keys(filters || {}).forEach(function (key) {
      if (Array.isArray(filters[key]) && filters[key].length > 0) activeFilters[key] = filters[key];
    });
    var takeTop = function takeTop(rows, mapper) {
      var limit = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 5;
      return (rows || []).slice(0, limit).map(mapper);
    };
    var trimOptionsForAI = function trimOptionsForAI(key, options) {
      var limitMap = {
        month: 24,
        region: 20,
        province: 80,
        district: 30,
        cv: 120,
        group: 80,
        brand: 120,
        model: 120,
        size: 80,
        sku: 120
      };
      return (options || []).slice(0, limitMap[key] || 80);
    };
    var safeText = function safeText(value) {
      var normalized = normalizeDimensionValue(value);
      return normalized === '-' ? '' : normalized;
    };
    var toMonthLabel = function toMonthLabel(item) {
      var serial = getMonthSerialFromItem(item);
      return serial === null ? '' : formatMonthSerialLabel(serial);
    };
    var sortRowsByRecentValue = function sortRowsByRecentValue(rows, valueGetter) {
      return (rows || []).slice().sort(function (a, b) {
        var serialA = getMonthSerialFromItem(a);
        var serialB = getMonthSerialFromItem(b);
        var safeSerialA = Number.isFinite(serialA) ? serialA : -1;
        var safeSerialB = Number.isFinite(serialB) ? serialB : -1;
        if (safeSerialB !== safeSerialA) return safeSerialB - safeSerialA;
        return Number(valueGetter(b) || 0) - Number(valueGetter(a) || 0);
      });
    };
    var mapSalesSample = function mapSalesSample(item) {
      return {
        year: getYearLabelFromItem(item, false) || '',
        month: toMonthLabel(item),
        region: safeText(item.region),
        province: safeText(item.province),
        district: safeText(item.district),
        cv: safeText(item.cv),
        group: safeText(item.group),
        brand: safeText(item.brand),
        model: safeText(item.model),
        size: safeText(item.size),
        sku: safeText(item.sku),
        sales: Number(item.sales || 0),
        qty: Number(item.qty || 0),
        ton: Number(item.ton || 0),
        metricValue: Number(getValue(item) || 0)
      };
    };
    var mapTargetSample = function mapTargetSample(item) {
      return {
        year: getYearLabelFromItem(item, false) || '',
        month: toMonthLabel(item),
        region: safeText(item.region),
        province: safeText(item.province),
        district: safeText(item.district),
        group: safeText(item.group),
        brand: safeText(item.brand),
        model: safeText(item.model),
        size: safeText(item.size),
        targetValue: Number((item.targetValue !== undefined ? item.targetValue : item.target) || 0),
        targetTon: Number(item.targetTon || 0),
        targetLevel: safeText(item.targetLevel || item.level)
      };
    };
    var localTotalMetricValue = (scopedData || []).reduce(function (sum, item) {
      return sum + Number(getValue(item) || 0);
    }, 0);
    var localTotalCVCount = Array.from(new Set((scopedData || []).map(function (item) {
      return normalizeDimensionValue(item.cv);
    }).filter(function (cvName) {
      return cvName && cvName !== '-';
    }))).length;
    var localTotalSKUCount = Array.from(new Set((scopedData || []).map(function (item) {
      return normalizeDimensionValue(item.sku);
    }).filter(function (skuName) {
      return skuName && skuName !== '-';
    }))).length;
    var scopedSalesYearsMap = {};
    [].concat(_toConsumableArray(latestYearScopedData || []), _toConsumableArray(latestYearScopedTargets || [])).forEach(function (item) {
      var yearLabel = getYearLabelFromItem(item, false);
      if (yearLabel) scopedSalesYearsMap[yearLabel] = true;
    });
    var latestTrendRows = (chartData || []).map(function (row) {
      var nextRow = {
        month: row.name
      };
      selectedTrendYears.forEach(function (year) {
        nextRow["sales_".concat(year)] = Number(row["value_".concat(year)] || 0);
        nextRow["target_".concat(year)] = Number(row["target_".concat(year)] || 0);
      });
      return nextRow;
    });
    var AI_FULL_SALES_ROWS_LIMIT = 240;
    var AI_FULL_TARGET_ROWS_LIMIT = 120;
    var salesSampleSource = sortRowsByRecentValue((latestYearScopedData || []).length > 0 ? latestYearScopedData : scopedData, function (item) {
      return Number(getValue(item) || 0);
    });
    var targetSampleSource = sortRowsByRecentValue((latestYearScopedTargets || []).length > 0 ? latestYearScopedTargets : scopedTargets, function (item) {
      return Number(getTarget(item) || 0);
    });
    var aiFilterKeys = viewMode === 'monthly' ? ['month', 'region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'] : ['region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'];
    var globalAIKeys = ['month', 'region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'];
    var filterOptionsForAI = {};
    aiFilterKeys.forEach(function (key) {
      filterOptionsForAI[key] = trimOptionsForAI(key, getUniqueValues(key));
    });
    var globalFilterOptionsForAI = {};
    globalAIKeys.forEach(function (key) {
      var values = Array.from(new Set((fullSalesRowsForAI || []).map(function (item) {
        return getFilterItemValue(item, key);
      }).filter(function (value) {
        return value !== null && value !== undefined && value !== '';
      }))).sort();
      if (key === 'month') {
        values = THAI_MONTHS.filter(function (monthLabel) {
          return values.includes(monthLabel);
        });
      }
      globalFilterOptionsForAI[key] = trimOptionsForAI(key, values);
    });
    var availableYearsForAI = Array.from(new Set((fullSalesRowsForAI || []).map(function (item) {
      return getYearLabelFromItem(item, false);
    }).filter(Boolean))).sort(sortYearLabels);
    var canSendFullSalesRows = salesSampleSource.length > 0 && salesSampleSource.length <= AI_FULL_SALES_ROWS_LIMIT;
    var canSendFullTargetRows = targetSampleSource.length > 0 && targetSampleSource.length <= AI_FULL_TARGET_ROWS_LIMIT;
    var rawDataMode = canSendFullSalesRows || canSendFullTargetRows ? 'full_rows' : 'sample_rows';
    var rawSalesRows = canSendFullSalesRows ? salesSampleSource.map(mapSalesSample) : takeTop(salesSampleSource, mapSalesSample, 24);
    var rawTargetRows = canSendFullTargetRows ? targetSampleSource.map(mapTargetSample) : takeTop(targetSampleSource, mapTargetSample, 18);
    return {
      generatedAt: new Date().toISOString(),
      viewMode: viewMode,
      timeView: timeView,
      metricMode: metricMode,
      unitMode: unitMode,
      selectedTrendYears: selectedTrendYears,
      uploadedFiles: uploadedFileNames,
      filters: activeFilters,
      filterOptions: filterOptionsForAI,
      globalFilterOptions: globalFilterOptionsForAI,
      availableYears: availableYearsForAI,
      datasetOverview: {
        salesRowsInScope: Number((scopedData || []).length || 0),
        targetRowsInScope: Number((scopedTargets || []).length || 0),
        latestYearSalesRowsInScope: Number((latestYearScopedData || []).length || 0),
        latestYearTargetRowsInScope: Number((latestYearScopedTargets || []).length || 0),
        uploadedSalesRows: Number((allData.monthly || []).length + (effectiveYearlyData || []).length || 0),
        uploadedTargetRows: Number((allData.targets || []).length || 0),
        currentScopeYears: Object.keys(scopedSalesYearsMap).sort(function (a, b) {
          return Number(b) - Number(a);
        }),
        currentScopeCVCount: localTotalCVCount,
        currentScopeSKUCount: localTotalSKUCount,
        rawDataMode: rawDataMode,
        rawSalesRowsSent: Number(rawSalesRows.length || 0),
        rawTargetRowsSent: Number(rawTargetRows.length || 0)
      },
      overall: {
        totalMetricValue: Number(localTotalMetricValue || 0),
        salesGuide: {
          focusMonthLabel: salesGuideSummary.focusMonthLabel || '-',
          currentTarget: Number(salesGuideSummary.currentTarget || 0),
          currentSales: Number(salesGuideSummary.currentSales || 0),
          targetGap: Number(salesGuideSummary.targetGap || 0),
          totalPotential: Number(salesGuideSummary.totalPotential || 0),
          gapCoveragePct: Number(salesGuideSummary.gapCoveragePct || 0),
          projectedClosePct: Number(salesGuideSummary.projectedClosePct || 0),
          totalStores: Number(salesGuideSummary.totalStores || 0)
        }
      },
      trend: latestTrendRows,
      topBrands: takeTop(topBrandsData, function (item) {
        return {
          label: item.name,
          group: safeText(item.groupName),
          brand: safeText(item.brandName),
          combinedLabel: safeText(item.name),
          value: Number(item.value || 0)
        };
      }, 8),
      topStores: takeTop(topShopsData, function (item) {
        var nextItem = {
          cv: item.name
        };
        (topShopsYearSeries || []).forEach(function (series) {
          nextItem["value_".concat(series.year)] = Number(item["value_".concat(series.year)] || 0);
        });
        return nextItem;
      }, 10),
      provinceSummary: provinceSummaryData.map(function (item) {
        return {
          province: item.province,
          sales: Number(item.sales || 0)
        };
      }),
      provinceMonthlySummary: Object.keys(provinceMonthlySummaryData || {}).reduce(function (acc, monthLabel) {
        acc[monthLabel] = (provinceMonthlySummaryData[monthLabel] || []).map(function (item) {
          return {
            province: item.province,
            sales: Number(item.sales || 0)
          };
        });
        return acc;
      }, {}),
      districtSummary: takeTop(districtData, function (item) {
        return {
          district: item.name,
          sales: Number(item.value || 0),
          target: Number(item.target || 0)
        };
      }, 10),
      repeatGapTop: takeTop(repeatPurchaseGapSummary.items || [], function (item) {
        return {
          cv: item.cv,
          group: item.groupName,
          brand: item.brand,
          latestValue: Number(getRepeatGapMetricValue(item, metricMode) || 0),
          monthsSinceLastOrder: Number(item.monthsSinceLastOrder || 0),
          lastOrderLabel: item.lastOrderLabel || '-'
        };
      }, 8),
      salesGuideTop: takeTop(salesGuideSummary.visibleItems || [], function (item) {
        return {
          cv: item.cv,
          currentMonthSales: Number(item.currentMonthSales || 0),
          weightedExpectedSales: Number(item.weightedExpectedSales || 0),
          recommendedUplift: Number(item.recommendedUplift || 0),
          lastOrderLabel: item.lastOrderLabel || '-',
          trendValues: Array.isArray(item.trendValues) ? item.trendValues.slice(0, 4).map(function (value) {
            return Number(value || 0);
          }) : [],
          breakdown: takeTop(item.breakdown || [], function (row) {
            return {
              group: row.groupName,
              brand: row.brand,
              currentMonthSales: Number(row.currentMonthSales || 0),
              weightedExpectedSales: Number(row.weightedExpectedSales || 0),
              recommendedUplift: Number(row.recommendedUplift || 0),
              trendValues: Array.isArray(row.trendValues) ? row.trendValues.slice(0, 4).map(function (value) {
                return Number(value || 0);
              }) : []
            };
          }, 3)
        };
      }, 8),
      rawDataContext: {
        mode: rawDataMode,
        salesRows: rawSalesRows,
        targetRows: rawTargetRows
      },
      rawDataSamples: {
        salesRows: takeTop(salesSampleSource, mapSalesSample, 24),
        targetRows: takeTop(targetSampleSource, mapTargetSample, 18)
      }
    };
  }, [filters, viewMode, timeView, metricMode, unitMode, selectedTrendYears, uploadedFileNames, allData.monthly, allData.targets, effectiveYearlyData, salesGuideSummary, chartData, topBrandsData, topShopsData, topShopsYearSeries, provinceSummaryData, provinceMonthlySummaryData, districtData, repeatPurchaseGapSummary.items, scopedData, scopedTargets, latestYearScopedData, latestYearScopedTargets, fullSalesRowsForAI]);
  var appendAIMessage = function appendAIMessage(role, text) {
    var safeText = String(text || '').trim();
    if (!safeText) return;
    setAIMessages(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        role: role,
        text: safeText
      }]);
    });
  };
  var normalizeAISelection = function normalizeAISelection(value) {
    if (Array.isArray(value)) return value.map(function (item) {
      return String(item || '').trim();
    }).filter(Boolean);
    var singleValue = String(value || '').trim();
    return singleValue ? [singleValue] : [];
  };
  var normalizeAIFilterToken = function normalizeAIFilterToken(value) {
    return String(value || '').trim().toLowerCase().replace(/[\s._\-\/(),]+/g, '').replace(/\u200b|\ufeff/g, '');
  };
  var resolveAISelectionWithOptions = function resolveAISelectionWithOptions(options, values) {
    var normalizedValues = normalizeAISelection(values);
    if (normalizedValues.length === 0 || options.length === 0) return normalizedValues;
    var seen = {};
    var matched = [];
    normalizedValues.forEach(function (selection) {
      if (options.includes(selection)) {
        if (!seen[selection]) {
          seen[selection] = true;
          matched.push(selection);
        }
        return;
      }
      var normalizedSelection = normalizeAIFilterToken(selection);
      if (!normalizedSelection) return;
      var exactMatch = options.find(function (option) {
        return normalizeAIFilterToken(option) === normalizedSelection;
      });
      var looseMatch = exactMatch || options.find(function (option) {
        var normalizedOption = normalizeAIFilterToken(option);
        return normalizedOption.indexOf(normalizedSelection) >= 0 || normalizedSelection.indexOf(normalizedOption) >= 0;
      });
      if (looseMatch && !seen[looseMatch]) {
        seen[looseMatch] = true;
        matched.push(looseMatch);
      }
    });
    return matched;
  };
  var resolveAISelectionAgainstOptions = function resolveAISelectionAgainstOptions(key, values) {
    return resolveAISelectionWithOptions(getUniqueValues(key) || [], values);
  };
  var DIRECT_FILTER_KEY_PRIORITY = ['province', 'district', 'brand', 'model', 'group', 'cv', 'size', 'sku', 'region', 'month'];
  var DIRECT_FILTER_LABELS = {
    month: 'เดือน',
    region: 'ภาค',
    province: 'จังหวัด',
    district: 'เขต',
    cv: 'CV',
    group: 'กลุ่มสินค้า',
    brand: 'แบรนด์',
    model: 'รุ่น',
    size: 'ขนาด',
    sku: 'SKU'
  };
  var scoreDirectFilterOption = function scoreDirectFilterOption(candidate, option) {
    var normalizedCandidate = normalizeAIFilterToken(candidate);
    var normalizedOption = normalizeAIFilterToken(option);
    if (!normalizedCandidate || !normalizedOption) return 0;
    if (normalizedCandidate === normalizedOption) return 140;
    if (normalizedOption.indexOf(normalizedCandidate) >= 0) {
      return Math.max(96, 128 - Math.min(24, normalizedOption.length - normalizedCandidate.length));
    }
    if (normalizedCandidate.indexOf(normalizedOption) >= 0 && normalizedOption.length >= 2) {
      return Math.max(78, 110 - Math.min(24, normalizedCandidate.length - normalizedOption.length));
    }
    return 0;
  };
  var pickBestDirectFilterMatch = function pickBestDirectFilterMatch(options, candidateTexts) {
    var bestMatch = null;
    (candidateTexts || []).forEach(function (candidate) {
      if (!candidate) return;
      (options || []).forEach(function (option) {
        var score = scoreDirectFilterOption(candidate, option);
        if (score <= 0) return;
        if (!bestMatch || score > bestMatch.score || score === bestMatch.score && String(option).length < String(bestMatch.value).length) {
          bestMatch = {
            value: option,
            score: score
          };
        }
      });
    });
    return bestMatch && bestMatch.score >= 78 ? [bestMatch.value] : [];
  };
  var buildDirectFilterActionPayload = function buildDirectFilterActionPayload(questionText) {
    var rawQuestion = String(questionText || '').trim();
    if (!rawQuestion) return null;
    var cleanedQuestion = rawQuestion.replace(/ช่วย|ขอ|ให้|เฉพาะ|กรอง|ตัวกรอง|ระบบ|ข้อมูล|ขาย|ดู|เอา|หน่อย|ครับ|ค่ะ|คะ|นะ|ที|please|จังหวัด|เขต|แบรนด์|รุ่น|กลุ่มสินค้า|กลุ่ม|ขนาด|ลูกค้า|sku|cv|ภาค|เดือน/gi, ' ').replace(/\s+/g, ' ').trim();
    var candidateTexts = [];
    if (cleanedQuestion) candidateTexts.push(cleanedQuestion);
    rawQuestion.split(/[\n,|/]+/).map(function (part) {
      return String(part || '').trim();
    }).filter(Boolean).forEach(function (part) {
      if (!candidateTexts.includes(part)) candidateTexts.push(part);
    });
    cleanedQuestion.split(/\s+/).map(function (part) {
      return String(part || '').trim();
    }).filter(function (part) {
      return part && part.length >= 2;
    }).forEach(function (part) {
      if (!candidateTexts.includes(part)) candidateTexts.push(part);
    });
    var nextFilters = {};
    var matchedSummaries = [];
    DIRECT_FILTER_KEY_PRIORITY.forEach(function (key) {
      if (lockedFilters[key] && lockedFilters[key].length > 0) return;
      var options = getUniqueValues(key) || [];
      if (!options.length) return;
      var matchedValues = pickBestDirectFilterMatch(options, candidateTexts);
      if (matchedValues.length > 0) {
        nextFilters[key] = matchedValues;
        matchedSummaries.push("".concat(DIRECT_FILTER_LABELS[key] || key, " = ").concat(matchedValues.join(', ')));
      }
    });
    if (Object.keys(nextFilters).length === 0) return null;
    return {
      action: 'set_filters',
      filters: nextFilters,
      summaryText: matchedSummaries.join(' | ')
    };
  };
  var tryApplyDirectFilterQuestion = function tryApplyDirectFilterQuestion(questionText) {
    var actionPayload = buildDirectFilterActionPayload(questionText);
    if (!actionPayload) return null;
    applyAIAction(actionPayload);
    return {
      actionPayload: actionPayload,
      answer: "กรองข้อมูลให้แล้ว: ".concat(actionPayload.summaryText),
      statusMessage: "กรองข้อมูลให้แล้ว: ".concat(actionPayload.summaryText)
    };
  };
  var getAIQueryFieldValue = function getAIQueryFieldValue(item, key) {
    if (key === 'year') return getYearLabelFromItem(item, false);
    if (key === 'month') return getFilterItemValue(item, 'month');
    return normalizeDimensionValue(getFilterItemValue(item, key));
  };
  var resolveAIQueryValues = function resolveAIQueryValues(key, values, sourceRows) {
    var options;
    if (key === 'year') {
      options = Array.from(new Set((sourceRows || []).map(function (item) {
        return getAIQueryFieldValue(item, 'year');
      }).filter(Boolean))).sort(sortYearLabels);
    } else if (key === 'month') {
      var foundMonths = Array.from(new Set((sourceRows || []).map(function (item) {
        return getAIQueryFieldValue(item, 'month');
      }).filter(Boolean)));
      options = THAI_MONTHS.filter(function (monthLabel) {
        return foundMonths.includes(monthLabel);
      });
    } else {
      options = Array.from(new Set((sourceRows || []).map(function (item) {
        return getAIQueryFieldValue(item, key);
      }).filter(function (value) {
        return value !== null && value !== undefined && value !== '' && value !== '-';
      }))).sort();
    }
    return resolveAISelectionWithOptions(options || [], values);
  };
  var getAIQueryMetricValue = function getAIQueryMetricValue(item, dataset, metric) {
    if (dataset === 'target') {
      if (metric === 'ton') return Number(item.targetTon || 0);
      return Number((item.targetValue !== undefined ? item.targetValue : item.target) || 0);
    }
    if (metric === 'qty') return Number(item.qty || 0);
    if (metric === 'ton') return Number(item.ton || 0);
    return Number(item.sales || 0);
  };
  var executeAIQueryPlan = function executeAIQueryPlan(queryPlan) {
    if (!queryPlan || _typeof(queryPlan) !== 'object') return null;
    var dataset = String(queryPlan.dataset || 'sales').trim().toLowerCase() === 'target' ? 'target' : 'sales';
    var baseScope = String(queryPlan.baseScope || 'all_data').trim().toLowerCase() === 'current_filters' ? 'current_filters' : 'all_data';
    var metric = ['value', 'qty', 'ton'].includes(queryPlan.metricMode) ? queryPlan.metricMode : metricMode;
    var sortDirection = String(queryPlan.sortDirection || 'desc').trim().toLowerCase() === 'asc' ? 'asc' : 'desc';
    var groupBy = normalizeAISelection(queryPlan.groupBy).filter(function (key) {
      return ['year', 'month', 'region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'].includes(key);
    });
    var limit = Math.min(80, Math.max(1, Number(queryPlan.limit || 20) || 20));
    var baseRows = dataset === 'target' ? baseScope === 'current_filters' ? currentFilteredTargetRowsForAI : targetData : baseScope === 'current_filters' ? currentFilteredSalesRowsForAI : fullSalesRowsForAI;
    var rawFilters = queryPlan.filters && _typeof(queryPlan.filters) === 'object' ? queryPlan.filters : {};
    var resolvedFilters = {};
    ['year', 'month', 'region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'].forEach(function (key) {
      if (!(key in rawFilters)) return;
      var resolved = resolveAIQueryValues(key, rawFilters[key], baseRows);
      if (resolved.length > 0) resolvedFilters[key] = resolved;
    });
    var matchedRows = (baseRows || []).filter(function (item) {
      return Object.entries(resolvedFilters).every(function (_ref13) {
        var _ref14 = _slicedToArray(_ref13, 2),
          key = _ref14[0],
          values = _ref14[1];
        var rowValue = getAIQueryFieldValue(item, key);
        return values.includes(rowValue);
      });
    });
    var groupedMap = {};
    if (groupBy.length === 0) {
      groupedMap.__total__ = {
        metricValue: matchedRows.reduce(function (sum, item) {
          return sum + getAIQueryMetricValue(item, dataset, metric);
        }, 0)
      };
    } else {
      matchedRows.forEach(function (item) {
        var rowObj = {};
        groupBy.forEach(function (key) {
          rowObj[key] = getAIQueryFieldValue(item, key) || '-';
        });
        var groupKey = groupBy.map(function (key) {
          return rowObj[key];
        }).join('||');
        if (!groupedMap[groupKey]) {
          groupedMap[groupKey] = _objectSpread({}, rowObj);
          groupedMap[groupKey].metricValue = 0;
        }
        groupedMap[groupKey].metricValue += getAIQueryMetricValue(item, dataset, metric);
      });
    }
    var rows = Object.values(groupedMap).sort(function (a, b) {
      var diff = Number(b.metricValue || 0) - Number(a.metricValue || 0);
      if (sortDirection === 'asc') diff = -diff;
      if (diff !== 0) return diff;
      return JSON.stringify(a).localeCompare(JSON.stringify(b), 'th');
    }).slice(0, limit).map(function (row) {
      return _objectSpread(_objectSpread({}, row), {}, {
        metricValue: Number(row.metricValue || 0)
      });
    });
    return {
      dataset: dataset,
      baseScope: baseScope,
      metricMode: metric,
      sortDirection: sortDirection,
      groupBy: groupBy,
      filtersApplied: resolvedFilters,
      sourceRows: Number((baseRows || []).length || 0),
      matchedRows: Number((matchedRows || []).length || 0),
      groupedRows: Number(rows.length || 0),
      totalMetricValue: matchedRows.reduce(function (sum, item) {
        return sum + getAIQueryMetricValue(item, dataset, metric);
      }, 0),
      rows: rows
    };
  };
  var callAuthWebApp = /*#__PURE__*/function () {
    var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(mode, extraPayload) {
      var payload, result, errorMessage;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            payload = _objectSpread({
              mode: mode
            }, extraPayload || {});
            _context12.n = 1;
            return callAppsScriptJsonp(payload, 30000).catch(function (jsonpError) {
              console.warn('JSONP Apps Script auth failed, fallback to iframe bridge:', jsonpError);
              return callAppsScriptBridge(payload, 30000).catch(function (bridgeError) {
                console.warn('Iframe Apps Script auth failed:', bridgeError);
                throw bridgeError && bridgeError.message ? bridgeError : jsonpError;
              });
            }).catch(function (error) {
              var message = error && error.message ? error.message : String(error || 'เรียกระบบล็อกอินไม่สำเร็จ');
              if (String(mode || '').trim().toLowerCase() !== 'login' && isSessionExpiredMessage(message)) {
                forceReturnToLogin('session หมดอายุ กรุณาเข้าสู่ระบบใหม่');
              }
              throw error && error.message ? error : new Error(message);
            });
          case 1:
            result = _context12.v;
            if (result && result.ok) {
              if (String(mode || '').trim().toLowerCase() === 'verify_session' && result.auth) {
                if (result.auth.token) setAuthSessionToken(result.auth.token);
                if (result.auth.expiresAt) setAuthSessionExpiresAt(String(result.auth.expiresAt || ''));
                if (result.auth.user) setAuthUser(result.auth.user);
              }
              _context12.n = 4;
              break;
            }
            errorMessage = result && result.error ? result.error : 'เรียกระบบล็อกอินไม่สำเร็จ';
            if (String(mode || '').trim().toLowerCase() !== 'login' && isSessionExpiredMessage(errorMessage)) {
              forceReturnToLogin('session หมดอายุ กรุณาเข้าสู่ระบบใหม่');
            }
            throw new Error(errorMessage);
          case 4:
            return _context12.a(2, result);
        }
      }, _callee12);
    }));
    return function callAuthWebApp(_x, _x2) {
      return _ref12.apply(this, arguments);
    };
  }();
  var callAIWebApp = /*#__PURE__*/function () {
    var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(mode, questionText, contextPayload, extraPayload) {
      var result, errorMessage;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            _context13.n = 1;
            return callAppsScriptBridge(_objectSpread({
              mode: mode,
              question: questionText,
              context: contextPayload,
              authToken: authSessionToken
            }, extraPayload || {}), /^sync_/i.test(String(mode || '')) ? 180000 : 25000).catch(function (error) {
              var message = error && error.message ? error.message : String(error || 'เรียก AI ไม่สำเร็จ');
              if (isSessionExpiredMessage(message)) {
                forceReturnToLogin('session หมดอายุ กรุณาเข้าสู่ระบบใหม่');
              }
              throw error && error.message ? error : new Error(message);
            });
          case 1:
            result = _context13.v;
            if (result && result.ok) {
              _context13.n = 4;
              break;
            }
            errorMessage = result && result.error ? result.error : 'เรียก AI ไม่สำเร็จ';
            if (isSessionExpiredMessage(errorMessage)) {
              forceReturnToLogin('session หมดอายุ กรุณาเข้าสู่ระบบใหม่');
            }
            throw new Error(errorMessage);
          case 4:
            return _context13.a(2, result);
        }
      }, _callee13);
    }));
    return function callAIWebApp(_x, _x2, _x3, _x4) {
      return _ref13.apply(this, arguments);
    };
  }();
  var callAppsScriptJson = function callAppsScriptJson(payload, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var targetUrl = String(aiWebAppUrl || '').trim();
      if (!targetUrl) {
        reject(new Error('ระบบเชื่อมต่อ Google Apps Script ยังไม่พร้อม'));
        return;
      }
      if (typeof fetch === 'undefined') {
        reject(new Error('อุปกรณ์นี้ไม่รองรับการเชื่อมต่อ Apps Script แบบ JSON'));
        return;
      }
      var payloadText = JSON.stringify(payload || {});
      if (payloadText.length > 14000) {
        reject(new Error('payload ใหญ่เกินไปสำหรับ JSON GET'));
        return;
      }
      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timeoutId = controller ? window.setTimeout(function () {
        return controller.abort();
      }, Number(timeoutMs || 90000)) : null;
      var joiner = targetUrl.indexOf('?') >= 0 ? '&' : '?';
      var requestUrl = "".concat(targetUrl).concat(joiner, "payload=").concat(encodeURIComponent(payloadText), "&_=").concat(Date.now());
      fetch(requestUrl, {
        method: 'GET',
        redirect: 'follow',
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      }).then(function (response) {
        return response.text().then(function (text) {
          if (timeoutId) window.clearTimeout(timeoutId);
          var textSummary = String(text || '').replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
          if (!response.ok) {
            var httpError = new Error("Google Apps Script HTTP ".concat(response.status).concat(textSummary ? ": ".concat(textSummary) : ''));
            httpError.noBridgeFallback = true;
            throw httpError;
          }
          try {
            resolve(JSON.parse(text));
          } catch (_err) {
            var parseError = new Error(textSummary ? "Google Apps Script ไม่ได้ตอบกลับเป็น JSON: ".concat(textSummary) : 'Google Apps Script ไม่ได้ตอบกลับเป็น JSON');
            parseError.noBridgeFallback = true;
            throw parseError;
          }
        });
      }).catch(function (error) {
        if (timeoutId) window.clearTimeout(timeoutId);
        if (error && error.name === 'AbortError') {
          reject(new Error('เชื่อมต่อ Google Apps Script ไม่สำเร็จหรือใช้เวลานานเกินไป'));
          return;
        }
        reject(error instanceof Error ? error : new Error(String(error || 'เรียก Google Apps Script ไม่สำเร็จ')));
      });
    });
  };
  var callAppsScriptJsonp = function callAppsScriptJsonp(payload, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var targetUrl = String(aiWebAppUrl || '').trim();
      if (!targetUrl) {
        reject(new Error('ระบบเชื่อมต่อ Google Apps Script ยังไม่พร้อม'));
        return;
      }
      if (typeof document === 'undefined' || typeof window === 'undefined') {
        reject(new Error('อุปกรณ์นี้ไม่รองรับการเชื่อมต่อ Apps Script แบบ JSONP'));
        return;
      }
      var payloadText = JSON.stringify(payload || {});
      if (payloadText.length > 14000) {
        reject(new Error('payload ใหญ่เกินไปสำหรับ JSONP'));
        return;
      }
      var requestId = "jsonp-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2));
      var callbackName = "__pcgGasJsonp_".concat(requestId.replace(/[^A-Za-z0-9_$]/g, '_'));
      var script = document.createElement('script');
      var timeoutId = null;
      var settled = false;
      var cleanup = function cleanup() {
        if (timeoutId) window.clearTimeout(timeoutId);
        try {
          delete window[callbackName];
        } catch (_err) {
          window[callbackName] = undefined;
        }
        if (script.parentNode) script.parentNode.removeChild(script);
      };
      var finish = function finish(fn, value) {
        if (settled) return;
        settled = true;
        cleanup();
        fn(value);
      };
      window[callbackName] = function (result) {
        finish(resolve, result || {});
      };
      script.async = true;
      script.onerror = function () {
        finish(reject, new Error('เชื่อมต่อ Google Apps Script ผ่าน JSONP ไม่สำเร็จ'));
      };
      var joiner = targetUrl.indexOf('?') >= 0 ? '&' : '?';
      script.src = "".concat(targetUrl).concat(joiner, "payload=").concat(encodeURIComponent(payloadText), "&callback=").concat(encodeURIComponent(callbackName), "&_=").concat(Date.now());
      timeoutId = window.setTimeout(function () {
        finish(reject, new Error('เชื่อมต่อ Google Apps Script ไม่สำเร็จหรือใช้เวลานานเกินไป'));
      }, Number(timeoutMs || 90000));
      document.head.appendChild(script);
    });
  };
  var callAppsScriptBridge = function callAppsScriptBridge(payload, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var targetUrl = String(aiWebAppUrl || '').trim();
      if (!targetUrl) {
        reject(new Error('ระบบเชื่อมต่อ Google Apps Script ยังไม่พร้อม'));
        return;
      }
      if (typeof document === 'undefined' || typeof window === 'undefined') {
        reject(new Error('อุปกรณ์นี้ไม่รองรับการเชื่อมต่อ Apps Script'));
        return;
      }
      var requestId = "req-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2));
      var iframe = document.createElement('iframe');
      iframe.name = requestId;
      iframe.style.display = 'none';
      iframe.setAttribute('aria-hidden', 'true');
      var bridgePayload = _objectSpread(_objectSpread({}, payload || {}), {}, {
        __transport: 'iframe',
        requestId: requestId
      });
      var payloadText = JSON.stringify(bridgePayload);
      var useGetBridge = /^(health|debug_health|login|verify_session|logout|reset_password|change_password_public)$/i.test(String(payload && payload.mode || '')) && payloadText.length < 14000;
      var form = null;
      if (!useGetBridge) {
        form = document.createElement('form');
        form.method = 'POST';
        form.action = targetUrl;
        form.target = requestId;
        form.style.display = 'none';
        var input = document.createElement('input');
        input.type = 'hidden';
        input.name = 'payload';
        input.value = payloadText;
        form.appendChild(input);
      }
      var settled = false;
      var timeoutId = null;
      var cleanup = function cleanup() {
        if (timeoutId) clearTimeout(timeoutId);
        window.removeEventListener('message', handleMessage);
        if (form && form.parentNode) form.parentNode.removeChild(form);
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      };
      var finish = function finish(fn, value) {
        if (settled) return;
        settled = true;
        cleanup();
        fn(value);
      };
      var handleMessage = function handleMessage(event) {
        var data = event.data;
        if (!data || data.scope !== 'pcg-ai-webapp' || data.requestId !== requestId) return;
        var result = data.result || {};
        if (data.ok || result.ok) finish(resolve, result);else finish(reject, new Error(result && result.error ? result.error : 'เรียกระบบไม่สำเร็จ'));
      };
      window.addEventListener('message', handleMessage);
      timeoutId = window.setTimeout(function () {
        finish(reject, new Error('เชื่อมต่อ Google Apps Script ไม่สำเร็จหรือใช้เวลานานเกินไป'));
      }, Number(timeoutMs || 25000));
      document.body.appendChild(iframe);
      try {
        if (useGetBridge) {
          var joiner = targetUrl.indexOf('?') >= 0 ? '&' : '?';
          iframe.src = "".concat(targetUrl).concat(joiner, "payload=").concat(encodeURIComponent(payloadText), "&_=").concat(Date.now());
        } else {
          document.body.appendChild(form);
          form.submit();
        }
      } catch (error) {
        finish(reject, error instanceof Error ? error : new Error(String(error || 'ส่งคำขอไม่สำเร็จ')));
      }
    });
  };
  var verifyAppsScriptDeployment = function verifyAppsScriptDeployment() {
    return callAppsScriptJsonp({
      mode: 'health'
    }, 15000).then(function (health) {
      var liveVersion = String(health && health.version || '').trim();
      if (liveVersion !== EXPECTED_APP_SCRIPT_VERSION) {
        throw new Error("Apps Script ยังไม่ใช่เวอร์ชันล่าสุด หรือ URL ไม่ตรงกัน (ต้องเป็น ".concat(EXPECTED_APP_SCRIPT_VERSION, " แต่ตอนนี้เป็น ").concat(liveVersion || 'ไม่พบ version', ")"));
      }
      return health;
    }).catch(function (error) {
      var message = error && error.message ? error.message : String(error || 'ตรวจสอบ Apps Script ไม่สำเร็จ');
      if (message.indexOf(EXPECTED_APP_SCRIPT_VERSION) >= 0 || message.indexOf('version') >= 0) {
        throw new Error(message);
      }
      if (message.indexOf('เข้าสู่ระบบ') >= 0 || message.indexOf('session') >= 0) {
        throw new Error("Apps Script ยังไม่ใช่เวอร์ชันล่าสุด หรือ URL ไม่ตรงกัน (ต้องเป็น ".concat(EXPECTED_APP_SCRIPT_VERSION, " แต่ตอนนี้ health ยังถูกบังคับ login)"));
      }
      throw new Error("ตรวจสอบ Apps Script ไม่สำเร็จ: ".concat(message));
    });
  };
  var base64ToUint8Array = function base64ToUint8Array(base64Text) {
    var cleanText = String(base64Text || '').replace(/\s+/g, '');
    if (!cleanText) return new Uint8Array(0);
    var binaryText = atob(cleanText);
    var output = new Uint8Array(binaryText.length);
    for (var i = 0; i < binaryText.length; i++) {
      output[i] = binaryText.charCodeAt(i);
    }
    return output;
  };
  var normalizeBridgeRowMatrix = function normalizeBridgeRowMatrix(rows) {
    return Array.isArray(rows) ? rows.map(function (row) {
      return (Array.isArray(row) ? row : []).map(function (cell) {
        return cell === undefined || cell === null ? '' : cell;
      });
    }) : [];
  };
  var sanitizeWorkbookSheetName = function sanitizeWorkbookSheetName(sheetName) {
    var usedNames = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var rawName = String(sheetName || '').trim() || 'Sheet';
    var cleaned = rawName.replace(/[\\/?*:[\]]/g, ' ').replace(/\s+/g, ' ').trim() || 'Sheet';
    var baseName = cleaned.slice(0, 31) || 'Sheet';
    var nextName = baseName;
    var suffix = 1;
    while (usedNames[nextName]) {
      var tail = "_".concat(suffix);
      nextName = "".concat(baseName.slice(0, Math.max(1, 31 - tail.length))).concat(tail);
      suffix += 1;
    }
    usedNames[nextName] = true;
    return nextName;
  };
  var buildWorkbookFileFromSheets = function buildWorkbookFileFromSheets(workbookSheets, defaultFileName) {
    var sourceInfo = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var normalizedSheets = Array.isArray(workbookSheets) ? workbookSheets : [];
    if (!normalizedSheets.length) return null;
    var workbook = XLSX.utils.book_new();
    var usedSheetNames = {};
    normalizedSheets.forEach(function (sheet, sheetIndex) {
      var sheetRows = normalizeBridgeRowMatrix(sheet && sheet.rows);
      var worksheet = XLSX.utils.aoa_to_sheet(sheetRows.length ? sheetRows : [[]]);
      var safeSheetName = sanitizeWorkbookSheetName(sheet && sheet.name ? sheet.name : "Sheet".concat(sheetIndex + 1), usedSheetNames);
      XLSX.utils.book_append_sheet(workbook, worksheet, safeSheetName);
    });
    var workbookArray = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });
    var fileName = String(defaultFileName || sourceInfo.fileName || sourceInfo.spreadsheetName || 'source.xlsx').trim() || 'source.xlsx';
    if (!/\.xlsx$/i.test(fileName)) fileName = "".concat(fileName, ".xlsx");
    var workbookBlob = new Blob([workbookArray], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    return new File([workbookBlob], fileName, {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
  };
  var extractSpreadsheetIdFromUrl = function extractSpreadsheetIdFromUrl(sourceUrl) {
    var match = String(sourceUrl || '').match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/i);
    return match ? match[1] : '';
  };
  var extractDriveFileIdFromUrl = function extractDriveFileIdFromUrl(sourceUrl) {
    var text = String(sourceUrl || '').trim();
    if (!text) return '';
    var spreadsheetId = extractSpreadsheetIdFromUrl(text);
    if (spreadsheetId) return spreadsheetId;
    var fileMatch = text.match(/\/file\/d\/([a-zA-Z0-9-_]+)/i);
    if (fileMatch && fileMatch[1]) return fileMatch[1];
    var idMatch = text.match(/[?&]id=([a-zA-Z0-9-_]+)/i);
    if (idMatch && idMatch[1]) return idMatch[1];
    if (/^[a-zA-Z0-9-_]{20,}$/.test(text) && text.indexOf('/') < 0) return text;
    return '';
  };
  var extractDriveFolderIdFromUrl = function extractDriveFolderIdFromUrl(sourceUrl) {
    var text = String(sourceUrl || '').trim();
    if (!text) return '';
    var folderMatch = text.match(/\/folders\/([a-zA-Z0-9-_]+)/i) || text.match(/folders\/([a-zA-Z0-9-_]+)/i);
    if (folderMatch && folderMatch[1]) return folderMatch[1];
    var idMatch = text.match(/[?&](?:folder|folderId)=([a-zA-Z0-9-_]+)/i);
    if (idMatch && idMatch[1]) return idMatch[1];
    return '';
  };
  var buildGoogleSheetExportUrl = function buildGoogleSheetExportUrl(sourceUrl) {
    var spreadsheetId = extractSpreadsheetIdFromUrl(sourceUrl);
    if (!spreadsheetId) {
      throw new Error('ไม่พบ Spreadsheet ID จากลิงก์ต้นทาง');
    }
    return "https://docs.google.com/spreadsheets/d/".concat(encodeURIComponent(spreadsheetId), "/export?format=xlsx");
  };
  var buildGoogleSheetCsvExportUrl = function buildGoogleSheetCsvExportUrl(sourceUrl) {
    var spreadsheetId = extractSpreadsheetIdFromUrl(sourceUrl);
    if (!spreadsheetId) {
      throw new Error('ไม่พบ Spreadsheet ID จากลิงก์ต้นทาง');
    }
    return "https://docs.google.com/spreadsheets/d/".concat(encodeURIComponent(spreadsheetId), "/gviz/tq?tqx=out:csv");
  };
  var isLikelyDirectSourceFileUrl = function isLikelyDirectSourceFileUrl(sourceUrl) {
    var safeUrl = String(sourceUrl || '').trim();
    if (!safeUrl) return false;
    if (extractDriveFolderIdFromUrl(safeUrl)) return false;
    if (extractSpreadsheetIdFromUrl(safeUrl)) return true;
    if (extractDriveFileIdFromUrl(safeUrl)) return true;
    if (/\.xlsx(?:[?#].*)?$/i.test(safeUrl) || /\.xlsm?(?:[?#].*)?$/i.test(safeUrl) || /\.csv(?:[?#].*)?$/i.test(safeUrl)) return true;
    if (/\/export\?/i.test(safeUrl) || /[?&]export=download/i.test(safeUrl) || /\/uc\?/i.test(safeUrl)) return true;
    return /^https?:\/\//i.test(safeUrl);
  };
  var inferFileNameFromSourceUrl = function inferFileNameFromSourceUrl(sourceUrl, fallbackFileName) {
    var safeUrl = String(sourceUrl || '').trim();
    if (!safeUrl) return String(fallbackFileName || 'source.xlsx').trim() || 'source.xlsx';
    var fileNameMatch = safeUrl.match(/\/([^/?#]+?\.(?:xlsx|xlsm|xls|csv))(?:[?#]|$)/i);
    if (fileNameMatch && fileNameMatch[1]) {
      try {
        return decodeURIComponent(fileNameMatch[1]).trim();
      } catch (_error2) {
        return String(fileNameMatch[1]).trim();
      }
    }
    return String(fallbackFileName || 'source.xlsx').trim() || 'source.xlsx';
  };
  var buildDirectSourceFetchInfo = function buildDirectSourceFetchInfo(sourceUrl, fallbackFileName) {
    var safeUrl = String(sourceUrl || '').trim();
    var spreadsheetId = extractSpreadsheetIdFromUrl(safeUrl);
    if (spreadsheetId) {
      return {
        requestUrl: buildGoogleSheetExportUrl(safeUrl),
        kind: 'google-sheet-export',
        fileName: String(fallbackFileName || 'source.xlsx').trim() || 'source.xlsx'
      };
    }
    var driveFileId = extractDriveFileIdFromUrl(safeUrl);
    if (driveFileId) {
      return {
        requestUrl: "https://drive.google.com/uc?export=download&id=".concat(encodeURIComponent(driveFileId)),
        kind: 'drive-file',
        fileName: inferFileNameFromSourceUrl(safeUrl, fallbackFileName)
      };
    }
    if (!/^https?:\/\//i.test(safeUrl)) {
      throw new Error('ลิงก์ต้นทางไม่ถูกต้อง');
    }
    return {
      requestUrl: safeUrl,
      kind: 'direct-file',
      fileName: inferFileNameFromSourceUrl(safeUrl, fallbackFileName)
    };
  };
  var buildDirectSourceFetchCandidates = function buildDirectSourceFetchCandidates(sourceUrl, fallbackFileName) {
    var safeUrl = String(sourceUrl || '').trim();
    var preferredFileName = String(fallbackFileName || 'source.xlsx').trim() || 'source.xlsx';
    var spreadsheetId = extractSpreadsheetIdFromUrl(safeUrl);
    var primaryInfo, csvFileName, directInfo;
    if (spreadsheetId) {
      primaryInfo = buildDirectSourceFetchInfo(safeUrl, preferredFileName);
      csvFileName = preferredFileName.replace(/\.(xlsx|xlsm?|csv)$/i, '') || 'source';
      csvFileName = "".concat(csvFileName, ".csv");
      return [primaryInfo, {
        requestUrl: buildGoogleSheetCsvExportUrl(safeUrl),
        kind: 'google-sheet-csv',
        fileName: csvFileName
      }];
    }
    directInfo = buildDirectSourceFetchInfo(safeUrl, preferredFileName);
    return [directInfo];
  };
  var extractPreferredSalesYearHint = function extractPreferredSalesYearHint(folderPath, fileName, sheetName) {
    var sources = [folderPath, fileName, sheetName];
    for (var i = 0; i < sources.length; i++) {
      var yearLabel = extractYearLabelFromText(sources[i]);
      if (yearLabel) return normalizeYearLabel(yearLabel);
    }
    return '';
  };
  var inferParsedSalesYearHint = function inferParsedSalesYearHint(parsedData) {
    var safeData = parsedData && _typeof(parsedData) === 'object' ? parsedData : {};
    var yearCandidates = [].concat(_toConsumableArray((safeData.monthly || []).map(function (item) {
      return getYearLabelFromItem(item);
    })), _toConsumableArray((safeData.yearly || []).map(function (item) {
      return getYearLabelFromItem(item, false);
    })), _toConsumableArray(Object.keys(normalizeSalesUpdateMeta(safeData.salesUpdateMeta).monthly.sales || {})), _toConsumableArray(Object.keys(normalizeSalesUpdateMeta(safeData.salesUpdateMeta).yearly.sales || {}).filter(function (key) {
      return key !== 'default';
    }))).filter(function (yearLabel) {
      return yearLabel && isReasonableYearLabel(yearLabel);
    });
    if (!yearCandidates.length) return '';
    return yearCandidates.sort(function (a, b) {
      return sortYearLabels(b, a);
    })[0];
  };
  var getParsedSalesCoverageScore = function getParsedSalesCoverageScore(parsedData) {
    var safeData = parsedData && _typeof(parsedData) === 'object' ? parsedData : {};
    var monthlyMetrics = new Set();
    var yearlyMetrics = new Set();
    (safeData.monthly || []).forEach(function (item) {
      if (Number(item && item.sales || 0) !== 0) monthlyMetrics.add('sales');
      if (Number(item && item.qty || 0) !== 0) monthlyMetrics.add('qty');
      if (Number(item && item.ton || 0) !== 0) monthlyMetrics.add('ton');
    });
    (safeData.yearly || []).forEach(function (item) {
      if (Number(item && item.sales || 0) !== 0) yearlyMetrics.add('sales');
      if (Number(item && item.qty || 0) !== 0) yearlyMetrics.add('qty');
      if (Number(item && item.ton || 0) !== 0) yearlyMetrics.add('ton');
    });
    return monthlyMetrics.size * 100 + yearlyMetrics.size * 10 + (safeData.monthly || []).length * 0.001 + (safeData.yearly || []).length * 0.0001;
  };
  var getParsedSalesPrimaryTotal = function getParsedSalesPrimaryTotal(parsedData) {
    var safeData = parsedData && _typeof(parsedData) === 'object' ? parsedData : {};
    var yearlySales = (safeData.yearly || []).reduce(function (sum, item) {
      return sum + Number(item && item.sales || 0);
    }, 0);
    if (yearlySales > 0) return yearlySales;
    return (safeData.monthly || []).reduce(function (sum, item) {
      return sum + Number(item && item.sales || 0);
    }, 0);
  };
  var mergeSalesUpdateMetaValues = function mergeSalesUpdateMetaValues(baseMeta, nextMeta) {
    var mergedMeta = normalizeSalesUpdateMeta(baseMeta);
    var normalizedNext = normalizeSalesUpdateMeta(nextMeta);
    ['sales', 'qty', 'ton'].forEach(function (metricKey) {
      mergedMeta.monthly[metricKey] = _objectSpread(_objectSpread({}, mergedMeta.monthly[metricKey]), normalizedNext.monthly[metricKey] || {});
      mergedMeta.yearly[metricKey] = _objectSpread(_objectSpread({}, mergedMeta.yearly[metricKey]), normalizedNext.yearly[metricKey] || {});
    });
    return mergedMeta;
  };
  var combineParsedSalesFolderResults = function combineParsedSalesFolderResults(candidates) {
    var selectedByYear = {};
    (Array.isArray(candidates) ? candidates : []).forEach(function (candidate, index) {
      var parsedData = candidate && candidate.parsedData ? candidate.parsedData : null;
      if (!parsedData) return;
      var yearHint = String(candidate.yearHint || inferParsedSalesYearHint(parsedData) || "__UNSPECIFIED__:".concat(index)).trim();
      var headerCompleteness = Number(candidate.headerCompleteness || 0);
      var coverageScore = Number(candidate.coverageScore || getParsedSalesCoverageScore(parsedData));
      var totalSales = Number(candidate.totalSales || getParsedSalesPrimaryTotal(parsedData));
      var entryCount = Number(candidate.entryCount || ((parsedData.monthly || []).length + (parsedData.yearly || []).length));
      var existing = selectedByYear[yearHint];
      if (!existing || headerCompleteness > existing.headerCompleteness || headerCompleteness === existing.headerCompleteness && coverageScore > existing.coverageScore || headerCompleteness === existing.headerCompleteness && coverageScore === existing.coverageScore && totalSales > existing.totalSales || headerCompleteness === existing.headerCompleteness && coverageScore === existing.coverageScore && totalSales === existing.totalSales && entryCount > existing.entryCount) {
        selectedByYear[yearHint] = {
          yearHint: yearHint,
          parsedData: parsedData,
          headerCompleteness: headerCompleteness,
          coverageScore: coverageScore,
          totalSales: totalSales,
          entryCount: entryCount
        };
      }
    });
    var selectedCandidates = Object.values(selectedByYear);
    return {
      monthly: selectedCandidates.reduce(function (mergedRows, candidate) {
        return mergedRows.concat(candidate.parsedData.monthly || []);
      }, []),
      yearly: selectedCandidates.reduce(function (mergedRows, candidate) {
        return mergedRows.concat(candidate.parsedData.yearly || []);
      }, []),
      salesUpdateMeta: selectedCandidates.reduce(function (mergedMeta, candidate) {
        return mergeSalesUpdateMetaValues(mergedMeta, candidate.parsedData.salesUpdateMeta);
      }, createEmptySalesUpdateMeta())
    };
  };
  var hasParsedSalesContent = function hasParsedSalesContent(parsedData) {
    var safeData = parsedData && _typeof(parsedData) === 'object' ? parsedData : {};
    return (safeData.monthly || []).length > 0 || (safeData.yearly || []).length > 0;
  };
  var resolveConfiguredSourceUrl = function resolveConfiguredSourceUrl(mode, defaultUrl) {
    var userSourceConfig = authUser && authUser.sourceConfig && _typeof(authUser.sourceConfig) === 'object' ? authUser.sourceConfig : {};
    var fallbackUrl = String(mode === 'sync_target_source' ? userSourceConfig.targetUrl || defaultUrl || '' : userSourceConfig.salesUrl || defaultUrl || '').trim();
    if (!authUser || !authSessionToken || !DEFAULT_BOUND_WEB_APP_URL.trim()) {
      return Promise.resolve(fallbackUrl);
    }
    return callAIWebApp(mode, '', {}, {
      resolveOnly: true
    }).then(function (result) {
      var sourceInfo = result && result.source && _typeof(result.source) === 'object' ? result.source : {};
      return String(sourceInfo.spreadsheetUrl || fallbackUrl || '').trim();
    }).catch(function () {
      return fallbackUrl;
    });
  };
  var parseFileNameFromDisposition = function parseFileNameFromDisposition(dispositionValue) {
    var safeValue = String(dispositionValue || '');
    if (!safeValue) return '';
    var utfMatch = safeValue.match(/filename\*=UTF-8''([^;]+)/i);
    if (utfMatch && utfMatch[1]) {
      try {
        return decodeURIComponent(utfMatch[1]).trim();
      } catch (_error) {}
    }
    var basicMatch = safeValue.match(/filename=\"?([^\";]+)\"?/i);
    return basicMatch && basicMatch[1] ? String(basicMatch[1]).trim() : '';
  };
  var fetchSourceLinkFile = function fetchSourceLinkFile(sourceUrl, fallbackFileName, statusLabel) {
    var fetchCandidates = buildDirectSourceFetchCandidates(sourceUrl, fallbackFileName);
    var lastError = null;
    var attemptFetch = function attemptFetch(index) {
      var fetchInfo, controller, timeoutId;
      if (index >= fetchCandidates.length) {
        throw lastError || new Error("โหลดไฟล์".concat(statusLabel || 'ข้อมูล', " จากลิงก์ไม่สำเร็จ"));
      }
      fetchInfo = fetchCandidates[index];
      controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      timeoutId = controller ? window.setTimeout(function () {
        return controller.abort();
      }, 240000) : null;
      return fetch(fetchInfo.requestUrl, {
        method: 'GET',
        redirect: 'follow',
        cache: 'no-store',
        credentials: 'omit',
        mode: 'cors',
        referrerPolicy: 'no-referrer',
        signal: controller ? controller.signal : undefined
      }).then(function (response) {
        var dispositionName = parseFileNameFromDisposition(response.headers.get('content-disposition'));
        if (!response.ok) {
          throw new Error("โหลดไฟล์".concat(statusLabel || 'ข้อมูล', " จากลิงก์ไม่สำเร็จ (HTTP ").concat(response.status, ")"));
        }
        return response.blob().then(function (blob) {
          var inferredMimeType;
          if (!blob || !blob.size) {
            throw new Error("ไฟล์".concat(statusLabel || 'ข้อมูล', " จากลิงก์ว่างเปล่าหรือไม่มีข้อมูล"));
          }
          inferredMimeType = blob.type || (/csv$/i.test(fetchInfo.fileName || '') ? 'text/csv;charset=utf-8' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
          return new File([blob], dispositionName || fetchInfo.fileName || fallbackFileName || 'source.xlsx', {
            type: inferredMimeType
          });
        });
      }).catch(function (error) {
        if (error && error.name === 'AbortError') {
          throw new Error("โหลดไฟล์".concat(statusLabel || 'ข้อมูล', " จากลิงก์ใช้เวลานานเกินไป"));
        }
        lastError = error;
        if (index + 1 < fetchCandidates.length) {
          return attemptFetch(index + 1);
        }
        throw error;
      }).finally(function () {
        if (timeoutId) window.clearTimeout(timeoutId);
      });
    };
    return attemptFetch(0);
  };
  var buildFileFromSyncResult = function buildFileFromSyncResult(result, defaultFileName) {
    var sourceInfo = result && result.source && _typeof(result.source) === 'object' ? result.source : {};
    var workbookFile, rowMatrix, workbook, worksheet, workbookArray, workbookBlob, csvText, csvBlob, binaryBytes, fileName, fileMimeType, fileBlob;
    if (Array.isArray(result && result.workbookSheets) && result.workbookSheets.length > 0) {
      workbookFile = buildWorkbookFileFromSheets(result.workbookSheets, defaultFileName, sourceInfo);
      if (workbookFile) return workbookFile;
    }
    if (result && result.fileBase64) {
      binaryBytes = base64ToUint8Array(result.fileBase64);
      fileName = String(result.fileName || sourceInfo.fileName || defaultFileName || 'source.xlsx');
      fileMimeType = String(result.mimeType || sourceInfo.mimeType || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      fileBlob = new Blob([binaryBytes], {
        type: fileMimeType
      });
      return new File([fileBlob], fileName, {
        type: fileMimeType
      });
    }
    rowMatrix = Array.isArray(result && result.rows) ? result.rows.map(function (row) {
      return (Array.isArray(row) ? row : []).map(function (cell) {
        return cell === undefined || cell === null ? '' : cell;
      });
    }) : [];
    if (rowMatrix.length > 0) {
      workbook = XLSX.utils.book_new();
      worksheet = XLSX.utils.aoa_to_sheet(rowMatrix);
      XLSX.utils.book_append_sheet(workbook, worksheet, sourceInfo.sheetName || 'Sheet1');
      workbookArray = XLSX.write(workbook, {
        bookType: 'xlsx',
        type: 'array'
      });
      workbookBlob = new Blob([workbookArray], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      return new File([workbookBlob], defaultFileName || 'source.xlsx', {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
    }
    csvText = String(result && result.csv || '');
    csvBlob = new Blob([csvText], {
      type: 'text/csv;charset=utf-8'
    });
    return new File([csvBlob], (defaultFileName || 'source').replace(/\.xlsx$/i, '.csv'), {
      type: 'text/csv;charset=utf-8'
    });
  };
  var loadChunkedSheetRows = /*#__PURE__*/function () {
    var _ref14 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(mode, statusLabel) {
      var rowChunkSize, fileChunkSize,
        extraPayload,
        shouldUseWorkbookRows,
        firstResult,
        sourceInfo,
        totalChunks,
        aggregatedFileBase64,
        workbookSheetMap,
        aggregatedWorkbookSheets,
        appendWorkbookSheets,
        nextSheetIndex,
        nextRowOffset,
        totalRows,
        processedRows,
        hasMore,
        headerRow,
        aggregatedRows,
        initialRows,
        _i3,
        chunkResult,
        chunkRows;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.n) {
          case 0:
            rowChunkSize = 350;
            fileChunkSize = 350000;
            extraPayload = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
            shouldUseWorkbookRows = !(extraPayload && (extraPayload.workbookRows === false || String(extraPayload.workbookRows || '').toLowerCase() === 'false'));
            startLoadingStatus("กำลังโหลด".concat(statusLabel || 'ข้อมูล', " จาก Google Sheet..."), 12, true);
            _context14.n = 1;
            return callAIWebApp(mode, '', {}, _objectSpread(_objectSpread({}, extraPayload), {}, {
              chunkIndex: 0,
              chunkSize: rowChunkSize,
              fileChunkSize: fileChunkSize,
              workbookRows: shouldUseWorkbookRows
            }));
          case 1:
            firstResult = _context14.v;
            sourceInfo = firstResult && firstResult.source && _typeof(firstResult.source) === 'object' ? firstResult.source : {};
            totalChunks = Number(sourceInfo.totalChunks || 1);
            if (!(sourceInfo.transport === 'file-chunk' || !firstResult.fileBase64 && firstResult.fileChunkBase64 && totalChunks > 1)) {
              _context14.n = 6;
              break;
            }
            aggregatedFileBase64 = String(firstResult.fileChunkBase64 || '');
            _i3 = 1;
          case 2:
            if (!(_i3 < totalChunks)) {
              _context14.n = 5;
              break;
            }
            updateLoadingStatus("กำลังโหลด".concat(statusLabel || 'ข้อมูล', " จาก Google Sheet (").concat(_i3 + 1, "/").concat(totalChunks, ")"), 12 + Math.round((_i3 + 1) / Math.max(totalChunks, 1) * 36), false);
            _context14.n = 3;
            return callAIWebApp(mode, '', {}, _objectSpread(_objectSpread({}, extraPayload), {}, {
              chunkIndex: _i3,
              chunkSize: rowChunkSize,
              fileChunkSize: fileChunkSize,
              workbookRows: shouldUseWorkbookRows,
              totalChunks: totalChunks,
              fileName: sourceInfo.fileName || '',
              mimeType: sourceInfo.mimeType || ''
            }));
          case 3:
            chunkResult = _context14.v;
            aggregatedFileBase64 += String(chunkResult.fileChunkBase64 || '');
          case 4:
            _i3++;
            _context14.n = 2;
            break;
          case 5:
            firstResult.fileBase64 = aggregatedFileBase64;
            return _context14.a(2, firstResult);
          case 6:
            if (!(sourceInfo.transport === 'workbook-rows-chunk' || Array.isArray(firstResult.workbookSheets) && firstResult.workbookSheets.length > 0)) {
              _context14.n = 13;
              break;
            }
            workbookSheetMap = {};
            aggregatedWorkbookSheets = [];
            appendWorkbookSheets = function appendWorkbookSheets(workbookSheets) {
              (Array.isArray(workbookSheets) ? workbookSheets : []).forEach(function (sheet, sheetIndex) {
                var rawName = String(sheet && sheet.name || '').trim() || "Sheet".concat(sheetIndex + 1);
                var normalizedRows = normalizeBridgeRowMatrix(sheet && sheet.rows);
                var targetSheet = workbookSheetMap[rawName];
                if (!targetSheet) {
                  targetSheet = {
                    name: rawName,
                    rows: [],
                    lastRow: Number(sheet && sheet.lastRow || 0),
                    lastColumn: Number(sheet && sheet.lastColumn || 0)
                  };
                  workbookSheetMap[rawName] = targetSheet;
                  aggregatedWorkbookSheets.push(targetSheet);
                }
                if (Number(sheet && sheet.lastRow || 0) > targetSheet.lastRow) targetSheet.lastRow = Number(sheet && sheet.lastRow || 0);
                if (Number(sheet && sheet.lastColumn || 0) > targetSheet.lastColumn) targetSheet.lastColumn = Number(sheet && sheet.lastColumn || 0);
                if (normalizedRows.length > 0) targetSheet.rows = targetSheet.rows.concat(normalizedRows);
              });
            };
            appendWorkbookSheets(firstResult.workbookSheets);
            nextSheetIndex = Number(sourceInfo.nextSheetIndex || 0);
            nextRowOffset = Number(sourceInfo.nextRowOffset || 0);
            totalRows = Math.max(0, Number(sourceInfo.totalRows || 0));
            processedRows = Math.max(0, Number(sourceInfo.processedRows || 0));
            hasMore = Boolean(sourceInfo.hasMore);
            _i3 = 1;
          case 7:
            if (!hasMore) {
              _context14.n = 12;
              break;
            }
            updateLoadingStatus("กำลังโหลด".concat(statusLabel || 'ข้อมูล', " จาก Google Sheet (").concat(totalRows > 0 ? Math.min(100, Math.round(processedRows / Math.max(totalRows, 1) * 100)) : _i3, "%)"), 12 + Math.round((totalRows > 0 ? processedRows / Math.max(totalRows, 1) : Math.min(_i3 / 12, 1)) * 36), false);
            _context14.n = 8;
            return callAIWebApp(mode, '', {}, _objectSpread(_objectSpread({}, extraPayload), {}, {
              workbookRows: shouldUseWorkbookRows,
              chunkSize: rowChunkSize,
              fileChunkSize: fileChunkSize,
              workbookSheetIndex: nextSheetIndex,
              workbookRowOffset: nextRowOffset
            }));
          case 8:
            chunkResult = _context14.v;
            appendWorkbookSheets(chunkResult && chunkResult.workbookSheets);
            sourceInfo = chunkResult && chunkResult.source && _typeof(chunkResult.source) === 'object' ? chunkResult.source : sourceInfo;
            nextSheetIndex = Number(sourceInfo.nextSheetIndex || 0);
            nextRowOffset = Number(sourceInfo.nextRowOffset || 0);
            totalRows = Math.max(totalRows, Number(sourceInfo.totalRows || 0));
            processedRows = Math.max(processedRows, Number(sourceInfo.processedRows || 0));
            hasMore = Boolean(sourceInfo.hasMore);
          case 9:
            _i3 += 1;
            _context14.n = 7;
            break;
          case 10:
            break;
          case 11:
            break;
          case 12:
            firstResult.source = _objectSpread(_objectSpread({}, sourceInfo), {}, {
              transport: 'workbook-rows-chunk',
              hasMore: false,
              sheetName: '',
              fileName: String(sourceInfo.fileName || sourceInfo.spreadsheetName || 'source.xlsx').trim() || 'source.xlsx'
            });
            firstResult.workbookSheets = aggregatedWorkbookSheets;
            firstResult.rows = [];
            return _context14.a(2, firstResult);
          case 13:
            initialRows = normalizeBridgeRowMatrix(firstResult.rows);
            if (!(sourceInfo.transport === 'rows-chunk' || totalChunks > 1)) {
              _context14.n = 19;
              break;
            }
            headerRow = Array.isArray(firstResult.header) ? firstResult.header.map(function (cell) {
              return cell === undefined || cell === null ? '' : cell;
            }) : initialRows.length > 0 ? initialRows[0] : [];
            aggregatedRows = initialRows.length > 0 ? initialRows.slice(1) : [];
            _i3 = 1;
          case 14:
            if (!(_i3 < totalChunks)) {
              _context14.n = 18;
              break;
            }
            updateLoadingStatus("กำลังโหลด".concat(statusLabel || 'ข้อมูล', " จาก Google Sheet (").concat(_i3 + 1, "/").concat(totalChunks, ")"), 12 + Math.round((_i3 + 1) / Math.max(totalChunks, 1) * 36), false);
            _context14.n = 15;
            return callAIWebApp(mode, '', {}, _objectSpread(_objectSpread({}, extraPayload), {}, {
              chunkIndex: _i3,
              chunkSize: rowChunkSize,
              fileChunkSize: fileChunkSize,
              workbookRows: shouldUseWorkbookRows
            }));
          case 15:
            chunkResult = _context14.v;
            chunkRows = normalizeBridgeRowMatrix(chunkResult.rows);
            if (chunkRows.length > 0) aggregatedRows = aggregatedRows.concat(chunkRows);
          case 16:
            _i3++;
            _context14.n = 14;
            break;
          case 17:
            break;
          case 18:
            firstResult.rows = [headerRow].concat(aggregatedRows);
          case 19:
            return _context14.a(2, firstResult);
        }
      }, _callee14);
    }));
    return function loadChunkedSheetRows(_x5, _x6) {
      return _ref14.apply(this, arguments);
    };
  }();
  useEffect(function () {
    setIsAuthChecking(false);
  }, []);
  var handleLoginSubmit = function handleLoginSubmit() {
    if (!DEFAULT_BOUND_WEB_APP_URL.trim()) {
      setAuthError('ระบบเชื่อมต่อ Google Apps Script ยังไม่พร้อม');
      return Promise.resolve(null);
    }
    if (!authUsername.trim() || !authPassword.trim()) {
      setAuthError('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
      return Promise.resolve(null);
    }
    setIsAuthChecking(true);
    setAuthError('');
    setAuthNotice('');
    return callAuthWebApp('login', {
      username: authUsername,
      password: authPassword
    }).then(function (result) {
      var auth = result && result.auth ? result.auth : null;
      if (!auth || !auth.user || !auth.token) {
        throw new Error('ระบบไม่ได้ส่งข้อมูล session กลับมา');
      }
      setAuthSessionToken(auth.token);
      setAuthSessionExpiresAt(String(auth.expiresAt || ''));
      setAuthUser(auth.user);
      setAuthPassword('');
      setStatusInfo({
        type: 'success',
        message: 'เข้าสู่ระบบสำเร็จ'
      });
      return result;
    }).catch(function (error) {
      setAuthError(error && error.message ? error.message : 'เข้าสู่ระบบไม่สำเร็จ');
      return null;
    }).then(function (result) {
      setIsAuthChecking(false);
      return result;
    }, function (error) {
      setIsAuthChecking(false);
      throw error;
    });
  };
  var handleLoginChangePasswordSubmit = function handleLoginChangePasswordSubmit(payload) {
    var username = String(payload && payload.username || '').trim();
    var currentPassword = String(payload && payload.currentPassword || '').trim();
    var newPassword = String(payload && payload.newPassword || '').trim();
    var confirmPassword = String(payload && payload.confirmPassword || '').trim();
    if (!DEFAULT_BOUND_WEB_APP_URL.trim()) {
      setAuthError('Google Apps Script is not ready.');
      return Promise.resolve(null);
    }
    if (!username || !currentPassword || !newPassword || !confirmPassword) {
      setAuthError('Please enter username, current password, new password and confirmation.');
      setAuthNotice('');
      return Promise.resolve(null);
    }
    if (newPassword.length < 6) {
      setAuthError('New password must be at least 6 characters.');
      setAuthNotice('');
      return Promise.resolve(null);
    }
    if (newPassword !== confirmPassword) {
      setAuthError('New password and confirmation do not match.');
      setAuthNotice('');
      return Promise.resolve(null);
    }
    setIsAuthChecking(true);
    setAuthError('');
    setAuthNotice('');
    return callAuthWebApp('change_password_public', {
      username: username,
      oldPassword: currentPassword,
      newPassword: newPassword
    }).then(function () {
      setAuthUsername(username);
      setAuthPassword('');
      setAuthNotice('Password changed successfully. Please sign in with your new password.');
      return true;
    }).catch(function (error) {
      setAuthError(error && error.message ? error.message : 'Change password failed.');
      return null;
    }).then(function (result) {
      setIsAuthChecking(false);
      return result;
    }, function (error) {
      setIsAuthChecking(false);
      throw error;
    });
  };
  var handleLoginForgotPasswordSubmit = function handleLoginForgotPasswordSubmit(payload) {
    var username = String(payload && payload.username || '').trim();
    var resetCode = String(payload && payload.resetCode || '').trim();
    var newPassword = String(payload && payload.newPassword || '').trim();
    var confirmPassword = String(payload && payload.confirmPassword || '').trim();
    if (!DEFAULT_BOUND_WEB_APP_URL.trim()) {
      setAuthError('Google Apps Script is not ready.');
      return Promise.resolve(null);
    }
    if (!username || !resetCode || !newPassword || !confirmPassword) {
      setAuthError('Please enter username, reset code, new password and confirmation.');
      setAuthNotice('');
      return Promise.resolve(null);
    }
    if (newPassword.length < 6) {
      setAuthError('New password must be at least 6 characters.');
      setAuthNotice('');
      return Promise.resolve(null);
    }
    if (newPassword !== confirmPassword) {
      setAuthError('New password and confirmation do not match.');
      setAuthNotice('');
      return Promise.resolve(null);
    }
    setIsAuthChecking(true);
    setAuthError('');
    setAuthNotice('');
    return callAuthWebApp('reset_password', {
      username: username,
      resetCode: resetCode,
      newPassword: newPassword
    }).then(function () {
      setAuthUsername(username);
      setAuthPassword('');
      setAuthNotice('Password reset successfully. Please sign in with your new password.');
      return true;
    }).catch(function (error) {
      setAuthError(error && error.message ? error.message : 'Reset password failed.');
      return null;
    }).then(function (result) {
      setIsAuthChecking(false);
      return result;
    }, function (error) {
      setIsAuthChecking(false);
      throw error;
    });
  };
  var handleLogout = function handleLogout() {
    var existingToken = authSessionToken;
    setAuthSessionToken('');
    setAuthSessionExpiresAt('');
    setAuthUser(null);
    setAuthPassword('');
    setIsAIPanelOpen(false);
    setAuthError('');
    if (DEFAULT_BOUND_WEB_APP_URL.trim() && existingToken) {
      callAuthWebApp('logout', {
        token: existingToken
      }).catch(function () {
        return null;
      });
    }
    setStatusInfo({
      type: 'info',
      message: 'ออกจากระบบแล้ว'
    });
  };
  var syncGoogleSheetSourceAsUpload = function syncGoogleSheetSourceAsUpload(options) {
    var mode = String(options && options.mode || '').trim();
    var type = String(options && options.type || '').trim();
    var statusLabel = String(options && options.statusLabel || 'ข้อมูล').trim();
    var defaultFileName = String(options && options.defaultFileName || 'source.xlsx').trim() || 'source.xlsx';
    var sourceLabel = String(options && options.sourceLabel || 'Google Sheet').trim() || 'Google Sheet';
    var notReadyMessage = String(options && options.notReadyMessage || 'กรุณาเข้าสู่ระบบก่อนรีเฟรชข้อมูล').trim();
    var restrictedMessage = String(options && options.restrictedMessage || 'บัญชีนี้ไม่มีสิทธิ์โหลดข้อมูล').trim();
    var missingSourceMessage = String(options && options.missingSourceMessage || 'ยังไม่ได้ตั้งค่าลิงก์ข้อมูล').trim();
    var syncedAtSetter = options && typeof options.syncedAtSetter === 'function' ? options.syncedAtSetter : null;
    var resolvedSourceUrl = '';
    var directFetchError = null;
    var folderId = '';
    if (!authUser || !authSessionToken) {
      showStatus(notReadyMessage, 'error');
      return Promise.resolve(null);
    }
    if (isSalesRestrictedUser) {
      showStatus(restrictedMessage, 'error');
      return Promise.resolve(null);
    }
    setIsLoading(true);
    startLoadingStatus("กำลังเตรียมลิงก์".concat(statusLabel, "..."), 6, true);
    return resolveConfiguredSourceUrl(mode, '').then(function (sourceUrl) {
      resolvedSourceUrl = String(sourceUrl || '').trim();
      if (!resolvedSourceUrl) {
        throw new Error(missingSourceMessage);
      }
      folderId = type === 'sales' ? extractDriveFolderIdFromUrl(resolvedSourceUrl) : '';
      if (folderId) {
        updateLoadingStatus("กำลังอ่านรายการไฟล์".concat(statusLabel, " จากโฟลเดอร์..."), 12, false);
        return callAIWebApp(mode, '', {}, {
          folderManifest: true,
          sourceUrl: resolvedSourceUrl,
          folderId: folderId
        }).then(function (manifestResult) {
          var manifestSource = manifestResult && manifestResult.source && _typeof(manifestResult.source) === 'object' ? manifestResult.source : {};
          var entries = Array.isArray(manifestResult && manifestResult.entries) ? manifestResult.entries : [];
          var folderDisplayName = String(manifestSource.spreadsheetName || manifestSource.fileName || 'Sales Folder').trim() || 'Sales Folder';
          var candidates = [];
          var processEntryAt = function processEntryAt(entryIndex) {
            var entry, sourceFileName, workbookSheetName, preferredYearHint;
            if (entryIndex >= entries.length) return Promise.resolve();
            entry = entries[entryIndex] || {};
            sourceFileName = String(entry.fileName || defaultFileName).trim() || defaultFileName;
            updateLoadingStatus("กำลังโหลด".concat(statusLabel, " จากโฟลเดอร์ (").concat(entryIndex + 1, "/").concat(entries.length, ")"), 16 + Math.round(entryIndex / Math.max(entries.length, 1) * 24), false);
            return loadChunkedSheetRows(mode, sourceFileName, {
              sourceUrl: resolvedSourceUrl,
              folderId: folderId,
              folderFileId: String(entry.fileId || '').trim(),
              folderPath: String(entry.folderPath || '').trim(),
              folderFileName: sourceFileName,
              folderMimeType: String(entry.mimeType || '').trim(),
              workbookRows: false,
              forceFile: true
            }).then(function (result) {
              var builtFile = buildFileFromSyncResult(result, sourceFileName);
              if (!builtFile) return null;
              workbookSheetName = Array.isArray(result && result.workbookSheets) && result.workbookSheets.length > 0 ? String(result.workbookSheets[0].name || '').trim() : '';
              preferredYearHint = extractPreferredSalesYearHint(entry.folderPath || '', sourceFileName, workbookSheetName);
              updateLoadingStatus("กำลังอ่านไฟล์ ".concat(sourceFileName, "..."), 22 + Math.round((entryIndex + 1) / Math.max(entries.length, 1) * 38), false);
              return processFile(builtFile, 'sales', {
                preferredYearHint: preferredYearHint
              }).then(function (parsedData) {
                var inferredYearHint, coverageScore, totalSales;
                if (!hasParsedSalesContent(parsedData)) return null;
                inferredYearHint = preferredYearHint || inferParsedSalesYearHint(parsedData);
                coverageScore = getParsedSalesCoverageScore(parsedData);
                totalSales = getParsedSalesPrimaryTotal(parsedData);
                candidates.push({
                  yearHint: inferredYearHint || "__UNSPECIFIED__:".concat(entryIndex),
                  parsedData: parsedData,
                  headerCompleteness: 1,
                  coverageScore: coverageScore,
                  totalSales: totalSales,
                  entryCount: (parsedData.monthly || []).length + (parsedData.yearly || []).length,
                  fileName: sourceFileName,
                  folderPath: String(entry.folderPath || '').trim()
                });
                return null;
              }).catch(function (parseError) {
                console.warn('skip sales folder file after parse failure', sourceFileName, parseError);
                return null;
              });
            }).catch(function (entryError) {
              console.warn('skip sales folder file after source load failure', sourceFileName, entryError);
              return null;
            }).then(function () {
              return processEntryAt(entryIndex + 1);
            });
          };
          if (!entries.length) {
            throw new Error('ไม่พบไฟล์ยอดขายในโฟลเดอร์หรือโฟลเดอร์ย่อย');
          }
          return processEntryAt(0).then(function () {
            var inMemoryRowsCount, latestStoredDataPromise;
            if (!candidates.length) {
              throw new Error('พบไฟล์ในโฟลเดอร์แล้ว แต่ parser อ่านข้อมูลยอดขายจากไฟล์ไม่ได้');
            }
            var combinedParsedData = combineParsedSalesFolderResults(candidates);
            if (!hasParsedSalesContent(combinedParsedData)) {
              throw new Error('รวมข้อมูลยอดขายจากโฟลเดอร์ไม่สำเร็จ');
            }
            inMemoryRowsCount = (allData.monthly || []).length + (allData.yearly || []).length + (allData.targets || []).length;
            latestStoredDataPromise = inMemoryRowsCount > 0 ? Promise.resolve(allData) : idb.load(activeDataKey).then(function (storedData) {
              return storedData || allData;
            });
            return latestStoredDataPromise.then(function (latestStoredData) {
              var mergedData = mergeParsedDataByType(latestStoredData, 'sales', combinedParsedData);
              setAllData(mergedData);
              persistUploadedFileName('sales', "".concat(sourceLabel, " \u00B7 ").concat(folderDisplayName));
              setFilters(buildLockedFiltersState(lockedFilters));
              setRepeatGapFilters(createEmptyRepeatGapFilters());
              updateLoadingStatus("กำลังบันทึก".concat(statusLabel, " จากโฟลเดอร์..."), 92, false);
              return saveToStorage(mergedData).then(function (saved) {
                if (!saved) {
                  throw new Error('บันทึกข้อมูลยอดขายจากโฟลเดอร์ไม่สำเร็จ');
                }
                if (syncedAtSetter) syncedAtSetter(manifestSource.syncedAt || new Date().toISOString());
                finishLoadingStatus("โหลดและรวม".concat(statusLabel, " สำเร็จ (").concat(candidates.length, "/").concat(entries.length, " \u0E44\u0E1F\u0E25\u0E4C)"), 'success');
                return true;
              });
            });
          });
        });
      }
      if (!isLikelyDirectSourceFileUrl(resolvedSourceUrl)) {
        return null;
      }
      updateLoadingStatus("กำลังดึงไฟล์".concat(statusLabel, " จากลิงก์ต้นทาง..."), 18, false);
      return fetchSourceLinkFile(resolvedSourceUrl, defaultFileName, statusLabel).then(function (directFile) {
        return {
          file: directFile,
          sourceDisplayName: directFile && directFile.name ? directFile.name : defaultFileName,
          syncedAt: new Date().toISOString(),
          transport: 'direct-file'
        };
      }).catch(function (error) {
        directFetchError = error;
        return null;
      });
    }).then(function (directPayload) {
      if (directPayload) {
        return directPayload;
      }
      if (folderId) {
        return null;
      }
      if (resolvedSourceUrl && directFetchError) {
        updateLoadingStatus("ดึงไฟล์".concat(statusLabel, " ตรงไม่สำเร็จ กำลังสลับไปโหลดผ่าน Google Apps Script..."), 28, false);
      } else {
        updateLoadingStatus("กำลังโหลด".concat(statusLabel, " ผ่าน Google Apps Script..."), 20, true);
      }
      return loadChunkedSheetRows(mode, statusLabel).then(function (result) {
        var sourceInfo, builtFile, sourceDisplayName;
        if (!result || !result.csv && !Array.isArray(result.rows) && !result.fileBase64 && !result.fileChunkBase64 && !(Array.isArray(result.workbookSheets) && result.workbookSheets.length > 0)) {
          throw new Error(result && result.error ? result.error : "ไม่พบ".concat(statusLabel, " จาก Google Sheet"));
        }
        sourceInfo = result && result.source && _typeof(result.source) === 'object' ? result.source : {};
        builtFile = buildFileFromSyncResult(result, defaultFileName);
        if (!builtFile) {
          throw new Error("ไม่สามารถเตรียมไฟล์".concat(statusLabel, " จาก Google Apps Script ได้"));
        }
        sourceDisplayName = String(sourceInfo.fileName || sourceInfo.sheetName || sourceInfo.spreadsheetName || builtFile.name || defaultFileName).trim() || defaultFileName;
        updateLoadingStatus("โหลด".concat(statusLabel, " ผ่าน Google Apps Script สำเร็จ กำลังอ่านข้อมูลเหมือนอัปโหลดไฟล์..."), 56, false);
        return {
          file: builtFile,
          sourceDisplayName: sourceDisplayName,
          syncedAt: sourceInfo.syncedAt || new Date().toISOString(),
          transport: sourceInfo.transport || 'apps-script'
        };
      });
    }).then(function (payload) {
      if (folderId && payload === true) {
        return payload;
      }
      var sourceDisplayName = String(payload && payload.sourceDisplayName || payload && payload.file && payload.file.name || defaultFileName).trim() || defaultFileName;
      updateLoadingStatus("เตรียมไฟล์".concat(statusLabel, " สำเร็จ กำลังอ่านข้อมูลเหมือนอัปโหลดไฟล์..."), 62, false);
      return processAndStoreFile(payload.file, type, {
        bindHandle: false,
        silentStatus: true
      }).then(function (ok) {
        var displayName;
        if (!ok) {
          throw new Error("โหลดไฟล์".concat(statusLabel, " สำเร็จแล้ว แต่ parser อ่านข้อมูลไม่สำเร็จ (").concat(sourceDisplayName, ")"));
        }
        displayName = "".concat(sourceLabel, " \u00B7 ").concat(sourceDisplayName);
        persistUploadedFileName(type, displayName);
        if (syncedAtSetter) syncedAtSetter(payload && payload.syncedAt ? payload.syncedAt : new Date().toISOString());
        finishLoadingStatus("โหลดและแปลง".concat(statusLabel, " สำเร็จ (").concat(sourceDisplayName, ")"), 'success');
        return payload.file;
      });
    }).catch(function (error) {
      finishLoadingStatus(error && error.message ? error.message : "ดึง".concat(statusLabel, " จากลิงก์ไม่สำเร็จ"), 'error');
      return null;
    }).then(function (result) {
      setIsLoading(false);
      return result;
    }, function (error) {
      setIsLoading(false);
      throw error;
    });
  };
  var syncSalesFromGoogleSheet = function syncSalesFromGoogleSheet() {
    return syncGoogleSheetSourceAsUpload({
      mode: 'sync_sales_source',
      type: 'sales',
      statusLabel: 'ข้อมูลยอดขาย',
      defaultFileName: 'google-sheet-sales.xlsx',
      sourceLabel: GOOGLE_SHEET_SOURCE_LABEL,
      notReadyMessage: 'กรุณาเข้าสู่ระบบก่อนรีเฟรชข้อมูลยอดขาย',
      restrictedMessage: 'บัญชีผู้ดูแลส่วนกลางไม่มีสิทธิ์โหลดหรือดูยอดขาย',
      missingSourceMessage: 'ยังไม่ได้ตั้งค่าลิงก์ยอดขายสำหรับผู้ใช้นี้',
      syncedAtSetter: setLastGoogleSheetSyncAt
    });
  };
  var syncTargetFromGoogleSheet = function syncTargetFromGoogleSheet() {
    return syncGoogleSheetSourceAsUpload({
      mode: 'sync_target_source',
      type: 'target',
      statusLabel: 'ข้อมูล Target',
      defaultFileName: 'google-sheet-target.xlsx',
      sourceLabel: GOOGLE_TARGET_SOURCE_LABEL,
      notReadyMessage: 'กรุณาเข้าสู่ระบบก่อนรีเฟรชข้อมูล Target',
      restrictedMessage: 'บัญชีผู้ดูแลส่วนกลางไม่มีสิทธิ์โหลดหรือดู Target',
      missingSourceMessage: 'ยังไม่ได้ตั้งค่าลิงก์ Target สำหรับผู้ใช้นี้',
      syncedAtSetter: setLastGoogleTargetSyncAt
    });
  };
  var applyAIAction = function applyAIAction(actionPayload) {
    if (!actionPayload || _typeof(actionPayload) !== 'object') return;
    var actionType = String(actionPayload.action || '').trim();
    if (actionType === 'clear_filters') {
      setFilters(buildLockedFiltersState(lockedFilters));
      return;
    }
    if (actionType === 'set_filters') {
      var nextFilters = {};
      var incomingFilters = actionPayload.filters && _typeof(actionPayload.filters) === 'object' ? actionPayload.filters : {};
      ['month', 'region', 'province', 'district', 'cv', 'group', 'brand', 'model', 'size', 'sku'].forEach(function (key) {
        if (!(key in incomingFilters)) return;
        var resolvedValues = resolveAISelectionAgainstOptions(key, incomingFilters[key]);
        if (resolvedValues.length > 0) nextFilters[key] = resolvedValues;
      });
      setFilters(mergeFiltersWithLocks(nextFilters, lockedFilters));
      if (actionPayload.viewMode && ['monthly', 'yearly'].includes(actionPayload.viewMode)) setViewMode(actionPayload.viewMode);
      if (actionPayload.metricMode && ['value', 'qty', 'ton'].includes(actionPayload.metricMode)) setMetricMode(actionPayload.metricMode);
      if (actionPayload.unitMode && ['baht', 'thousand'].includes(actionPayload.unitMode)) setUnitMode(actionPayload.unitMode);
      if (actionPayload.sectionKey && Object.prototype.hasOwnProperty.call(DEFAULT_SECTION_STATE, actionPayload.sectionKey)) {
        setSectionOpen(function (prev) {
          return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, actionPayload.sectionKey, true));
        });
      }
    }
  };
  var submitAIRequest = function submitAIRequest(mode, presetQuestion) {
    var requestMode = String(mode || 'ask').trim().toLowerCase() || 'ask';
    var fallbackQuestion = '';
    var questionText = String(presetQuestion || aiQuestion || fallbackQuestion).trim();
    var requestContext = dashboardContextSummary;
    var conversationHistory = [].concat(_toConsumableArray((aiMessages || []).slice(-6)), [{
      role: 'user',
      text: questionText
    }]).map(function (message) {
      return {
        role: String(message.role || ''),
        text: String(message.text || '')
      };
    }).filter(function (message) {
      return message.text;
    });
    var lowerQuestionText = questionText.toLowerCase();
    var currentQuestionMeta = {
      asksForPercent: /(เปอร์|%|ร้อยละ|สัดส่วน|share|contribution|achievement)/i.test(questionText),
      asksForRanking: /(เรียง|อันดับ|มากสุด|น้อยสุด|สูงสุด|ต่ำสุด|มากไปน้อย|น้อยไปมาก)/i.test(questionText),
      asksForComparison: /(เทียบ|เปรียบเทียบ|vs|compare|growth|เติบโต)/i.test(questionText),
      asksForProvince: /(จังหวัด|province)/i.test(questionText),
      asksForDistrict: /(เขต|district|ne\\.?3|van\\s?sales|รายเขต)/i.test(questionText),
      asksForStore: /(ร้าน|ลูกค้า|cv|ร้านค้า|customer)/i.test(questionText),
      asksForBrand: /(แบรนด์|brand)/i.test(questionText),
      prefersCurrentFilters: /(ตามตัวกรองปัจจุบัน|หน้าปัจจุบัน|current filter|current page)/i.test(lowerQuestionText)
    };
    requestContext = _objectSpread(_objectSpread({}, dashboardContextSummary), {}, {
      conversationHistory: conversationHistory,
      currentQuestionMeta: currentQuestionMeta
    });
    if (!authUser || !authSessionToken) {
      appendAIMessage('system', 'กรุณาเข้าสู่ระบบก่อนใช้งาน AI');
      showStatus('กรุณาเข้าสู่ระบบก่อนใช้งาน AI', 'error');
      return Promise.resolve(null);
    }
    if (!questionText) {
      showStatus('กรุณาพิมพ์คำถามหรือคำสั่งก่อนใช้งาน AI', 'error');
      return Promise.resolve(null);
    }
    if (!DEFAULT_BOUND_WEB_APP_URL.trim()) {
      appendAIMessage('system', 'ระบบเชื่อมต่อ Google Apps Script ยังไม่พร้อม');
      showStatus('ระบบเชื่อมต่อ Google Apps Script ยังไม่พร้อม', 'error');
      return Promise.resolve(null);
    }
    if (typeof fetch !== 'function') {
      appendAIMessage('system', 'อุปกรณ์นี้ไม่รองรับการเรียก AI ผ่าน fetch');
      showStatus('อุปกรณ์นี้ไม่รองรับการเรียก AI ผ่าน fetch', 'error');
      return Promise.resolve(null);
    }
    if (!presetQuestion) {
      appendAIMessage('user', questionText);
      setAIQuestion('');
    }
    if (requestMode === 'action') {
      var directFilterResult = tryApplyDirectFilterQuestion(questionText);
      if (directFilterResult) {
        appendAIMessage('assistant', directFilterResult.answer);
        showStatus(directFilterResult.statusMessage, 'success');
        return Promise.resolve({
          ok: true,
          direct: true,
          actionPayload: directFilterResult.actionPayload
        });
      }
    }
    setIsAskingAI(true);
    var queryPlanPromise = requestMode === 'ask' ? callAIWebApp('query_plan', questionText, requestContext).catch(function () {
      return null;
    }) : Promise.resolve(null);
    return queryPlanPromise.then(function (queryPlanResult) {
      if (requestMode === 'ask' && queryPlanResult && queryPlanResult.queryPlan) {
        var queryResultContext = executeAIQueryPlan(queryPlanResult.queryPlan);
        if (queryResultContext) {
          requestContext = _objectSpread(_objectSpread({}, requestContext), {}, {
            queryResultContext: queryResultContext
          });
        }
      }
      return callAIWebApp(requestMode, questionText, requestContext);
    }).then(function (result) {
      if (!result || !result.ok) {
        throw new Error(result && result.error ? result.error : 'เรียก AI ไม่สำเร็จ');
      }
      appendAIMessage('assistant', result.answer || 'AI ไม่ได้ส่งข้อความกลับมา');
      if (result.actionPayload) {
        applyAIAction(result.actionPayload);
        showStatus(requestMode === 'action' ? 'AI ช่วยปรับตัวกรองให้แล้ว' : 'AI ตอบกลับแล้ว', 'success');
      } else {
        showStatus('AI ตอบกลับแล้ว', 'success');
      }
      return result;
    }, function (error) {
      appendAIMessage('system', error && error.message ? error.message : String(error || 'เรียก AI ไม่สำเร็จ'));
      showStatus(error && error.message ? error.message : 'เรียก AI ไม่สำเร็จ', 'error');
      return null;
    }).then(function (result) {
      setIsAskingAI(false);
      return result;
    }, function (error) {
      setIsAskingAI(false);
      throw error;
    });
  };
  var handleAIQuickPrompt = function handleAIQuickPrompt(prompt) {
    var nextPrompt = String(prompt || '').trim();
    setAIQuestion(nextPrompt);
    submitAIRequest('ask', nextPrompt);
  };
  if (window.__dashboardBoot) window.__dashboardBoot.phase = 'app:render';
  var totalMetricValue = scopedData.reduce(function (acc, curr) {
    return acc + getValue(curr);
  }, 0);
  var totalSKUs = new Set(scopedData.map(function (d) {
    return d.sku;
  })).size;
  var totalCVCount = new Set(scopedData.map(function (d) {
    return normalizeDimensionValue(d.cv);
  }).filter(function (cvName) {
    return cvName && cvName !== '-';
  })).size;
  var salesDataRowsCount = (allData.monthly || []).length + (effectiveYearlyData || []).length;
  var targetDataRowsCount = (allData.targets || []).length;
  var uploadedSalesFileLabel = uploadedFileNames.sales || GOOGLE_SHEET_SOURCE_LABEL;
  var uploadedTargetFileLabel = uploadedFileNames.target || GOOGLE_TARGET_SOURCE_LABEL;
  var googleSheetSyncLabel = formatLastSyncLabel(lastGoogleSheetSyncAt);
  var googleTargetSyncLabel = formatLastSyncLabel(lastGoogleTargetSyncAt);
  var filtersDef = [].concat(_toConsumableArray(viewMode === 'monthly' ? [{
    key: 'month',
    label: 'เดือน'
  }] : []), [{
    key: 'region',
    label: 'ภาค'
  }, {
    key: 'province',
    label: 'จังหวัด'
  }, {
    key: 'district',
    label: 'เขต'
  }, {
    key: 'cv',
    label: 'CV (ลูกค้า)'
  }, {
    key: 'group',
    label: 'กลุ่มสินค้า'
  }, {
    key: 'brand',
    label: 'แบรนด์'
  }, {
    key: 'model',
    label: 'รุ่น'
  }, {
    key: 'size',
    label: 'ขนาด'
  }, {
    key: 'sku',
    label: 'SKU',
    isWide: viewMode !== 'monthly'
  }]);
  var handleViewModeChange = function handleViewModeChange(nextMode) {
    setViewMode(nextMode);
    if (nextMode === 'yearly' && (allData.yearly || []).length === 0) {
      showStatus('ไม่พบข้อมูลรายปีในไฟล์ Sales ที่อัปโหลด', 'info');
    }
  };
  var toggleSection = function toggleSection(sectionKey) {
    setSectionOpen(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, sectionKey, !prev[sectionKey]));
    });
  };
  var allSectionsExpanded = Object.values(sectionOpen).every(Boolean);
  var toggleAllSections = function toggleAllSections() {
    var targetState = !allSectionsExpanded;
    var nextState = {};
    Object.keys(DEFAULT_SECTION_STATE).forEach(function (key) {
      nextState[key] = targetState;
    });
    setSectionOpen(nextState);
  };
  if (isLoading) return /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col h-screen items-center justify-center",
    style: {
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Loader",
    size: 48,
    className: "text-blue-600 mb-4"
  }), /*#__PURE__*/React.createElement("h2", {
    className: "text-xl font-bold",
    style: {
      color: 'var(--text)'
    }
  }, "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25..."));
  if (isAuthChecking) return /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col h-screen items-center justify-center",
    style: {
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Loader",
    size: 48,
    className: "text-blue-600 mb-4"
  }), /*#__PURE__*/React.createElement("h2", {
    className: "text-xl font-bold",
    style: {
      color: 'var(--text)'
    }
  }, "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A session..."));
  if (!authUser) return /*#__PURE__*/React.createElement(LoginScreen, {
    webAppUrl: aiWebAppUrl,
    onWebAppUrlChange: setAIWebAppUrl,
    username: authUsername,
    onUsernameChange: setAuthUsername,
    password: authPassword,
    onPasswordChange: setAuthPassword,
    onSubmit: handleLoginSubmit,
    onChangePasswordSubmit: handleLoginChangePasswordSubmit,
    onForgotPasswordSubmit: handleLoginForgotPasswordSubmit,
    isLoading: isAuthChecking,
    errorMessage: authError,
    noticeMessage: authNotice
  });
  if (isSalesRestrictedUser) return /*#__PURE__*/React.createElement("div", {
    className: "dashboard-shell flex flex-col h-screen text-slate-900 font-sans overflow-hidden",
    style: {
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement("header", {
    className: "dashboard-header border-b p-3 flex items-center justify-between shadow-sm z-20 shrink-0",
    style: {
      background: 'var(--surface)',
      borderColor: 'var(--border)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-lg font-bold flex items-center gap-2",
    style: {
      color: 'var(--text)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "TrendingUp",
    size: 22
  }), "Sales Dashboard"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-3 py-2 rounded-xl text-sm font-bold border",
    style: {
      color: 'var(--text)',
      borderColor: 'var(--border)',
      background: 'var(--bg-soft)'
    }
  }, authUser && (authUser.displayName || authUser.username) ? authUser.displayName || authUser.username : 'Admin'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setIsDarkMode(!isDarkMode);
    },
    className: "px-3 py-2 rounded-xl border font-bold",
    style: {
      color: 'var(--text)',
      borderColor: 'var(--border)',
      background: 'var(--surface-2)'
    }
  }, isDarkMode ? "\u2600" : "\u263E"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleLogout,
    className: "px-4 py-2 rounded-xl border font-bold",
    style: {
      color: '#fca5a5',
      borderColor: 'rgba(248,113,113,.45)',
      background: 'rgba(127,29,29,.16)'
    }
  }, "\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A"))), /*#__PURE__*/React.createElement("main", {
    className: "dashboard-main flex-1 overflow-y-auto p-6",
    style: {
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement("section", {
    className: "dashboard-card",
    style: {
      maxWidth: 820,
      margin: '48px auto',
      padding: 28,
      background: 'var(--surface)',
      borderColor: 'var(--border)',
      color: 'var(--text)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
    style: {
      background: 'rgba(59,130,246,.16)',
      color: 'var(--accent)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Shield",
    size: 24
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-2xl font-black mb-3"
  }, "\u0E42\u0E2B\u0E21\u0E14\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E2A\u0E48\u0E27\u0E19\u0E01\u0E25\u0E32\u0E07"), /*#__PURE__*/React.createElement("p", {
    className: "text-base leading-8",
    style: {
      color: 'var(--muted)'
    }
  }, "\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E19\u0E35\u0E49\u0E43\u0E0A\u0E49\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32 ADMIN_AREA / AREA_SHEETS \u0E41\u0E25\u0E30\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E42\u0E04\u0E23\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 \u0E08\u0E36\u0E07\u0E16\u0E39\u0E01\u0E25\u0E47\u0E2D\u0E01\u0E44\u0E21\u0E48\u0E43\u0E2B\u0E49\u0E14\u0E39 \u0E42\u0E2B\u0E25\u0E14 \u0E2B\u0E23\u0E37\u0E2D\u0E0B\u0E34\u0E07\u0E04\u0E4C\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22"), /*#__PURE__*/React.createElement("p", {
    className: "text-base leading-8 mt-3",
    style: {
      color: 'var(--muted)'
    }
  }, "\u0E2B\u0E32\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E14\u0E39\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22 \u0E43\u0E2B\u0E49\u0E40\u0E02\u0E49\u0E32\u0E14\u0E49\u0E27\u0E22\u0E1A\u0E31\u0E0D\u0E0A\u0E35 area_admin \u0E2B\u0E23\u0E37\u0E2D user \u0E02\u0E2D\u0E07\u0E20\u0E32\u0E04/\u0E40\u0E02\u0E15\u0E17\u0E35\u0E48\u0E16\u0E39\u0E01\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C\u0E44\u0E27\u0E49\u0E43\u0E19\u0E0A\u0E35\u0E15 USERS"))))));
  return /*#__PURE__*/React.createElement("div", {
    className: "dashboard-shell flex flex-col h-screen text-slate-900 font-sans overflow-hidden",
    style: {
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement("header", {
    className: "dashboard-header border-b p-3 flex items-center justify-between shadow-sm z-20 shrink-0",
    style: {
      background: 'var(--surface)',
      borderColor: 'var(--border)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-base font-bold flex items-center gap-2 shrink-0",
    style: {
      color: 'var(--text)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "TrendingUp",
    className: "text-blue-600"
  }), " Sales Dashboard"), /*#__PURE__*/React.createElement("div", {
    className: "app-header-controls"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hidden md:flex px-2 py-1 text-xs rounded items-center",
    style: {
      background: 'rgba(255,255,255,0.12)',
      border: '1px solid rgba(255,255,255,0.2)',
      color: '#fff',
      fontWeight: 700
    }
  }, (authUser.displayName || authUser.username || '').trim() || 'ผู้ใช้'), /*#__PURE__*/React.createElement("div", {
    className: "toggle-group"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return handleViewModeChange('monthly');
    },
    className: "toggle-btn ".concat(viewMode === 'monthly' ? 'active' : '')
  }, "\u0E23\u0E32\u0E22\u0E40\u0E14\u0E37\u0E2D\u0E19"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return handleViewModeChange('yearly');
    },
    className: "toggle-btn ".concat(viewMode === 'yearly' ? 'active' : '')
  }, "\u0E23\u0E32\u0E22\u0E1B\u0E35")), /*#__PURE__*/React.createElement("div", {
    className: "toggle-group"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setMetricMode('value');
    },
    className: "toggle-btn ".concat(metricMode === 'value' ? 'active' : '')
  }, "\u0E1A\u0E32\u0E17"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setMetricMode('qty');
    },
    className: "toggle-btn ".concat(metricMode === 'qty' ? 'active' : '')
  }, "\u0E0A\u0E34\u0E49\u0E19"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setMetricMode('ton');
    },
    className: "toggle-btn ".concat(metricMode === 'ton' ? 'active' : '')
  }, "\u0E15\u0E31\u0E19")), metricMode === 'value' && /*#__PURE__*/React.createElement("div", {
    className: "toggle-group"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setUnitMode('baht');
    },
    className: "toggle-btn ".concat(unitMode === 'baht' ? 'active' : '')
  }, "\u0E1A\u0E32\u0E17"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setUnitMode('thousand');
    },
    className: "toggle-btn ".concat(unitMode === 'thousand' ? 'active' : '')
  }, "\u0E1E\u0E31\u0E19\u0E1A\u0E32\u0E17")), isUsingSavedData && /*#__PURE__*/React.createElement("div", {
    className: "hidden md:flex px-2 py-1 text-xs rounded items-center",
    style: {
      background: 'rgba(6, 95, 70, 0.96)',
      color: '#ecfdf5',
      border: '1px solid rgba(167, 243, 208, 0.45)',
      fontWeight: 700,
      boxShadow: '0 6px 16px rgba(6, 95, 70, 0.18)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Check",
    size: 12,
    className: "mr-1"
  }), "Saved"), /*#__PURE__*/React.createElement("button", {
    className: "ai-launch-btn",
    onClick: function onClick() {
      return setIsAIPanelOpen(true);
    },
    title: "เปิดผู้ช่วย AI"
  }, "AI"), /*#__PURE__*/React.createElement("button", {
    className: "theme-toggle",
    onClick: function onClick() {
      return setIsDarkMode(!isDarkMode);
    },
    title: isDarkMode ? 'สลับเป็น Light Mode' : 'สลับเป็น Dark Mode'
  }, isDarkMode ? '☀️' : '🌙'), /*#__PURE__*/React.createElement("button", {
    className: "logout-btn",
    onClick: handleLogout,
    title: "\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A"
  }, "\u0E2D\u0E2D\u0E01\u0E23\u0E30\u0E1A\u0E1A"), /*#__PURE__*/React.createElement("button", {
    className: "menu-btn",
    onClick: function onClick() {
      return setIsDrawerOpen(true);
    },
    title: "\u0E40\u0E21\u0E19\u0E39"
  }, "\u2630"))), statusInfo.message && /*#__PURE__*/React.createElement("div", {
    className: "status-modal-overlay",
    role: "dialog",
    "aria-modal": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "status-modal ".concat(statusInfo.type === 'error' ? 's-err' : statusInfo.type === 'success' ? 's-ok' : 's-info')
  }, /*#__PURE__*/React.createElement("div", {
    className: "status-modal-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "status-modal-title"
  }, statusInfo.loading ? "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1B\u0E23\u0E30\u0E21\u0E27\u0E25\u0E1C\u0E25" : statusInfo.type === 'error' ? "\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08" : statusInfo.type === 'success' ? "\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08" : "\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E23\u0E30\u0E1A\u0E1A"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "status-modal-close",
    onClick: closeStatusPopup,
    title: "\u0E1B\u0E34\u0E14"
  }, "\u00D7")), /*#__PURE__*/React.createElement("div", {
    className: "status-modal-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "status-modal-message"
  }, statusInfo.message), /*#__PURE__*/React.createElement("div", {
    className: "status-modal-meta"
  }, /*#__PURE__*/React.createElement("span", null, "\u0E04\u0E27\u0E32\u0E21\u0E04\u0E37\u0E1A\u0E2B\u0E19\u0E49\u0E32 ".concat(Math.round(statusInfo.progress || 0), "%")), /*#__PURE__*/React.createElement("span", null, "\u0E40\u0E27\u0E25\u0E32 ".concat(formatElapsedTime((statusTick || Date.now()) - (statusInfo.startedAt || Date.now()))))), /*#__PURE__*/React.createElement("div", {
    className: "status-bar-progress".concat(statusInfo.indeterminate ? ' indeterminate' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "status-bar-progress-fill",
    style: {
      width: "".concat(Math.max(statusInfo.indeterminate ? 34 : 4, Math.round(statusInfo.progress || 0)), "%")
    }
  })), !statusInfo.loading && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "status-modal-action",
    onClick: closeStatusPopup
  }, "\u0E1B\u0E34\u0E14")))), /*#__PURE__*/React.createElement(AIPanel, {
    isOpen: isAIPanelOpen,
    onClose: function onClose() {
      return setIsAIPanelOpen(false);
    },
    webAppUrl: aiWebAppUrl,
    onWebAppUrlChange: setAIWebAppUrl,
    messages: aiMessages,
    question: aiQuestion,
    onQuestionChange: setAIQuestion,
    onAsk: function onAsk() {
      return submitAIRequest('ask');
    },
    onAction: function onAction() {
      return submitAIRequest('action');
    },
    onQuickPrompt: handleAIQuickPrompt,
    isLoading: isAskingAI,
    canEditWebAppUrl: String((authUser && authUser.role) || "").trim().toLowerCase() === "admin"
  }), /*#__PURE__*/React.createElement(MenuDrawer, {
    isOpen: isDrawerOpen,
    onClose: function onClose() {
      return setIsDrawerOpen(false);
    }
  }, !embeddedMode && /*#__PURE__*/React.createElement("div", {
    className: "drawer-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "drawer-section-title"
  }, "\u0E41\u0E2B\u0E25\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs mb-2",
    style: {
      color: 'var(--text-muted)',
      lineHeight: 1.5
    }
  }, "\u0E14\u0E36\u0E07 Sales \u0E08\u0E32\u0E01 Google Sheet \u0E41\u0E25\u0E30\u0E43\u0E0A\u0E49 cache \u0E15\u0E32\u0E21 user", /*#__PURE__*/React.createElement("br", null), "\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14: ", googleSheetSyncLabel), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn primary",
    onClick: syncSalesFromGoogleSheet
      }, /*#__PURE__*/React.createElement(Icon, {
    name: "RefreshCw",
    size: 14
  }), " Refresh Sales Data Link"), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn",
    onClick: function onClick() {
      return openFilePickerForType('sales');
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Upload",
    size: 14
  }), " \u0E2D\u0E31\u0E1B\u0E42\u0E2B\u0E25\u0E14 Sales")), !embeddedMode && /*#__PURE__*/React.createElement("div", {
    className: "drawer-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "drawer-section-title"
  }, "\u0E41\u0E2B\u0E25\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs mb-2",
    style: {
      color: 'var(--text-muted)',
      lineHeight: 1.5
    }
  }, "\u0E14\u0E36\u0E07 Target \u0E08\u0E32\u0E01 Google Sheet \u0E41\u0E25\u0E30\u0E43\u0E0A\u0E49 cache \u0E15\u0E32\u0E21 user", /*#__PURE__*/React.createElement("br", null), "\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14: ", googleTargetSyncLabel), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn primary",
    onClick: syncTargetFromGoogleSheet
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "RefreshCw",
    size: 14
  }), " Refresh Target Data Link"), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn",
    onClick: function onClick() {
      return openFilePickerForType('target');
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Upload",
    size: 14
  }), " \u0E2D\u0E31\u0E1B\u0E42\u0E2B\u0E25\u0E14 Target")), /*#__PURE__*/React.createElement("div", {
    className: "drawer-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "drawer-section-title"
  }, "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25"), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn",
    onClick: exportSalesDatabase,
    disabled: salesDataRowsCount === 0
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "FileText",
    size: 14
  }), " Export Sales DB ", salesDataRowsCount > 0 && "(".concat(salesDataRowsCount.toLocaleString(), " \u0E41\u0E16\u0E27)")), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn",
    onClick: exportTargetTemplate,
    disabled: targetDataRowsCount === 0
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "FileText",
    size: 14
  }), " Export Target Template ", targetDataRowsCount > 0 && "(".concat(targetDataRowsCount.toLocaleString(), " \u0E41\u0E16\u0E27)")), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn danger",
    onClick: clearSalesOnly
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "RefreshCw",
    size: 14
  }), " Reset Sales"), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn danger",
    onClick: clearTargetOnly
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "RefreshCw",
    size: 14
  }), " Reset Target"), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn danger",
    onClick: clearStorage
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "RefreshCw",
    size: 14
  }), " Reset \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14")), /*#__PURE__*/React.createElement("div", {
    className: "drawer-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "drawer-section-title"
  }, "\u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25"), /*#__PURE__*/React.createElement("button", {
    className: "drawer-btn",
    onClick: function onClick() {
      toggleAllSections();
      setIsDrawerOpen(false);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: allSectionsExpanded ? "ChevronUp" : "ChevronDown",
    size: 14
  }), " ", allSectionsExpanded ? 'ย่อรายงานทั้งหมด' : 'ขยายรายงานทั้งหมด'))), /*#__PURE__*/React.createElement("input", {
    ref: salesInputRef,
    type: "file",
    accept: ".xlsx,.xls,.csv",
    style: {
      display: 'none'
    },
    onChange: function onChange(event) {
      return handleFileUpload(event, 'sales');
    }
  }), /*#__PURE__*/React.createElement("input", {
    ref: targetInputRef,
    type: "file",
    accept: ".xlsx,.xls,.csv",
    style: {
      display: 'none'
    },
    onChange: function onChange(event) {
      return handleFileUpload(event, 'target');
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "dashboard-filters bg-white border-b border-slate-200 p-4 shadow-sm z-10 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "filters-head-row mb-2"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Filter",
    size: 16,
    className: "text-slate-500"
  }), " ", /*#__PURE__*/React.createElement("h3", {
    className: "filters-title text-sm font-bold text-slate-700"
  }, "\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07 (Smart Filters)"), /*#__PURE__*/React.createElement("div", {
    className: "filters-head-actions ml-auto flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return toggleSection('filters');
    },
    className: "text-xs text-blue-600 hover:underline"
  }, sectionOpen.filters ? 'ย่อ' : 'ขยาย'), Object.keys(filters).length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setFilters(buildLockedFiltersState(lockedFilters));
    },
    className: "text-xs text-red-500 hover:underline"
  }, "\u0E25\u0E49\u0E32\u0E07\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14"))), sectionOpen.filters && /*#__PURE__*/React.createElement("div", {
    className: "filters-panel-content fade-in flex-1 min-h-0 flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "filters-source-meta text-[11px] text-slate-500 mb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "filters-source-meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "filters-source-label"
  }, "ยอดขาย"), /*#__PURE__*/React.createElement("code", {
    className: "filters-source-badge bg-slate-100 px-1 rounded"
  }, uploadedSalesFileLabel), /*#__PURE__*/React.createElement("span", {
    className: "filters-source-sep"
  }, "·"), /*#__PURE__*/React.createElement("span", null, "อัปเดตล่าสุด ", googleSheetSyncLabel)), /*#__PURE__*/React.createElement("div", {
    className: "filters-source-meta-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "filters-source-label"
  }, "Target"), /*#__PURE__*/React.createElement("code", {
    className: "filters-source-badge bg-slate-100 px-1 rounded"
  }, uploadedTargetFileLabel), /*#__PURE__*/React.createElement("span", {
    className: "filters-source-sep"
  }, "·"), /*#__PURE__*/React.createElement("span", null, "อัปเดตล่าสุด ", googleTargetSyncLabel))), /*#__PURE__*/React.createElement("div", {
    className: "filters-grid"
  }, filtersDef.map(function (f) {
    var isLockedFilter = Boolean(lockedFilters[f.key] && lockedFilters[f.key].length);
    return /*#__PURE__*/React.createElement(MultiSelect, _extends({
      key: f.key
    }, f, {
      options: getUniqueValues(f.key),
      selected: filters[f.key] || [],
      disabled: isLockedFilter,
      customSummaryText: isLockedFilter ? "\u0E25\u0E47\u0E2D\u0E01: ".concat(lockedFilters[f.key].join(', ')) : undefined,
      onChange: function onChange(sel) {
        return handleFilterChange(f.key, sel);
      }
    }));
  })))), /*#__PURE__*/React.createElement("main", {
    className: "dashboard-main flex-1 overflow-y-auto p-5 bg-slate-50 flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold text-slate-700"
  }, "\u0E2A\u0E23\u0E38\u0E1B\u0E20\u0E32\u0E1E\u0E23\u0E27\u0E21"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return toggleSection('kpi');
    },
    className: "inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
  }, sectionOpen.kpi ? 'ย่อ' : 'ขยาย', /*#__PURE__*/React.createElement(Icon, {
    name: sectionOpen.kpi ? "ChevronUp" : "ChevronDown",
    size: 14
  }))), sectionOpen.kpi && /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-3 gap-4 fade-in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kpi-card"
  }, kpiYearRows.length > 0 ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, kpiYearRows.map(function (row) {
    return /*#__PURE__*/React.createElement("div", {
      key: "kpi-sales-".concat(row.year),
      className: "flex items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-slate-600"
    }, "\u0E1B\u0E35 ".concat(row.year)), /*#__PURE__*/React.createElement("span", {
      className: "text-sm font-bold text-slate-800 whitespace-nowrap"
    }, formatValue(row.totalValue, metricMode, unitMode), " ", /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-normal text-slate-500"
    }, getUnitLabel(metricMode, unitMode))));
  })) : /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-bold"
  }, formatValue(totalMetricValue, metricMode, unitMode), " ", /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-normal text-slate-500"
  }, getUnitLabel(metricMode, unitMode)))), /*#__PURE__*/React.createElement("div", {
    className: "kpi-card"
  }, kpiYearRows.length > 0 ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, kpiYearRows.map(function (row) {
    return /*#__PURE__*/React.createElement("div", {
      key: "kpi-sku-".concat(row.year),
      className: "flex items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-slate-600"
    }, "\u0E1B\u0E35 ".concat(row.year)), /*#__PURE__*/React.createElement("span", {
      className: "text-sm font-bold text-slate-800 whitespace-nowrap"
    }, Number(row.skuCount || 0).toLocaleString()));
  })) : /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-bold"
  }, totalSKUs.toLocaleString())), /*#__PURE__*/React.createElement("div", {
    className: "kpi-card"
  }, kpiYearRows.length > 0 ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, kpiYearRows.map(function (row) {
    return /*#__PURE__*/React.createElement("div", {
      key: "kpi-cv-".concat(row.year),
      className: "flex items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-slate-600"
    }, "\u0E1B\u0E35 ".concat(row.year)), /*#__PURE__*/React.createElement("span", {
      className: "text-sm font-bold text-slate-800 whitespace-nowrap"
    }, Number(row.cvCount || 0).toLocaleString(), " CV"));
  })) : /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-bold whitespace-nowrap"
  }, totalCVCount.toLocaleString(), " CV"))), /*#__PURE__*/React.createElement("div", {
    className: "mb-6 trend-top-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dashboard-card bg-white p-5 rounded-xl shadow-sm border responsive-card-fill"
  }, /*#__PURE__*/React.createElement("div", {
    className: "major-section-head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold flex flex-wrap items-center gap-2"
  }, "\u0E01\u0E23\u0E32\u0E1F\u0E41\u0E19\u0E27\u0E42\u0E19\u0E49\u0E21\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22 (", getUnitLabel(metricMode, unitMode), ")", !!salesSourceUpdateLabel && /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-blue-600"
  }, "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15 ", salesSourceUpdateLabel)), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return toggleSection('trend');
    },
    className: "inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
  }, sectionOpen.trend ? 'ย่อ' : 'ขยาย', /*#__PURE__*/React.createElement(Icon, {
    name: sectionOpen.trend ? "ChevronUp" : "ChevronDown",
    size: 14
  }))), sectionOpen.trend && /*#__PURE__*/React.createElement("div", {
    className: "fade-in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-3 border rounded-lg p-2 bg-slate-50"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-600 mb-2"
  }, viewMode === 'monthly' ? 'เลือกปีที่ต้องการแสดงเส้นกราฟ' : 'เลือกปีที่ต้องการแสดงข้อมูลรายปี'), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, trendYearsDisplay.length === 0 ? /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-500"
  }, viewMode === 'monthly' ? 'ยังไม่มีข้อมูลรายเดือน' : 'ยังไม่มีข้อมูลรายปี') : trendYearsDisplay.map(function (yearLabel) {
    var checked = activeTrendYears.includes(yearLabel);
    return /*#__PURE__*/React.createElement("button", {
      key: yearLabel,
      type: "button",
      onClick: function onClick() {
        return toggleTrendYearSelection(yearLabel);
      },
      className: "inline-flex items-center gap-1 px-2 py-1 rounded border text-xs ".concat(checked ? 'bg-blue-50 border-blue-300 text-blue-700' : 'bg-white border-slate-300 text-slate-600')
    }, /*#__PURE__*/React.createElement(Icon, {
      name: checked ? 'CheckSquare' : 'Square',
      size: 12
    }), yearLabel);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "h-64 w-full"
  }, /*#__PURE__*/React.createElement(ResponsiveContainer, null, /*#__PURE__*/React.createElement(ComposedChart, {
    data: chartData,
    margin: {
      top: 64,
      right: 36,
      left: 20,
      bottom: 12
    }
  }, /*#__PURE__*/React.createElement(CartesianGrid, {
    strokeDasharray: "3 3",
    vertical: false
  }), /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "name",
    fontSize: 12,
    interval: 0,
    minTickGap: 0,
    tickMargin: 8,
    padding: {
      left: 16,
      right: 16
    }
  }), /*#__PURE__*/React.createElement(YAxis, {
    yAxisId: "left",
    hide: true,
    domain: [0, function (dataMax) {
      return dataMax ? dataMax * 1.5 : 0;
    }]
  }), viewMode === 'yearly' && /*#__PURE__*/React.createElement(YAxis, {
    yAxisId: "right",
    orientation: "right",
    fontSize: 10,
    tickFormatter: function tickFormatter(v) {
      return formatValue(v, metricMode, unitMode);
    }
  }), /*#__PURE__*/React.createElement(Tooltip, {
    content: /*#__PURE__*/React.createElement(SimpleTooltip, {
      metric: metricMode,
      unit: unitMode
    })
  }), /*#__PURE__*/React.createElement(Legend, null), viewMode === 'monthly' ? /*#__PURE__*/React.createElement(React.Fragment, null, metricMode !== 'qty' && activeTrendYears.map(function (yearLabel, index) {
    var hasTarget = chartData.some(function (row) {
      return Number(row["target_".concat(yearLabel)] || 0) > 0;
    });
    if (!hasTarget) return null;
    return /*#__PURE__*/React.createElement(Line, {
      key: "target-".concat(yearLabel),
      yAxisId: "left",
      type: "monotone",
      dataKey: "target_".concat(yearLabel),
      name: "Target ".concat(yearLabel),
      stroke: ['#dc2626', '#ef4444', '#f87171', '#fca5a5'][index % 4],
      strokeDasharray: "5 5",
      strokeWidth: 1.8,
      dot: false
    });
  }), activeTrendYears.map(function (yearLabel, index) {
    return /*#__PURE__*/React.createElement(Line, {
      key: "sales-".concat(yearLabel),
      yAxisId: "left",
      type: "monotone",
      dataKey: "sales_".concat(yearLabel),
      name: "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22 ".concat(yearLabel),
      stroke: COLORS[index % COLORS.length],
      strokeWidth: 2,
      dot: {
        r: 2.5
      }
    }, metricMode !== 'qty' && chartData.some(function (row) {
      return Number.isFinite(Number(row["pct_vs_target_".concat(yearLabel)]));
    }) && /*#__PURE__*/React.createElement(LabelList, {
      dataKey: "pct_vs_target_".concat(yearLabel),
      content: function content(labelProps) {
        return renderTrendPercentBadge(labelProps, {
          dx: index % 2 === 0 ? -18 : 18,
          dy: -24 - index * 10,
          fontSize: 11,
          textColor: '#1e3a8a'
        });
      }
    }));
  })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Line, {
    yAxisId: "left",
    type: "monotone",
    dataKey: "target",
    name: "Target",
    stroke: "#dc2626",
    strokeDasharray: "5 5",
    strokeWidth: 2,
    dot: false
  }), /*#__PURE__*/React.createElement(Line, {
    yAxisId: "left",
    type: "monotone",
    dataKey: "sales",
    name: "\u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21",
    stroke: "#3B82F6",
    strokeWidth: 2,
    dot: {
      r: 3
    }
  }, /*#__PURE__*/React.createElement(LabelList, {
    dataKey: "percentAchieved",
    content: function content(labelProps) {
      return renderTrendPercentBadge(labelProps, {
        dy: -30,
        fontSize: 12,
        fill: 'rgba(239,246,255,0.96)',
        stroke: '#93c5fd',
        textColor: '#2563eb'
      });
    }
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mt-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "border rounded-lg bg-slate-50 px-2 py-1 min-h-[5.4rem] flex flex-col justify-center text-center"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[6px] font-semibold text-slate-600 text-center"
  }, "ACT(".concat(formatYearShort(latestMonthlyYoYStats === null || latestMonthlyYoYStats === void 0 ? void 0 : latestMonthlyYoYStats.latestYear), ")/ACT(").concat(formatYearShort(latestMonthlyYoYStats === null || latestMonthlyYoYStats === void 0 ? void 0 : latestMonthlyYoYStats.prevYear), ")")), /*#__PURE__*/React.createElement("p", {
    className: "text-[0.96rem] leading-tight font-bold mt-0.5 text-center ".concat(Number.isFinite(latestMonthlyYoYStats === null || latestMonthlyYoYStats === void 0 ? void 0 : latestMonthlyYoYStats.growthPct) ? latestMonthlyYoYStats.growthPct >= 0 ? 'text-emerald-700' : 'text-rose-700' : 'text-slate-500')
  }, formatGrowthText(latestMonthlyYoYStats === null || latestMonthlyYoYStats === void 0 ? void 0 : latestMonthlyYoYStats.growthPct)), /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] leading-tight text-slate-400 mt-0.5 text-center"
  }, latestMonthlyYoYStats !== null && latestMonthlyYoYStats !== void 0 && latestMonthlyYoYStats.latestYear && latestMonthlyYoYStats !== null && latestMonthlyYoYStats !== void 0 && latestMonthlyYoYStats.prevYear ? "".concat(latestMonthlyYoYStats.monthIndex !== null ? "".concat(THAI_MONTHS[latestMonthlyYoYStats.monthIndex], " ") : '').concat(latestMonthlyYoYStats.latestYear, " \u0E40\u0E17\u0E35\u0E22\u0E1A ").concat(latestMonthlyYoYStats.monthIndex !== null ? "".concat(THAI_MONTHS[latestMonthlyYoYStats.monthIndex], " ") : '').concat(latestMonthlyYoYStats.prevYear) : '-')), /*#__PURE__*/React.createElement("div", {
    className: "border rounded-lg bg-slate-50 px-2 py-1 min-h-[5.4rem] flex flex-col justify-center text-center"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[6px] font-semibold text-slate-600 text-center"
  }, "Achievement"), /*#__PURE__*/React.createElement("p", {
    className: "text-[0.96rem] leading-tight font-bold mt-0.5 text-center text-red-600"
  }, Number.isFinite(Number(latestYearlyTargetPct)) ? "".concat(Number(latestYearlyTargetPct).toFixed(1), "%") : '-'), /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] leading-tight text-slate-400 mt-0.5 text-center"
  }, latestYearlyStats ? "\u0E1B\u0E35 ".concat(latestYearlyStats.year) : '-')), /*#__PURE__*/React.createElement("div", {
    className: "border rounded-lg bg-slate-50 px-2 py-1 min-h-[5.4rem] flex flex-col justify-center text-center"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[6px] font-semibold text-slate-600 text-center"
  }, "AVG(".concat(formatYearShort(latestMonthlyStats === null || latestMonthlyStats === void 0 ? void 0 : latestMonthlyStats.year), ")")), /*#__PURE__*/React.createElement("p", {
    className: "text-[1rem] leading-tight font-bold text-blue-700 mt-0.5 text-center"
  }, formatValue((latestMonthlyStats === null || latestMonthlyStats === void 0 ? void 0 : latestMonthlyStats.salesAvg) || 0, metricMode, unitMode)), /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] leading-tight text-slate-400 mt-0.5 text-center"
  }, "\u0E2B\u0E32\u0E23\u0E14\u0E49\u0E27\u0E22 ", (latestMonthlyStats === null || latestMonthlyStats === void 0 ? void 0 : latestMonthlyStats.salesMonthCount) || 0, " \u0E40\u0E14\u0E37\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E21\u0E35\u0E22\u0E2D\u0E14")), /*#__PURE__*/React.createElement("div", {
    className: "border rounded-lg bg-slate-50 px-2 py-1 min-h-[5.4rem] flex flex-col justify-center text-center"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[6px] font-semibold text-slate-600 text-center"
  }, "ACT(".concat(formatYearShort(latestMonthlyVsPrevYearAvgStats === null || latestMonthlyVsPrevYearAvgStats === void 0 ? void 0 : latestMonthlyVsPrevYearAvgStats.latestYear), ")/AVG(").concat(formatYearShort(latestMonthlyVsPrevYearAvgStats === null || latestMonthlyVsPrevYearAvgStats === void 0 ? void 0 : latestMonthlyVsPrevYearAvgStats.prevYear), ")")), /*#__PURE__*/React.createElement("p", {
    className: "text-[1rem] leading-tight font-bold text-orange-700 mt-0.5 text-center"
  }, Number.isFinite(Number(latestMonthlyVsPrevYearAvgStats === null || latestMonthlyVsPrevYearAvgStats === void 0 ? void 0 : latestMonthlyVsPrevYearAvgStats.pct)) ? "".concat(Number(latestMonthlyVsPrevYearAvgStats.pct).toFixed(1), "%") : '-'), /*#__PURE__*/React.createElement("p", {
    className: "text-[10px] leading-tight text-slate-400 mt-0.5 text-center"
  }, latestMonthlyVsPrevYearAvgStats !== null && latestMonthlyVsPrevYearAvgStats !== void 0 && latestMonthlyVsPrevYearAvgStats.latestYear && latestMonthlyVsPrevYearAvgStats !== null && latestMonthlyVsPrevYearAvgStats !== void 0 && latestMonthlyVsPrevYearAvgStats.prevYear ? "".concat(latestMonthlyVsPrevYearAvgStats.monthIndex !== null ? "".concat(THAI_MONTHS[latestMonthlyVsPrevYearAvgStats.monthIndex], " ") : '').concat(latestMonthlyVsPrevYearAvgStats.latestYear, " / AVG ").concat(latestMonthlyVsPrevYearAvgStats.prevYear) : '-'))))), /*#__PURE__*/React.createElement("div", {
    className: "dashboard-card bg-white p-5 rounded-xl shadow-sm border responsive-card-fill top-brands-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "major-section-head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ArrowUpCircle",
    className: "text-green-500"
  }), " \u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E02\u0E32\u0E22\u0E14\u0E35 (Top Brands)"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return toggleSection('brands');
    },
    className: "inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
  }, sectionOpen.brands ? 'ย่อ' : 'ขยาย', /*#__PURE__*/React.createElement(Icon, {
    name: sectionOpen.brands ? "ChevronUp" : "ChevronDown",
    size: 14
  }))), sectionOpen.brands && /*#__PURE__*/React.createElement("div", {
    className: "fade-in flex-1 min-h-0 flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-500"
  }, /*#__PURE__*/React.createElement("span", null, "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E1B\u0E35\u0E17\u0E35\u0E48\u0E08\u0E30\u0E41\u0E2A\u0E14\u0E07:"), /*#__PURE__*/React.createElement("select", {
    value: selectedTopBrandsYear || '',
    onChange: function onChange(e) {
      return setTopBrandsYear(e.target.value);
    },
    className: "rounded-lg border border-blue-200 bg-white px-2 py-1 text-[11px] font-semibold text-blue-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
  }, topBrandsYearsAvailable.length > 0 ? topBrandsYearsAvailable.map(function (yearLabel) {
    return /*#__PURE__*/React.createElement("option", {
      key: yearLabel,
      value: yearLabel
    }, yearLabel);
  }) : /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "-")), /*#__PURE__*/React.createElement("span", null, "\u0E15\u0E31\u0E49\u0E07\u0E15\u0E49\u0E19\u0E40\u0E1B\u0E47\u0E19\u0E1B\u0E35\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14")), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500 mb-1.5"
  }, "\u0E41\u0E2A\u0E14\u0E07\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E1B\u0E35: ", /*#__PURE__*/React.createElement("span", {
    className: "font-semibold"
  }, selectedTopBrandsYear || '-')), /*#__PURE__*/React.createElement(ExpandableBrandList, {
    data: topBrandsData,
    metric: metricMode,
    unit: unitMode
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 text-right mt-1"
  }, "*\u0E04\u0E25\u0E34\u0E01\u0E17\u0E35\u0E48\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32")))), /*#__PURE__*/React.createElement("div", {
    className: "mb-6 action-gap-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dashboard-card bg-white p-5 rounded-xl shadow-sm border responsive-card-fill xl:order-2",
    style: {
      order: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "major-section-head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u0E41\u0E19\u0E30\u0E19\u0E33\u0E01\u0E32\u0E23\u0E02\u0E32\u0E22"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return toggleSection('salesGuide');
    },
    className: "inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
  }, sectionOpen.salesGuide ? 'ย่อ' : 'ขยาย', /*#__PURE__*/React.createElement(Icon, {
    name: sectionOpen.salesGuide ? "ChevronUp" : "ChevronDown",
    size: 14
  }))), sectionOpen.salesGuide && /*#__PURE__*/React.createElement("div", {
    className: "h-[30rem] w-full fade-in flex flex-col"
  }, !salesGuideSummary.supported ? /*#__PURE__*/React.createElement("div", {
    className: "flex-1 min-h-0 rounded-lg border border-amber-200 bg-amber-50 px-4 py-5 text-sm text-amber-800"
  }, salesGuideSummary.message) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sales-guide-summary-grid mb-1.5 text-xs",
    style: {
      marginBottom: '0.875rem'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 flex flex-col items-center justify-center text-center"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500"
  }, "\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22"), /*#__PURE__*/React.createElement("p", {
    className: "font-semibold text-[13px] mt-0.5",
    style: {
      color: '#f97316'
    }
  }, formatValue(salesGuideSummary.currentTarget || 0, metricMode, unitMode))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 flex flex-col items-center justify-center text-center"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500"
  }, "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19"), /*#__PURE__*/React.createElement("p", {
    className: "font-semibold text-[13px] mt-0.5",
    style: {
      color: '#3b82f6'
    }
  }, formatValue(salesGuideSummary.currentSales || 0, metricMode, unitMode))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 flex flex-col items-center justify-center text-center"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500"
  }, "\u0E15\u0E49\u0E2D\u0E07\u0E02\u0E32\u0E22\u0E40\u0E1E\u0E34\u0E48\u0E21"), /*#__PURE__*/React.createElement("p", {
    className: "font-semibold text-[13px] mt-0.5",
    style: {
      color: '#e11d48'
    }
  }, formatValue(salesGuideSummary.targetGap || 0, metricMode, unitMode))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 flex flex-col items-center justify-center text-center"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500"
  }, "\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E0B\u0E37\u0E49\u0E2D"), /*#__PURE__*/React.createElement("p", {
    className: "font-semibold text-[13px] mt-0.5",
    style: {
      color: '#059669'
    }
  }, formatValue(salesGuideSummary.totalPotential || 0, metricMode, unitMode)))), /*#__PURE__*/React.createElement("div", {
    className: "mb-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sales-guide-weight-row text-[11px]"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-slate-600"
  }, "\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E31\u0E01\u0E22\u0E49\u0E2D\u0E19\u0E2B\u0E25\u0E31\u0E07"), [['month1', '\u0E40\u0E14\u0E37\u0E2D\u0E19 1'], ['month2', '\u0E40\u0E14\u0E37\u0E2D\u0E19 2'], ['month3', '\u0E40\u0E14\u0E37\u0E2D\u0E19 3']].map(function (_ref53) {
    var _ref54 = _slicedToArray(_ref53, 2),
      key = _ref54[0],
      label = _ref54[1];
    return /*#__PURE__*/React.createElement("label", {
      key: key,
      className: "text-slate-500",
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.25rem',
        whiteSpace: 'nowrap'
      }
    }, /*#__PURE__*/React.createElement("span", null, label), /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "0",
      step: "1",
      value: salesGuideWeights[key],
      onChange: function onChange(e) {
        var nextValue = Number(e.target.value);
        setSalesGuideWeights(function (prev) {
          return sanitizeSalesGuideWeights(_objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, Number.isFinite(nextValue) ? nextValue : 0)));
        });
      },
      className: "rounded border border-slate-300 px-1 py-0.5 text-center text-[12px] font-semibold text-slate-700",
      style: {
        width: '3rem'
      }
    }), /*#__PURE__*/React.createElement("span", null, "%"));
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setSalesGuideWeights(_objectSpread({}, DEFAULT_SALES_GUIDE_WEIGHTS));
    },
    className: "rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-blue-600 hover:border-blue-300"
  }, "\u0E04\u0E48\u0E32\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19")), /*#__PURE__*/React.createElement("p", {
    className: "mt-1 text-[11px] text-slate-500"
  }, "\u0E23\u0E30\u0E1A\u0E1A\u0E43\u0E0A\u0E49\u0E2A\u0E31\u0E14\u0E2A\u0E48\u0E27\u0E19\u0E08\u0E23\u0E34\u0E07: ", salesGuideWeightSummaryLabel)), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] ".concat(salesGuideSummary.targetGap > 0 ? 'text-amber-700' : 'text-slate-500', " mb-1")
  }, salesGuideSummary.message), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-blue-700 mb-1"
  }, "\u0E40\u0E23\u0E35\u0E22\u0E07\u0E08\u0E32\u0E01\u0E42\u0E2D\u0E01\u0E32\u0E2A\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E22\u0E2D\u0E14\u0E21\u0E32\u0E01\u0E44\u0E1B\u0E19\u0E49\u0E2D\u0E22", salesGuideSummary.projectedClosePct !== null ? " | \u0E1B\u0E23\u0E30\u0E21\u0E32\u0E13\u0E01\u0E32\u0E23\u0E1B\u0E34\u0E14\u0E41\u0E19\u0E30\u0E19\u0E33\u0E02\u0E32\u0E22 ".concat(Number(salesGuideSummary.projectedClosePct || 0).toFixed(0), "%") : '', (salesGuideSummary.totalStores || 0) > SALES_GUIDE_LIMIT ? " | \u0E41\u0E2A\u0E14\u0E07 ".concat(SALES_GUIDE_LIMIT.toLocaleString(), " \u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E41\u0E23\u0E01") : ''), /*#__PURE__*/React.createElement(SalesGuideList, {
    data: salesGuideSummary.visibleItems,
    metric: metricMode,
    unit: unitMode,
    weightSummaryLabel: salesGuideSummary.weightSummaryLabel || salesGuideWeightSummaryLabel
  })))), /*#__PURE__*/React.createElement("div", {
    className: "dashboard-card bg-white p-5 rounded-xl shadow-sm border responsive-card-fill xl:order-1",
    style: {
      order: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "major-section-head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E02\u0E32\u0E14\u0E01\u0E32\u0E23\u0E0B\u0E37\u0E49\u0E2D\u0E0B\u0E49\u0E33"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return toggleSection('repeatGap');
    },
    className: "inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
  }, sectionOpen.repeatGap ? 'ย่อ' : 'ขยาย', /*#__PURE__*/React.createElement(Icon, {
    name: sectionOpen.repeatGap ? "ChevronUp" : "ChevronDown",
    size: 14
  }))), sectionOpen.repeatGap && /*#__PURE__*/React.createElement("div", {
    className: "h-[30rem] w-full fade-in flex flex-col"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500 mb-1.5"
  }, "\u0E0A\u0E48\u0E27\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E22\u0E49\u0E2D\u0E19\u0E2B\u0E25\u0E31\u0E07 12 \u0E40\u0E14\u0E37\u0E2D\u0E19: ", /*#__PURE__*/React.createElement("span", {
    className: "font-semibold"
  }, repeatPurchaseGapSummary.startMonthLabel), " \u0E16\u0E36\u0E07 ", /*#__PURE__*/React.createElement("span", {
    className: "font-semibold"
  }, repeatPurchaseGapSummary.latestMonthLabel)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-2 mb-3"
  }, /*#__PURE__*/React.createElement(MultiSelect, {
    label: "CV \u0E25\u0E39\u0E01\u0E04\u0E49\u0E32",
    options: repeatGapCvOptions,
    selected: repeatGapFilters.cv,
    onChange: function onChange(sel) {
      return handleRepeatGapFilterChange('cv', sel);
    },
    formatOptionLabel: function formatOptionLabel(value) {
      return formatCvFilterLabel(value);
    },
    getSearchText: function getSearchText(value) {
      return "".concat(value, " ").concat(formatCvFilterLabel(value));
    }
  }), /*#__PURE__*/React.createElement(MultiSelect, {
    label: "\u0E01\u0E25\u0E38\u0E48\u0E21",
    options: repeatGapGroupOptions,
    selected: repeatGapFilters.group,
    onChange: function onChange(sel) {
      return handleRepeatGapFilterChange('group', sel);
    }
  }), /*#__PURE__*/React.createElement(MultiSelect, {
    label: "\u0E41\u0E1A\u0E23\u0E19\u0E14\u0E4C",
    options: repeatGapBrandOptions,
    selected: repeatGapFilters.brand,
    onChange: function onChange(sel) {
      return handleRepeatGapFilterChange('brand', sel);
    }
  }), /*#__PURE__*/React.createElement(MultiSelect, {
    label: "\u0E02\u0E19\u0E32\u0E14",
    options: repeatGapSizeOptions,
    selected: repeatGapFilters.size,
    onChange: function onChange(sel) {
      return handleRepeatGapFilterChange('size', sel);
    }
  }), /*#__PURE__*/React.createElement(MultiSelect, {
    label: "\u0E23\u0E30\u0E22\u0E30\u0E40\u0E27\u0E25\u0E32 (\u0E40\u0E14\u0E37\u0E2D\u0E19)",
    options: repeatGapGapMonthOptions,
    selected: repeatGapFilters.gapMonths,
    onChange: function onChange(sel) {
      return handleRepeatGapFilterChange('gapMonths', sel);
    },
    formatOptionLabel: function formatOptionLabel(value) {
      return formatRepeatGapMonthLabel(value);
    },
    getSearchText: function getSearchText(value) {
      return formatRepeatGapMonthLabel(value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-3 mb-3"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-blue-700"
  }, "\u0E40\u0E23\u0E35\u0E22\u0E07\u0E08\u0E32\u0E01\u0E22\u0E2D\u0E14\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14\u0E21\u0E32\u0E01\u0E44\u0E1B\u0E19\u0E49\u0E2D\u0E22 | \u0E2B\u0E19\u0E48\u0E27\u0E22\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22: ", getUnitLabel(metricMode, unitMode), " | \u0E1E\u0E1A ", filteredRepeatPurchaseGapItems.length.toLocaleString(), " \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", filteredRepeatPurchaseGapItems.length > REPEAT_GAP_LIMIT ? " | \u0E41\u0E2A\u0E14\u0E07 ".concat(REPEAT_GAP_LIMIT.toLocaleString(), " \u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E41\u0E23\u0E01") : ''), repeatGapActiveFilterCount > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: clearRepeatGapFilters,
    className: "text-xs text-red-500 hover:underline whitespace-nowrap"
  }, "\u0E25\u0E49\u0E32\u0E07\u0E15\u0E31\u0E27\u0E01\u0E23\u0E2D\u0E07\u0E2A\u0E48\u0E27\u0E19\u0E19\u0E35\u0E49")), /*#__PURE__*/React.createElement(RepeatPurchaseGapList, {
    data: limitedRepeatPurchaseGapItems,
    metric: metricMode,
    unit: unitMode
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 text-right mt-2"
  }, "*\u0E04\u0E25\u0E34\u0E01\u0E17\u0E35\u0E48\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E14\u0E39\u0E02\u0E19\u0E32\u0E14\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32")))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dashboard-card bg-white p-5 rounded-xl shadow-sm border"
  }, /*#__PURE__*/React.createElement("div", {
    className: "major-section-head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Store",
    className: "text-blue-500"
  }), " \u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A\u0E23\u0E49\u0E32\u0E19\u0E04\u0E49\u0E32\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14 20 \u0E2D\u0E31\u0E19\u0E14\u0E31\u0E1A + Others"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return toggleSection('shops');
    },
    className: "inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
  }, sectionOpen.shops ? 'ย่อ' : 'ขยาย', /*#__PURE__*/React.createElement(Icon, {
    name: sectionOpen.shops ? "ChevronUp" : "ChevronDown",
    size: 14
  }))), sectionOpen.shops && /*#__PURE__*/React.createElement("div", {
    className: "fade-in"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-500 mb-1.5"
  }, topShopsComparisonMonthIndex !== null ? "\u0E41\u0E2A\u0E14\u0E07\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E2A\u0E30\u0E2A\u0E21\u0E40\u0E17\u0E35\u0E22\u0E1A\u0E0A\u0E48\u0E27\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19\u0E02\u0E2D\u0E07\u0E41\u0E15\u0E48\u0E25\u0E30\u0E1B\u0E35 (\u0E1B\u0E35\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14\u0E2D\u0E22\u0E39\u0E48\u0E01\u0E48\u0E2D\u0E19)" : "\u0E41\u0E2A\u0E14\u0E07\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E1B\u0E35 (\u0E1B\u0E35\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14\u0E2D\u0E22\u0E39\u0E48\u0E01\u0E48\u0E2D\u0E19)"), /*#__PURE__*/React.createElement(ScrollableBarChart, {
    data: topShopsData,
    color: "#6366f1",
    series: topShopsYearSeries,
    tooltipComponent: /*#__PURE__*/React.createElement(SimpleTooltip, {
      metric: metricMode,
      unit: unitMode
    })
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dashboard-card bg-white p-5 rounded-xl shadow-sm border"
  }, /*#__PURE__*/React.createElement("div", {
    className: "major-section-head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-bold"
  }, "\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19\u0E40\u0E17\u0E35\u0E22\u0E1A\u0E40\u0E1B\u0E49\u0E32\u0E23\u0E32\u0E22\u0E1B\u0E35"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return toggleSection('district');
    },
    className: "inline-flex items-center gap-1 text-xs text-blue-600 hover:underline"
  }, sectionOpen.district ? 'ย่อ' : 'ขยาย', /*#__PURE__*/React.createElement(Icon, {
    name: sectionOpen.district ? "ChevronUp" : "ChevronDown",
    size: 14
  }))), sectionOpen.district && /*#__PURE__*/React.createElement("div", {
    className: "fade-in"
  }, /*#__PURE__*/React.createElement(TargetBarChart, {
    data: districtData,
    metric: metricMode,
    unit: unitMode
  })))))));
};
var AppErrorBoundary = /*#__PURE__*/function (_React$Component) {
  function AppErrorBoundary(props) {
    var _this;
    _classCallCheck(this, AppErrorBoundary);
    _this = _callSuper(this, AppErrorBoundary, [props]);
    _this.state = {
      hasError: false,
      errorMessage: ''
    };
    return _this;
  }
  _inherits(AppErrorBoundary, _React$Component);
  return _createClass(AppErrorBoundary, [{
    key: "componentDidCatch",
    value: function componentDidCatch(error, errorInfo) {
      console.error('App render error:', error, errorInfo);
    }
  }, {
    key: "render",
    value: function render() {
      if (this.state.hasError) {
        return /*#__PURE__*/React.createElement("div", {
          className: "min-h-screen bg-slate-50 p-6"
        }, /*#__PURE__*/React.createElement("div", {
          className: "max-w-2xl mx-auto bg-white border border-red-200 rounded-xl p-5 shadow-sm"
        }, /*#__PURE__*/React.createElement("h2", {
          className: "text-lg font-bold text-red-700 mb-2"
        }, "\u0E40\u0E01\u0E34\u0E14\u0E02\u0E49\u0E2D\u0E1C\u0E34\u0E14\u0E1E\u0E25\u0E32\u0E14\u0E43\u0E19\u0E01\u0E32\u0E23\u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25"), /*#__PURE__*/React.createElement("p", {
          className: "text-sm text-slate-700 mb-3"
        }, "\u0E23\u0E30\u0E1A\u0E1A\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E08\u0E2D\u0E02\u0E32\u0E27\u0E41\u0E25\u0E49\u0E27 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E14\u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A \u0E41\u0E25\u0E30\u0E2D\u0E31\u0E1B\u0E42\u0E2B\u0E25\u0E14\u0E44\u0E1F\u0E25\u0E4C\u0E43\u0E2B\u0E21\u0E48\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"), /*#__PURE__*/React.createElement("pre", {
          className: "text-xs text-red-700 bg-red-50 border border-red-100 rounded p-2 overflow-auto"
        }, this.state.errorMessage)));
      }
      return this.props.children;
    }
  }], [{
    key: "getDerivedStateFromError",
    value: function getDerivedStateFromError(error) {
      return {
        hasError: true,
        errorMessage: error && error.message ? error.message : 'Unknown error'
      };
    }
  }]);
}(React.Component);

export default App;

