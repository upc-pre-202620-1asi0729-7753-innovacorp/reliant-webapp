import {AlertSeverityThreshold, FlowUnit, PressureUnit, TemperatureUnit} from '../domain/model/user-preferences.entity';

export interface UserPreferencesResource {
  userId: number;
  temperatureUnit: TemperatureUnit;
  pressureUnit: PressureUnit;
  flowUnit: FlowUnit;
  alertsInApp: boolean;
  alertsByEmail: boolean;
  minimumAlertSeverity: AlertSeverityThreshold;
  persisted: boolean;
}

export interface UpdateUserPreferencesRequest {
  temperatureUnit: TemperatureUnit;
  pressureUnit: PressureUnit;
  flowUnit: FlowUnit;
  alertsInApp: boolean;
  alertsByEmail: boolean;
  minimumAlertSeverity: AlertSeverityThreshold;
}
