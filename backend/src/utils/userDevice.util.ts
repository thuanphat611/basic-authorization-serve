import { UAParser } from 'ua-parser-js';

export interface DeviceInfo {
  deviceName?: string;
  deviceOs?: string;
  browser?: string;
}

export const getDeviceInfo = (userAgent?: string): DeviceInfo => {
  const parser = new UAParser(userAgent);

  const device = parser.getDevice();
  const os = parser.getOS();
  const browser = parser.getBrowser();

  const deviceName =
    device.vendor && device.model
      ? `${device.vendor} ${device.model}`
      : (device.type ?? 'Unknown Device');

  const deviceOs = os.name ? `${os.name}${os.version ? ` ${os.version}` : ''}` : undefined;

  const browserName = browser.name
    ? `${browser.name}${browser.version ? ` ${browser.version}` : ''}`
    : undefined;

  return {
    deviceName,
    deviceOs,
    browser: browserName,
  };
};
