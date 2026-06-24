# Housing ML API

## Overview
The Housing ML API is a Python-based application designed to provide machine learning functionalities related to housing data. It includes logging capabilities to monitor application behavior and performance.

## Installation
To set up the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd housing-ml-api
   ```

3. Install the required packages:
   ```
   pip install -r requirements.txt
   ```

## Usage
To run the application, execute the following command:
```
python -m app
```

## Logging
The application uses a logging module to track events. The logger is configured to log messages at the INFO level and above, with timestamps and severity levels included in the log output.

## Testing
Unit tests for the logger functionality can be found in the `tests/test_logger.py` file. To run the tests, use:
```
pytest tests
```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.