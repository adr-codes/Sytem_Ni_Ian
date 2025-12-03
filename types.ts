export enum SecurityType {
  OPEN = 'Open',
  WEP = 'WEP',
  WPA2 = 'WPA2',
  WPA3 = 'WPA3',
}

export interface WifiNetwork {
  ssid: string;
  bssid: string;
  signalStrength: number; // 0-100
  security: SecurityType;
  channel: number;
  frequency: string; // 2.4GHz / 5GHz
}

export interface ConnectedDevice {
  id: string;
  ip: string;
  mac: string;
  name: string;
  manufacturer: string;
  type: 'mobile' | 'desktop' | 'iot' | 'unknown';
  status: 'safe' | 'suspicious' | 'unknown';
}

export interface SpeedTestResult {
  ping: number;
  download: number;
  upload: number;
}

export type ViewState = 'dashboard' | 'wifi' | 'devices' | 'tools' | 'security';
