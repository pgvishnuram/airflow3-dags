#!/usr/bin/env python3
"""
Test case for test.py module.
"""

import unittest
from io import StringIO
import sys
from test import main


class TestGreetingProgram(unittest.TestCase):
    """Test cases for the greeting program."""

    def setUp(self):
        """Capture stdout for each test."""
        self.captured_output = StringIO()
        self.original_stdout = sys.stdout
        sys.stdout = self.captured_output

    def tearDown(self):
        """Restore stdout after each test."""
        sys.stdout = self.original_stdout

    def _get_output(self):
        """Get the captured output."""
        return self.captured_output.getvalue()

    def test_main_runs_without_error(self):
        """Test that main() executes without raising an exception."""
        try:
            main()
        except Exception as e:
            self.fail(f"main() raised {type(e).__name__} unexpectedly: {e}")

    def test_main_produces_output(self):
        """Test that main() produces output to stdout."""
        main()
        output = self._get_output()
        self.assertGreater(len(output), 0, "main() should produce output")

    def test_main_contains_greeting(self):
        """Test that output contains the greeting message."""
        main()
        output = self._get_output()
        self.assertIn("HELLO, WORLD!", output)

    def test_main_contains_meaning_of_life(self):
        """Test that output contains the meaning of life (42)."""
        main()
        output = self._get_output()
        self.assertIn("42", output)


if __name__ == "__main__":
    unittest.main()
