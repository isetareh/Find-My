const test = require('node:test');
const assert = require('node:assert/strict');
const { validateListing, rules, toEn } = require('../userStory_test/validators');

// تاریخ «امروز» رو ثابت می‌گیریم تا تست‌ها همیشه نتیجه‌ی یکسان بدن
const TODAY = [1405, 9, 1];

const validListing = {
  title: 'کیف لپ‌تاپ سرمه‌ای',
  desc: 'کیف سرمه‌ای با زیپ قرمز، داخلش یه شارژر بود.',
  category: 'الکترونیکی',
  place: 'ساختمان مرکزی',
  date: '۱۴۰۵/۰۹/۰۱'
};

test('آگهی معتبر بدون خطا قبول می‌شه', () => {
  assert.deepEqual(validateListing(validListing, TODAY), {});
});

test('فرم خالی برای همه‌ی فیلدها خطا می‌ده', () => {
  const errors = validateListing(
    { title: '', desc: '', category: '', place: '', date: '' }, TODAY);
  assert.deepEqual(Object.keys(errors).sort(),
    ['category', 'date', 'desc', 'place', 'title']);
});

test('عنوان کوتاه‌تر از ۵ حرف رد می‌شه', () => {
  assert.notEqual(rules.title('کیف'), '');
});

test('تاریخ بعد از امروز رد می‌شه', () => {
  assert.equal(rules.date('۱۴۰۵/۰۹/۱۰', TODAY), 'تاریخ نمی‌تونه بعد از امروز باشه.');
});

test('فرمت اشتباه تاریخ رد می‌شه', () => {
  assert.notEqual(rules.date('امروز', TODAY), '');
  assert.notEqual(rules.date('1405-09-01', TODAY), '');
});

test('روز ۳۱ برای ماه‌های نیمه‌ی دوم سال نامعتبره', () => {
  assert.equal(rules.date('1405/07/31', TODAY), 'این تاریخ معتبر نیست.');
});

test('ارقام فارسی و انگلیسی هر دو در تاریخ پذیرفته می‌شن', () => {
  assert.equal(rules.date('۱۴۰۵/۰۸/۱۵', TODAY), '');
  assert.equal(rules.date('1405/08/15', TODAY), '');
  assert.equal(toEn('۱۴۰۵'), '1405');
});

