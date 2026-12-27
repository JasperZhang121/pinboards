// 日期使用 YYYY-MM-DD，时区使用 IANA 名称
const CONFIG = {
  general: { locale: 'en-GB', timezone: 'Asia/Shanghai', weekStartsOn: 1 },
  titles: { notes:'Notes', chapters:'Chapters', events:'Upcoming', worldClock:'Elsewhere', progress:'Progress' },
  modules: { calendar:true, weather:true, progress:true, gallery:true, notes:true, chapters:true, events:true, worldClock:true },
  progress: ['month','quarter','year'],
  // end 当日仍显示，次日隐藏
  chapters: [
    {title:'Fitness · Phase I', start:'2026-08-24', end:'2027-02-01'},
    {title:'Driving', start:'2026-10-01'},
    {title:'Capital Markets', start:'2026-11-25'},
    {title:'Strength & Tennis', start:'2027-02-01'}
  ],
  maxEvents: 4,
  events: [
    {title:'Annual Checkup', date:'2026-12-31'},
    {title:'New Year', date:'2027-01-01', annual:true},
    {title:'Fitness · Phase II', date:'2027-02-01'},
    {title:'First day of spring', date:'2027-02-04'}
  ],
  // 仅首次使用时显示，可清空
  initialNote: '# Weekend\n- Saturday 14:00 练车\n- Sunday 去一趟宜家\n\n# Reading list\nThe Design of Everyday Things',
  cities: [
    {name:'Beijing', zone:'Asia/Shanghai'},
    {name:'Canberra', zone:'Australia/Sydney'},
    {name:'London', zone:'Europe/London'},
    {name:'New York', zone:'America/New_York'}
  ],
  weather: {latitude:39.9042, longitude:116.4074, refreshMinutes:60},
  // daily 或 weekly，position 同 CSS object-position
  photography: {rotation:'daily', images:[
    {file:'assets/photography/001.jpg', title:'Porsche 911', caption:'Alpine dusk', position:'50% 55%'},
    {file:'assets/photography/002.jpg', title:'Mountain pass', caption:'Last light'}
  ]}
}
