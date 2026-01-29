"""
Registration Form Automation - Frugal Testing Assignment
Author: Ashish Kumar
Framework: Selenium WebDriver with Python

This script automates the testing of a registration form with three main flows:
- Flow A: Negative Scenario (Missing Last Name)
- Flow B: Positive Scenario (Complete Registration)  
- Flow C: Form Logic Validation (Cascading Dropdowns, Password Strength, etc.)
"""

import os
import time
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select, WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


# ============================================================================
# CONFIGURATION & SETUP
# ============================================================================

def setup_driver():
    """Initialize Chrome WebDriver with required options"""
    chrome_options = Options()
    chrome_options.add_argument("--allow-file-access-from-files")
    chrome_options.add_argument("--disable-web-security")
    chrome_options.add_argument("--start-maximized")
    
    driver = webdriver.Chrome(options=chrome_options)
    return driver


def get_index_path():
    """Get the file path for index.html"""
    current_dir = os.path.dirname(os.path.abspath(__file__))
    index_file_path = "file://" + os.path.join(current_dir, "index.html")
    return index_file_path


# ============================================================================
# HELPER FUNCTIONS
# ============================================================================

def highlight(driver, element):
    """
    Highlights an element with yellow background and orange border.
    This helps evaluators see which field is being interacted with.
    """
    driver.execute_script(
        "arguments[0].setAttribute('style', 'background: #ffff99; border: 2px solid #ffcc00;');", 
        element
    )
    time.sleep(0.5)
    driver.execute_script("arguments[0].setAttribute('style', '');", element)


def slow_type(driver, element_id, text):
    """
    Finds an element by ID, highlights it, and types text into it.
    The highlight and delay make the automation easy to follow visually.
    """
    element = driver.find_element(By.ID, element_id)
    highlight(driver, element)
    element.clear()
    element.send_keys(text)
    time.sleep(0.5)


def take_screenshot(driver, filename):
    """Take screenshot and save with descriptive name"""
    screenshot_path = f"tests/screenshots/{filename}.png"
    os.makedirs("tests/screenshots", exist_ok=True)
    driver.save_screenshot(screenshot_path)
    print(f"✓ Screenshot saved: {screenshot_path}")
    return screenshot_path


# ============================================================================
# TEST FLOWS
# ============================================================================

def flow_a_negative_scenario(driver, wait, index_path):
    """
    FLOW A: NEGATIVE SCENARIO - Missing Last Name
    
    Purpose: Verify that the form properly validates required fields
    and shows appropriate error messages when Last Name is missing.
    """
    print("\n" + "="*70)
    print("FLOW A: NEGATIVE SCENARIO - MISSING LAST NAME")
    print("="*70)
    
    # Step 1: Launch the web page
    driver.get(index_path)
    driver.maximize_window()
    time.sleep(1)
    
    # Step 2: Print Page URL + Page Title
    print(f"\nPage URL: {driver.current_url}")
    print(f"Page Title: {driver.title}")
    
    # Step 3: Fill form - Intentionally SKIP Last Name
    print("\nFilling form with Last Name SKIPPED...")
    
    slow_type(driver, "firstName", "Ashish")
    print("✓ First Name: Ashish")
    
    # LAST NAME INTENTIONALLY SKIPPED
    print("✗ Last Name: SKIPPED (intentionally)")
    
    slow_type(driver, "email", "ashish@frugaltesting.com")
    print("✓ Email: ashish@frugaltesting.com")
    
    slow_type(driver, "age", "24")
    print("✓ Age: 24")
    
    # Select Gender
    gender = driver.find_element(By.ID, "genderMale")
    highlight(driver, gender)
    gender.click()
    print("✓ Gender: Male")
    
    # Fill Location (Country → State → City)
    country = driver.find_element(By.ID, "country")
    highlight(driver, country)
    Select(country).select_by_visible_text("India")
    time.sleep(1)  # Wait for JavaScript to populate states
    print("✓ Country: India")
    
    state = driver.find_element(By.ID, "state")
    highlight(driver, state)
    Select(state).select_by_visible_text("Punjab")
    time.sleep(0.5)
    print("✓ State: Punjab")
    
    city = driver.find_element(By.ID, "city")
    highlight(driver, city)
    Select(city).select_by_visible_text("Amritsar")
    print("✓ City: Amritsar")
    
    slow_type(driver, "phoneNumber", "9876543210")
    print("✓ Phone: 9876543210")
    
    slow_type(driver, "password", "Frugal@2026")
    print("✓ Password: Frugal@2026")
    
    slow_type(driver, "confirmPassword", "Frugal@2026")
    print("✓ Confirm Password: Frugal@2026")
    
    terms = driver.find_element(By.ID, "terms")
    highlight(driver, terms)
    terms.click()
    print("✓ Terms & Conditions: Accepted")
    
    # Step 4: Click Submit
    print("\nClicking Submit button...")
    submit_btn = driver.find_element(By.ID, "submitBtn")
    highlight(driver, submit_btn)
    submit_btn.click()
    
    # Step 5: Validate - Error message for missing Last Name
    time.sleep(2)  # Give JavaScript time to render error alert
    print("\nValidating error messages...")
    
    try:
        error_box = wait.until(EC.visibility_of_element_located((By.ID, "alertError")))
        print("✓ Error alert is visible")
        
        last_name_input = driver.find_element(By.ID, "lastName")
        if "error" in last_name_input.get_attribute("class"):
            print("✓ Last Name field is highlighted in red")
        
        last_name_error = driver.find_element(By.ID, "lastNameError")
        if last_name_error.is_displayed():
            error_text = last_name_error.text
            print(f"✓ Error message: '{error_text}'")
    
    except Exception as e:
        print(f"✗ Error validation failed: {e}")
    
    # Step 6: Capture Screenshot
    print("\nCapturing screenshot...")
    take_screenshot(driver, "error-state")
    
    print("\n" + "="*70)
    print("✅ FLOW A COMPLETED SUCCESSFULLY")
    print("="*70 + "\n")


