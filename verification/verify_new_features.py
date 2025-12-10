from playwright.sync_api import sync_playwright

def verify_features():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            print("Navigating to Dashboard...")
            page.goto("http://localhost:3000")
            page.wait_for_load_state("networkidle")

            # 1. Verify Dark Mode Toggle
            print("Verifying Dark Mode Toggle...")
            # Initially likely dark or light based on system, but let's toggle it
            # Find the toggle button - it's the 2nd button in the right group (Sidebar toggle is left, then title, then right group: Dark, Lang, Notif, Help)
            # Or use SVG path or class logic.
            # Button 1: Sidebar Toggle
            # Group right:
            # Button 2: Theme Toggle
            # Button 3: Lang Toggle

            # Take initial screenshot
            page.screenshot(path="verification/1_initial.png")

            # Click Theme Toggle
            buttons = page.locator("header button")
            # header buttons: Sidebar, Theme, Lang, Notif, Help
            # The lang toggle is actually a div wrapping a button if I recall structure correctly, let's check
            # structure:
            # left: button(sidebar)
            # right: button(theme), button(lang), button(notif), button(help)
            # So index 1 should be theme

            theme_btn = buttons.nth(1)
            theme_btn.click()
            page.wait_for_timeout(500) # Wait for transition
            page.screenshot(path="verification/2_toggled_theme.png")

            # 2. Verify Language Switch
            print("Verifying Language Switch...")
            # Click Lang Toggle (index 2)
            lang_btn = buttons.nth(2)
            lang_btn.click()
            page.wait_for_timeout(500)
            page.screenshot(path="verification/3_toggled_lang.png")

            # 3. Verify Sidebar Collapse
            print("Verifying Sidebar Collapse...")
            # Click Sidebar Toggle (index 0)
            sidebar_btn = buttons.nth(0)
            sidebar_btn.click()
            page.wait_for_timeout(500) # Wait for transition
            page.screenshot(path="verification/4_collapsed_sidebar.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_features()
