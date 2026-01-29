# Quick Start Guide - 2 Minutes Setup

## 🚀 Running the Tests (Simple!)

### Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 2: Run Tests

**Run all flows:**
```bash
python test_registration.py
```

**Run individual flows:**
```bash
python test_registration.py A   # Flow A only
python test_registration.py B   # Flow B only
python test_registration.py C   # Flow C only
```

**Done!** Browser will open, run selected test(s), and close automatically.

---

## 📸 What You'll See

1. **Chrome Browser Opens**
   - Form loads from `index.html`
   - Fields highlight in yellow when filled

2. **Three Flows Execute:**
   - **Flow A:** Missing Last Name (error scenario)
   - **Flow C:** Dropdown logic & validations
   - **Flow B:** Complete registration (success)

3. **Screenshots Saved:**
   - `tests/screenshots/error-state.png`
   - `tests/screenshots/logic-validation-state.png`
   - `tests/screenshots/success-state.png`

4. **Console Output:**
   - Detailed logs of each step
   - Validation results
   - Success confirmations

---

## 🎬 For Video Recording

Run the test and screen record:
```bash
# Start recording, then run:
python test_registration.py

# Browser will be visible, each action highlighted
# Perfect for demo video!
```

---

## 🐛 Common Issues

**"Module not found: selenium"**
```bash
pip install -r requirements.txt
```

**"File not found: index.html"**
```bash
# Make sure you're in the project directory:
cd registration-system
python test_automation.py
```

**Chrome doesn't open**
- Ensure Google Chrome is installed
- webdriver-manager will auto-download ChromeDriver

---

## 📁 What's in the Project?

```
registration-system/
├── index.html              ← The registration form
├── test_automation.py      ← Run this file!
├── requirements.txt        ← Python dependencies
├── css/styles.css          ← Form styling
├── js/
│   ├── validation.js       ← Validation logic
│   ├── formHandler.js      ← Form interactions
│   └── data/locations.json ← Countries/States/Cities
└── tests/screenshots/      ← Screenshots saved here
```

---

## ✅ Success Checklist

After running, you should have:
- ✅ 3 screenshots in `tests/screenshots/`
- ✅ Console output showing all tests passed
- ✅ No errors in the terminal

---

**That's it! Your automation is ready to submit.** 🎉

For detailed documentation, see [README.md](README.md)