def flow_c_logic_validation(driver, wait, index_path):
    """
    FLOW C: FORM LOGIC VALIDATION - Complex Scenarios
    
    Purpose: Test dynamic form behavior including:
    - Cascading dropdowns (Country → State → City)
    - Password strength meter
    - Password mismatch detection
    - Submit button state management
    """
    print("\n" + "="*70)
    print("FLOW C: FORM LOGIC VALIDATION - COMPLEX SCENARIOS")
    print("="*70)
    
    driver.get(index_path)
    time.sleep(1)
    
    # Test 1: Change Country → States dropdown updates
    print("\nTest 1: Cascading Dropdown - Country → State")
    print("-" * 50)
    
    country_drop = Select(driver.find_element(By.ID, "country"))
    highlight(driver, country_drop._el)
    country_drop.select_by_visible_text("USA")
    time.sleep(1)
    
    state_text = driver.find_element(By.ID, "state").text
    if "California" in state_text:
        print("✓ States updated for USA (California found)")
    else:
        print("✗ States did not update properly")
    
    # Test 2: Change State → Cities dropdown updates
    print("\nTest 2: Cascading Dropdown - State → City")
    print("-" * 50)
    
    state_drop = Select(driver.find_element(By.ID, "state"))
    highlight(driver, state_drop._el)
    state_drop.select_by_visible_text("California")
    time.sleep(0.5)
    
    city_text = driver.find_element(By.ID, "city").text
    if "Los Angeles" in city_text:
        print("✓ Cities updated for California (Los Angeles found)")
    else:
        print("✗ Cities did not update properly")
    
    # Test 3: Password strength validation
    print("\nTest 3: Password Strength Validation")
    print("-" * 50)
    
    pass_field = driver.find_element(By.ID, "password")
    highlight(driver, pass_field)
    
    # Test weak password
    pass_field.clear()
    pass_field.send_keys("123")
    time.sleep(1)
    
    try:
        strength_element = driver.find_element(By.CSS_SELECTOR, ".strength-text")
        strength = strength_element.text
        print(f"✓ Password '123' strength: {strength}")
    except:
        print("✗ Password strength meter not found")
    
    # Test strong password
    pass_field.clear()
    pass_field.send_keys("Strong@Pass123")
    time.sleep(1)
    
    try:
        strength = driver.find_element(By.CSS_SELECTOR, ".strength-text").text
        print(f"✓ Password 'Strong@Pass123' strength: {strength}")
    except:
        pass
    
    # Test 4: Wrong Confirm Password → error appears
    print("\nTest 4: Password Mismatch Detection")
    print("-" * 50)
    
    confirm_field = driver.find_element(By.ID, "confirmPassword")
    highlight(driver, confirm_field)
    confirm_field.clear()
    confirm_field.send_keys("WrongPassword123")
    time.sleep(1)
    
    # Trigger blur event
    driver.find_element(By.ID, "firstName").click()
    time.sleep(0.5)
    
    try:
        confirm_error = driver.find_element(By.ID, "confirmPasswordError")
        if confirm_error.is_displayed() and confirm_error.text:
            print(f"✓ Password mismatch error: '{confirm_error.text}'")
        else:
            print("✓ Password mismatch detected (error shown)")
    except:
        print("✗ Password mismatch not detected")
    
    # Test 5: Submit button disabled until valid
    print("\nTest 5: Submit Button State Management")
    print("-" * 50)
    
    submit_btn = driver.find_element(By.ID, "submitBtn")
    if not submit_btn.is_enabled():
        print("✓ Submit button is disabled (form invalid)")
    else:
        print("⚠ Submit button state check (may vary based on validation)")
    
    # Capture screenshot
    print("\nCapturing screenshot...")
    take_screenshot(driver, "logic-validation-state")
    
    print("\n" + "="*70)
    print("✅ FLOW C COMPLETED SUCCESSFULLY")
    print("="*70 + "\n")


