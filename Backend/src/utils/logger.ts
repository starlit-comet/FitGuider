const info = (message: string, ...args: any[]) => {
  console.log(`[INFO] ${new Date().toISOString()} - ${message}`, ...args);
};

const error = (message: string, ...args: any[]) => {
  console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, ...args);
};

export default { info, error };
// write into log files

// get request to get all users emailid and name