class Logger {
  static info(message, data = null) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] INFO: ${message}`);
    if (data) {
      console.log(`[${timestamp}] DATA:`, JSON.stringify(data, null, 2));
    }
  }

  static error(message, error = null) {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] ERROR: ${message}`);
    if (error) {
      console.error(`[${timestamp}] STACK:`, error.stack || error);
    }
  }

  static warn(message, data = null) {
    const timestamp = new Date().toISOString();
    console.warn(`[${timestamp}] WARN: ${message}`);
    if (data) {
      console.warn(`[${timestamp}] DATA:`, JSON.stringify(data, null, 2));
    }
  }

  static debug(message, data = null) {
    if (process.env.NODE_ENV === 'development') {
      const timestamp = new Date().toISOString();
      console.debug(`[${timestamp}] DEBUG: ${message}`);
      if (data) {
        console.debug(`[${timestamp}] DATA:`, JSON.stringify(data, null, 2));
      }
    }
  }
}

module.exports = Logger;