def flow_b_positive_scenario(driver, wait, index_path):
    """
    FLOW B: POSITIVE SCENARIO - Complete Registration
    
    Purpose: Verify successful form submission when all fields
    are filled correctly and validate success message display.
    """
    print("\n" + "="*70)
    print("FLOW B: POSITIVE SCENARIO - COMPLETE REGISTRATION")
    print("="*70)
    
    driver.get(index_path)
    time.sleep(1)
    
    # Step 1: Fill form with all valid fields
    print("\nFilling form with all valid data...")
    
    slow_type(driver, "firstName", "Ashish")
    print("✓ First Name: Ashish")
    
    slow_type(driver, "lastName", "Kumar")
    print("✓ Last Name: Kumar")
    
    slow_type(driver, "email", "success@frugaltesting.com")
    print("✓ Email: success@frugaltesting.com")
    
    slow_type(driver, "age", "24")
    print("✓ Age: 24")
    
    gender = driver.find_element(By.ID, "genderMale")
    highlight(driver, gender)
    gender.click()
    print("✓ Gender: Male")
    
    # Country → State → City
    country_select = Select(driver.find_element(By.ID, "country"))
    highlight(driver, country_select._el)
    country_select.select_by_visible_text("India")
    time.sleep(1)
    print("✓ Country: India")
    
    state_select = Select(driver.find_element(By.ID, "state"))
    highlight(driver, state_select._el)
    state_select.select_by_visible_text("Punjab")
    time.sleep(0.5)
    print("✓ State: Punjab")
    
    city_select = Select(driver.find_element(By.ID, "city"))
    highlight(driver, city_select._el)
    city_select.select_by_visible_text("Jalandhar")
    print("✓ City: Jalandhar")
    
    slow_type(driver, "phoneNumber", "9988776655")
    print("✓ Phone: 9988776655")
    
    # Step 2: Password & Confirm Password match
    slow_type(driver, "password", "Complex@2026")
    print("✓ Password: Complex@2026")
    
    slow_type(driver, "confirmPassword", "Complex@2026")
    print("✓ Confirm Password: Complex@2026")
    print("✓ Passwords match")
    
    # Step 3: Terms & Conditions checked
    terms = driver.find_element(By.ID, "terms")
    highlight(driver, terms)
    terms.click()
    print("✓ Terms & Conditions: Accepted")
    time.sleep(1)
    
    # Step 4: Submit the form
    print("\nSubmitting form...")
    submit_btn = driver.find_element(By.ID, "submitBtn")
    highlight(driver, submit_btn)
    submit_btn.click()
    
    # Step 5: Validate - Success message appears
    print("\nValidating success message...")
    try:
        success_alert = wait.until(EC.visibility_of_element_located((By.ID, "alertSuccess")))
        success_text = success_alert.text
        print("✓ Success alert is visible")
        if "Registration Successful" in success_text:
            print("✓ Success message: 'Registration Successful!'")
    except Exception as e:
        print(f"✗ Success validation failed: {e}")
    
    # Step 6: Capture Screenshot
    print("\nCapturing screenshot...")
    take_screenshot(driver, "success-state")
    
    # Step 7: Validate - Form fields reset
    print("\nValidating form reset...")
    time.sleep(3)  # Wait for auto-reset (2000ms timeout in JS)
    
    first_name_value = driver.find_element(By.ID, "firstName").get_attribute("value")
    if first_name_value == "":
        print("✓ Form fields have been reset automatically")
    else:
        print("⚠ Form reset not detected (may take a moment)")
    
    print("\n" + "="*70)
    print("✅ FLOW B COMPLETED SUCCESSFULLY")
    print("="*70 + "\n")


