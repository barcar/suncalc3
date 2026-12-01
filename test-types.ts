import SunCalc = require('./suncalc');
import { getPosition, ISunTimeNames } from './suncalc';

const position: number = SunCalc.getPosition(new Date(), 51, 0).altitude;
const namedPosition: number = getPosition(new Date(), 51, 0).altitude;
const time: ISunTimeNames = { angle: 1, riseName: 'rise', setName: 'set', risePos: 1 };
const originalPosition: number | undefined = SunCalc.getSunTimes(new Date(), 51, 0).sunriseStart.nameOrg;
const moonrise: Date | number = SunCalc.getMoonTimes(new Date(), 51, 0).rise;
SunCalc.times.push(time);
SunCalc.times.push({ angle: 1, riseName: 'rise', setName: 'set', risePos: 1 });
void position;
void namedPosition;
void originalPosition;
void moonrise;
