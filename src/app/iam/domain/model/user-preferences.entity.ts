export type TemperatureUnit = 'CELSIUS' | 'FAHRENHEIT';
export type PressureUnit = 'BAR' | 'PSI';
export type FlowUnit = 'LPM' | 'SCFH';
export type AlertSeverityThreshold = 'WARNING' | 'CRITICAL';

/** Measurement units and alert channels of the signed-in user (US33, US58). */
export class UserPreferences {
  userId: number;
  temperatureUnit: TemperatureUnit;
  pressureUnit: PressureUnit;
  flowUnit: FlowUnit;
  alertsInApp: boolean;
  alertsByEmail: boolean;
  minimumAlertSeverity: AlertSeverityThreshold;
  persisted: boolean;

  constructor(props: {
    userId: number; temperatureUnit: TemperatureUnit; pressureUnit: PressureUnit; flowUnit: FlowUnit;
    alertsInApp: boolean; alertsByEmail: boolean; minimumAlertSeverity: AlertSeverityThreshold; persisted: boolean;
  }) {
    this.userId = props.userId;
    this.temperatureUnit = props.temperatureUnit;
    this.pressureUnit = props.pressureUnit;
    this.flowUnit = props.flowUnit;
    this.alertsInApp = props.alertsInApp;
    this.alertsByEmail = props.alertsByEmail;
    this.minimumAlertSeverity = props.minimumAlertSeverity;
    this.persisted = props.persisted;
  }

  static defaults(userId: number): UserPreferences {
    return new UserPreferences({userId, temperatureUnit: 'CELSIUS', pressureUnit: 'BAR', flowUnit: 'LPM', alertsInApp: true, alertsByEmail: false,
      minimumAlertSeverity: 'WARNING', persisted: false});
  }
}