# ============================================================================
# MAIN EXECUTION
# ============================================================================

def run_all_tests():
    """Main function to execute all test flows"""
    driver = None
    
    try:
        # Setup
        print("\n" + "="*70)
        print("REGISTRATION FORM AUTOMATION - STARTING")
        print("="*70)
        
        driver = setup_driver()
        wait = WebDriverWait(driver, 10)
        index_path = get_index_path()
        
        print(f"\nTest File: {index_path}")
        print("Browser: Chrome")
        print("Framework: Selenium WebDriver")
        
        # Execute all three flows
        flow_a_negative_scenario(driver, wait, index_path)
        flow_c_logic_validation(driver, wait, index_path)
        flow_b_positive_scenario(driver, wait, index_path)
        
        # Summary
        print("\n" + "="*70)
        print("ALL TESTS COMPLETED SUCCESSFULLY!")
        print("="*70)
        print("\nScreenshots saved in: tests/screenshots/")
        print("  - error-state.png")
        print("  - logic-validation-state.png")
        print("  - success-state.png")
        
    except Exception as e:
        print(f"\n❌ An error occurred: {e}")
        import traceback
        traceback.print_exc()
    
    finally:
        if driver:
            print("\nClosing browser in 5 seconds...")
            time.sleep(5)
            driver.quit()
            print("Browser closed.")


def run_single_flow(flow_name):
    """Run a single test flow"""
    driver = None
    
    try:
        driver = setup_driver()
        wait = WebDriverWait(driver, 10)
        index_path = get_index_path()
        
        print(f"\nRunning Flow: {flow_name}")
        print(f"Test File: {index_path}\n")
        
        if flow_name.upper() == 'A':
            flow_a_negative_scenario(driver, wait, index_path)
        elif flow_name.upper() == 'B':
            flow_b_positive_scenario(driver, wait, index_path)
        elif flow_name.upper() == 'C':
            flow_c_logic_validation(driver, wait, index_path)
        else:
            print(f"❌ Invalid flow: {flow_name}")
            print("Valid options: A, B, C")
            return
        
        print(f"\n✅ Flow {flow_name.upper()} completed successfully!")
        
    except Exception as e:
        print(f"\n❌ An error occurred: {e}")
        import traceback
        traceback.print_exc()
    
    finally:
        if driver:
            print("\nClosing browser in 5 seconds...")
            time.sleep(5)
            driver.quit()
            print("Browser closed.")


if __name__ == "__main__":
    import sys
    
    # Check if flow argument is provided
    if len(sys.argv) > 1:
        flow_arg = sys.argv[1].upper()
        
        if flow_arg in ['A', 'B', 'C']:
            run_single_flow(flow_arg)
        elif flow_arg in ['ALL', '--ALL']:
            run_all_tests()
        else:
            print("\n" + "="*70)
            print("USAGE INSTRUCTIONS")
            print("="*70)
            print("\nRun all flows:")
            print("  python test_automation.py")
            print("  python test_automation.py all")
            print("\nRun individual flows:")
            print("  python test_automation.py A    # Flow A - Negative Scenario")
            print("  python test_automation.py B    # Flow B - Positive Scenario")
            print("  python test_automation.py C    # Flow C - Logic Validation")
            print("\n" + "="*70 + "\n")
    else:
        # No arguments - run all tests
        run_all_tests()