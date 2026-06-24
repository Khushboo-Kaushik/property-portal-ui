import logging
import pytest
from app.logger import logger

def test_logger_info(caplog):
    with caplog.at_level(logging.INFO):
        logger.info("This is an info message.")
    assert "This is an info message." in caplog.text

def test_logger_warning(caplog):
    with caplog.at_level(logging.WARNING):
        logger.warning("This is a warning message.")
    assert "This is a warning message." in caplog.text

def test_logger_error(caplog):
    with caplog.at_level(logging.ERROR):
        logger.error("This is an error message.")
    assert "This is an error message." in caplog.text