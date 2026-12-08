/* ============================================================
   SWUFE 落地 30 天 — 内容即数据
   所有内容中英双语; 改这个文件即可维护全部产品内容
   ============================================================ */
window.DATA = {

version: '2.0.0',

/* ---------------- 界面文案 ---------------- */
i18n: {
  en: {
    'lang.title': 'Your first 30 days at SWUFE',
    'lang.sub': 'A step-by-step kit for new international students at Liulin Campus. No one to ask, nothing to miss.',
    'lang.en': 'English',
    'lang.enSub': 'Continue in English',
    'lang.zh': '中文',
    'lang.zhSub': '继续使用中文',

    'login.title': 'Let\'s set up your plan',
    'login.sub': 'Sign in with your invite code. Your checklist progress is saved to your account.',
    'login.nick': 'What should we call you? (optional)',
    'login.nickPh': 'e.g. Amina',
    'login.landing': 'When do you land in Chengdu?',
    'login.landingHint': 'We count deadlines from this day. You can change it later.',
    'login.start': 'Start my 30 days',
    'login.guest': 'Skip — just browse',
    'login.note': 'We store only your account, country, language and checklist progress. No passport number, no ad tracking.',
    'login.back': 'Back',

    'nav.tasks': 'Plan',
    'nav.map': 'Map',
    'nav.ask': 'Ask',
    'nav.me': 'Me',

    'tasks.today': 'Do this first',
    'tasks.todaySub': 'One thing at a time. The rest unlocks itself.',
    'tasks.open': 'Open',
    'tasks.title': 'My 30 days',
    'tasks.progress': '{done} of {total} done',
    'tasks.secToday': 'Ready now',
    'tasks.secLocked': 'Locked — finish prerequisites first',
    'tasks.secDone': 'Done',
    'tasks.secLater': 'Later',
    'tasks.empty': 'Nothing here yet.',
    'tasks.emptyAll': 'All done. You are free.',
    'tasks.lockedBy': 'Needs: {list}',
    'tasks.steps': '{done}/{total} steps',
    'tasks.dueIn': 'Due in {n} days',
    'tasks.dueToday': 'Due today',
    'tasks.dueTomorrow': 'Due tomorrow',
    'tasks.overdue': 'Overdue by {n} days',
    'tasks.noDue': 'No deadline',
    'tasks.markDone': 'Mark as done',
    'tasks.reopen': 'Mark as not done',
    'tasks.openTask': 'Open',
    'tasks.tomorrowHint': 'Deadline: {date}',
    'tasks.custom': 'Add your own task',
    'tasks.customPh': 'What do you need to do?',

    'detail.steps': 'Steps',
    'detail.where': 'Where',
    'detail.bring': 'Bring',
    'detail.confirm': 'You are done when',
    'detail.place': 'Open on map',
    'detail.card': 'Show staff (Chinese)',
    'detail.source': 'Source',
    'detail.discrepancy': 'The official documents disagree here',
    'detail.discrepancySub': 'We show both versions. Confirm with Office 206 before you travel.',
    'detail.applies': 'Who this applies to',
    'detail.contact': 'Who to contact',
    'detail.call': 'Call',
    'detail.locked': 'Unlocks after: {list}',
    'detail.guardTitle': 'We do not answer this one ourselves',
    'detail.guardSub': 'For visas, residence permits, medical results, mental health and safety, we only give you the official channel and a human to call.',
    'detail.official': 'Official channels',
    'detail.officialNote': 'Links open the official site. If a link fails, call the number below.',
    'detail.pending': 'Contact being verified',
    'detail.markStep': 'Tap a step to tick it',
    'detail.updated': 'Last checked {date}',

    'map.title': 'Liulin Campus',
    'map.sub': 'Tap a pin for directions, hours and the Chinese phrase to show staff.',
    'map.legendTask': 'Needs action',
    'map.legendPlace': 'Place',
    'map.legendSensitive': 'Official channel only',
    'map.legendDone': 'Done',
    'map.ontheway': '{n} tasks here',
    'map.hours': 'Hours',
    'map.phone': 'Phone',
    'map.tips': 'Good to know',
    'map.tasks': 'Tasks here',
    'map.nav': 'Open in Maps',
    'map.card': 'Show staff (Chinese)',
    'map.offcampus': 'Off campus',
    'map.wall': 'Notes from other students',
    'map.wallEmpty': 'No notes yet.',
    'map.wallNote': 'Notes are stored on this phone only.',
    'map.addNote': 'Leave a note',
    'map.notePh': 'Something useful for the next person…',
    'map.post': 'Post',
    'map.imageFail': 'Map image not found — showing the place list instead.',

    'ask.title': 'Ask anything',
    'ask.sub': 'Answers come from the SWUFE newcomer knowledge base, with the source attached.',
    'ask.ph': 'e.g. where do I get a SIM card?',
    'ask.send': 'Ask',
    'ask.you': 'You',
    'ask.source': 'Source',
    'ask.noMatch': 'I do not have a reliable answer for that',
    'ask.noMatchSub': 'I would rather say so than guess. Try one of these, or contact your counselor.',
    'ask.suggest': 'Try asking',
    'ask.local': 'Offline knowledge base — no network needed',
    'ask.guard': 'Protected topic',
    'ask.contact': 'Who to contact',
    'ask.related': 'Related',
    'ask.more': 'More like this',
    'ask.verify': 'To be confirmed',

    'card.title': 'Show this to staff',
    'card.close': 'Close',
    'card.speak': 'Read aloud',
    'card.hint': 'Hold your phone up. Point at the line if they look confused.',

    'me.title': 'Me',
    'me.landing': 'Landing date',
    'me.reg': 'Registration day',
    'me.lang': 'Language',
    'me.progress': 'Progress',
    'me.data': 'Data',
    'me.reset': 'Clear local preferences',
    'me.resetConfirm': 'This clears dates, progress and chat in this browser. Continue?',
    'me.about': 'About this kit',
    'me.aboutText': 'Student self-service with source materials uploaded by counselors.',
    'me.notCollect': 'Dates, checklist progress and chat are saved in this browser.',
    'me.version': 'Content version',
    'me.updated': 'Version updated',
    'me.notSet': 'Not set',
    'me.setDate': 'Set',

    'common.cancel': 'Cancel',
    'common.ok': 'OK',
    'common.done': 'Done',
    'common.back': 'Back',
    'common.days': 'days',
    'common.day': 'day',
    'common.today': 'Today',
    'common.call': 'Call',
    'common.min': 'min',
    'common.you': 'You',
    'common.step': 'Step',
    'common.of': 'of',
    'common.why': 'Why this order',
  },

  zh: {
    'lang.title': '你在西财的前 30 天',
    'lang.sub': '柳林校区留学生自助服务包。不用追着人问,也不会漏掉任何一件事。',
    'lang.en': 'English',
    'lang.enSub': 'Continue in English',
    'lang.zh': '中文',
    'lang.zhSub': '继续使用中文',

    'login.title': '先把你的路线定下来',
    'login.sub': '使用邀请码登录;清单进度保存在你的账号里。',
    'login.nick': '怎么称呼你?(可不填)',
    'login.nickPh': '例如:Amina',
    'login.landing': '你哪天落地成都?',
    'login.landingHint': '所有截止日从这一天开始算,之后可以改。',
    'login.start': '开始我的 30 天',
    'login.guest': '先随便看看',
    'login.note': '日期、办理进度和聊天保存在当前浏览器中。',
    'login.back': '返回',

    'nav.tasks': '清单',
    'nav.map': '地图',
    'nav.ask': '问答',
    'nav.me': '我的',

    'tasks.today': '今天先做这件事',
    'tasks.todaySub': '一次只做一件。做完,后面的会自己解锁。',
    'tasks.open': '去办理',
    'tasks.title': '我的 30 天',
    'tasks.progress': '已完成 {done} / {total}',
    'tasks.secToday': '现在可办',
    'tasks.secLocked': '待解锁 — 先完成前置事项',
    'tasks.secDone': '已完成',
    'tasks.secLater': '稍后',
    'tasks.empty': '这里还没有内容。',
    'tasks.emptyAll': '全部完成,你自由了。',
    'tasks.lockedBy': '需要先完成:{list}',
    'tasks.steps': '{done}/{total} 步',
    'tasks.dueIn': '还有 {n} 天',
    'tasks.dueToday': '今天截止',
    'tasks.dueTomorrow': '明天截止',
    'tasks.overdue': '已逾期 {n} 天',
    'tasks.noDue': '无固定期限',
    'tasks.markDone': '标记为已完成',
    'tasks.reopen': '撤销完成',
    'tasks.openTask': '查看',
    'tasks.tomorrowHint': '截止:{date}',
    'tasks.custom': '自己加一件事',
    'tasks.customPh': '你要办什么?',

    'detail.steps': '办理步骤',
    'detail.where': '地点',
    'detail.bring': '带什么',
    'detail.confirm': '办成标志',
    'detail.place': '在地图上看',
    'detail.card': '给工作人员看(中文)',
    'detail.source': '内容来源',
    'detail.discrepancy': '官方文件在这里说法不一致',
    'detail.discrepancySub': '两个版本都列出来。出发前先跟 206 办公室确认。',
    'detail.applies': '适用对象',
    'detail.contact': '该找谁',
    'detail.call': '拨打',
    'detail.locked': '完成这些后解锁:{list}',
    'detail.guardTitle': '这件事我们不替你回答',
    'detail.guardSub': '签证、居留许可、体检结论、心理健康和安全应急,我们只给官方入口和该联系的人。',
    'detail.official': '官方入口',
    'detail.officialNote': '链接打开的是官方网站。打不开就打下面这个电话。',
    'detail.pending': '联系人待核实',
    'detail.markStep': '点一下步骤即可打勾',
    'detail.updated': '最近核实:{date}',

    'map.title': '柳林校区',
    'map.sub': '点一个标记,看怎么走、几点开门、以及要给工作人员看的中文。',
    'map.legendTask': '需要办理',
    'map.legendPlace': '普通地点',
    'map.legendSensitive': '只走官方渠道',
    'map.legendDone': '已完成',
    'map.ontheway': '此地有 {n} 项任务',
    'map.hours': '开放时间',
    'map.phone': '电话',
    'map.tips': '实用提示',
    'map.tasks': '这里的任务',
    'map.nav': '在地图中打开',
    'map.card': '给工作人员看(中文)',
    'map.offcampus': '校外',
    'map.wall': '同学们留的话',
    'map.wallEmpty': '还没有留言。',
    'map.wallNote': '留言只保存在这台手机上。',
    'map.addNote': '留一句',
    'map.notePh': '写点对下一个人有用的…',
    'map.post': '发布',
    'map.imageFail': '地图图片没有加载出来,已切换为地点列表。',

    'ask.title': '随便问',
    'ask.sub': '答案来自西财新生知识库,每一条都附出处。',
    'ask.ph': '例如:手机卡去哪里办?',
    'ask.send': '提问',
    'ask.you': '你',
    'ask.source': '出处',
    'ask.noMatch': '这个我没有可靠答案',
    'ask.noMatchSub': '与其猜,不如直说。试试下面这些问题,或者直接找辅导员。',
    'ask.suggest': '可以这样问',
    'ask.local': '从辅导员上传的资料中查找答案',
    'ask.guard': '受保护话题',
    'ask.contact': '该联系谁',
    'ask.related': '相关内容',
    'ask.more': '相关问题',
    'ask.verify': '待核实',

    'card.title': '请给对方看这一屏',
    'card.close': '关闭',
    'card.speak': '朗读',
    'card.hint': '把手机举起来。对方看不懂就指一下这句话。',

    'me.title': '我的',
    'me.landing': '落地日期',
    'me.reg': '报到注册日',
    'me.lang': '语言',
    'me.progress': '我的进度',
    'me.data': '数据',
    'me.reset': '清除本机偏好',
    'me.resetConfirm': '这会清除本机的日期、进度和聊天。确定吗?',
    'me.about': '关于这个服务包',
    'me.aboutText': '学生免登录使用，辅导员上传资料。提问后查看对应的原文和操作图。',
    'me.notCollect': '日期、办理进度和聊天保存在当前浏览器中。',
    'me.version': '内容版本',
    'me.updated': '版本更新',
    'me.notSet': '未设置',
    'me.setDate': '设置',

    'common.cancel': '取消',
    'common.ok': '确定',
    'common.done': '完成',
    'common.back': '返回',
    'common.days': '天',
    'common.day': '天',
    'common.today': '今天',
    'common.call': '拨打',
    'common.min': '分钟',
    'common.you': '你',
    'common.step': '第',
    'common.of': '/',
    'common.why': '为什么是这个顺序',
  }
},

/* ---------------- 地点 ---------------- */
/* coords 为百分比, 相对 map.png; 校外地点 coords = null */
places: [
  {
    id:'northGate', campus:'liulin', coords:{x:46,y:14}, category:'gate',
    name:{zh:'北门', en:'North Gate'},
    hours:{zh:'全天开放', en:'Open 24 hours'},
    tips:[
      {zh:'柳台大道东段一侧。打车定位"西南财经大学柳林校区北门"最准。', en:'On Liutai Avenue East. The most reliable taxi drop-off point for Liulin Campus.'}
    ],
    taskIds:[]
  },
  {
    id:'eastGate', campus:'liulin', coords:{x:92.5,y:62}, category:'gate',
    name:{zh:'东门', en:'East Gate'},
    hours:{zh:'全天开放', en:'Open 24 hours'},
    tips:[
      {zh:'报到注册当天,学院的"第 7 步"就在这里办。别直接回光华,先来东门。', en:'On registration day, step 7 (department check-in) happens here. Do not go back to Guanghua before this.'},
      {zh:'离地铁 4 号线杨柳河站 D 口最近。', en:'Closest to Line 4 Yangliuhe Station Exit D.'}
    ],
    taskIds:['registration']
  },
  {
    id:'westGate', campus:'liulin', coords:{x:11.5,y:67.5}, category:'gate',
    name:{zh:'西门', en:'West Gate'},
    hours:{zh:'全天开放', en:'Open 24 hours'},
    tips:[
      {zh:'学府路一侧,离慎思园宿舍最近。', en:'On Xuefu Road; closest gate to Shensi dormitory.'}
    ],
    taskIds:[]
  },
  {
    id:'southGate', campus:'liulin', coords:{x:50.5,y:87}, category:'gate',
    name:{zh:'南门', en:'South Gate'},
    hours:{zh:'全天开放', en:'Open 24 hours'},
    tips:[
      {zh:'正对地铁 4 号线万盛站 C 口,出站步行约 5 分钟。', en:'Faces Line 4 Wansheng Station Exit C; about a 5-minute walk.'}
    ],
    taskIds:[]
  },
  {
    id:'library', campus:'liulin', coords:{x:48.7,y:46}, category:'study',
    name:{zh:'图书馆', en:'Library'},
    hours:{zh:'以馆内公告为准', en:'See posted hours at the entrance'},
    tips:[
      {zh:'首次入馆需激活借阅权限,带学生证或校园卡。', en:'Activate borrowing on your first visit; bring your student card.'}
    ],
    taskIds:['library']
  },
  {
    id:'hospital', campus:'liulin', coords:{x:63.3,y:83.2}, category:'health',
    name:{zh:'校医院', en:'Campus Clinic'},
    hours:{zh:'门诊时间以院内公告为准', en:'See posted clinic hours'},
    tips:[
      {zh:'普通门诊先挂号再就诊。急诊直接去,不要等。', en:'Book first for regular visits. For emergencies, go straight in — do not wait.'},
      {zh:'校医院不等于体检中心。留学生体检在桐梓林北路 1 号,不在校内。', en:'The campus clinic is NOT the medical exam center. The exam is off campus at No.1 Tongzilin North Road.'}
    ],
    taskIds:['clinic']
  },
  {
    id:'canteen1', campus:'liulin', coords:{x:18.9,y:48.8}, category:'food',
    name:{zh:'一食堂', en:'Canteen No.1 (Yisu)'},
    hours:{zh:'早 / 中 / 晚三餐时段', en:'Breakfast, lunch and dinner periods'},
    tips:[
      {zh:'靠近慎思园,是宿舍区最近的大食堂。', en:'Closest large canteen to the dormitories.'}
    ],
    taskIds:['canteen']
  },
  {
    id:'canteen2', campus:'liulin', coords:{x:90.6,y:66.8}, category:'food',
    name:{zh:'五谷食堂', en:'Wugu Canteen'},
    hours:{zh:'早 / 中 / 晚三餐时段', en:'Breakfast, lunch and dinner periods'},
    tips:[
      {zh:'靠近东门和体育馆。', en:'Near the East Gate and the gym.'}
    ],
    taskIds:[]
  },
  {
    id:'gym', campus:'liulin', coords:{x:85,y:73.6}, category:'sport',
    name:{zh:'体育馆', en:'Liulin Gym'},
    hours:{zh:'以场馆公告为准', en:'See posted hours'},
    taskIds:[]
  },
  {
    id:'pool', campus:'liulin', coords:{x:72.8,y:80.8}, category:'sport',
    name:{zh:'游泳馆', en:'Swimming Pool'},
    hours:{zh:'以场馆公告为准', en:'See posted hours'},
    taskIds:[]
  },
  {
    id:'dorm', campus:'liulin', coords:{x:25.6,y:69.2}, category:'housing',
    name:{zh:'慎思园宿舍', en:'Shensi Dormitory'},
    hours:{zh:'门禁以宿管通知为准', en:'Curfew per dorm notice'},
    tips:[
      {zh:'入住需先完成宿舍预订和缴费,否则前台查不到你的房间。', en:'Reserve and pay before check-in, otherwise the front desk cannot find your room.'},
      {zh:'进楼需刷脸或刷卡,门禁照片要提前上传。', en:'Access is by face or card. Upload your photo first.'}
    ],
    taskIds:['dormCheckin']
  },
  {
    id:'sac', campus:'liulin', coords:{x:67.2,y:68.8}, category:'service',
    name:{zh:'学生活动中心', en:'Student Activity Center'},
    hours:{zh:'以中心公告为准', en:'See posted hours'},
    tips:[
      {zh:'社团招新、活动报名多在这里。', en:'Club fairs and event sign-ups happen here.'}
    ],
    taskIds:[]
  },

  /* ---- 校外 / 其他校区 ---- */
  {
    id:'guanghuaReg', campus:'guanghua', coords:null, category:'official',
    name:{zh:'光华校区 · 报到注册大厅', en:'Guanghua Campus · Registration Hall'},
    hours:{zh:'报到日 8:30 开始(以现场通知为准)', en:'From 8:30 on registration day (confirm on site)'},
    tips:[
      {zh:'第 1–6 项在光华校区办理,教室号 202–206。', en:'Steps 1–6 are at Guanghua, rooms 202–206.'},
      {zh:'手机卡和移动支付在第 301、302 教室现场办理。', en:'SIM cards and mobile payment are issued on site in rooms 301 & 302.'},
      {zh:'当天还要去一趟柳林东门(第 7 项),再回光华博学二舍 206(第 8 项)。', en:'You must also go to Liulin East Gate (step 7), then back to Guanghua Boxue Dorm 2, room 206 (step 8).'}
    ],
    taskIds:['registration','sim','payment']
  },
  {
    id:'office206', campus:'guanghua', coords:null, category:'official',
    name:{zh:'国际学生办公室 · 博学二舍 206', en:'International Students Office · Boxue Dorm 2, Rm 206'},
    hours:{zh:'周一至周五办公时间', en:'Weekday office hours'},
    phone:'028-8735 3263',
    tips:[
      {zh:'签证、居留许可、报到材料有疑问,先找这里。', en:'First stop for visa, residence permit and registration document questions.'},
      {zh:'注意:报到单里还有一个"206 教室",在西区教学楼二楼,和这个 206 办公室不是同一个地方。', en:'Note: the check-in form also mentions a "Room 206 classroom" on the 2nd floor of the West Teaching Building — that is a different place.'}
    ],
    taskIds:['registration','residence']
  },
  {
    id:'medicalCenter', campus:'offcampus', coords:null, category:'health',
    name:{zh:'四川国际旅行卫生保健中心', en:'Sichuan International Travel Health Care Center'},
    hours:{zh:'工作日上午(两个版本:8:00–10:30 / 8:30–11:30,建议 8:00 到)', en:'Weekday mornings (sources conflict: 8:00–10:30 vs 8:30–11:30 — arrive at 8:00)'},
    tips:[
      {zh:'地址:成都市武侯区桐梓林北路 1 号。', en:'Address: No.1 Tongzilin North Road, Wuhou District, Chengdu.'},
      {zh:'带护照、照片、现金或可用的支付方式。', en:'Bring your passport, photos and a working payment method.'},
      {zh:'这是出入境体检,不是校医院门诊。', en:'This is the immigration medical exam, not a clinic visit.'}
    ],
    taskIds:['medical']
  },
  {
    id:'psb', campus:'offcampus', coords:null, category:'official',
    name:{zh:'青羊区公安分局 · 出入境接待大厅', en:'Qingyang District PSB · Exit-Entry Hall'},
    hours:{zh:'工作日办公时间', en:'Weekday office hours'},
    phone:'028-81477251',
    tips:[
      {zh:'居留许可相关业务,先电话确认材料再跑一趟。', en:'Call before you go to confirm documents for residence permit matters.'}
    ],
    taskIds:['police','residence']
  },
  {
    id:'parcelPoint', campus:'offcampus', coords:null, category:'service',
    name:{zh:'校园快递服务点', en:'Campus Parcel Point'},
    hours:{zh:'以短信通知的取件时间为准', en:'Per the pickup window in your SMS'},
    tips:[
      {zh:'取件点在东门 / 北门一带,具体位置以短信里的驿站名为准。', en:'Pickup points are around the East and North Gates; use the station name in your SMS.'},
      {zh:'地址格式:四川省成都市温江区柳台大道 555 号 西南财经大学柳林校区 + 宿舍楼栋 + 手机号。', en:'Address format: 555 Liutai Ave East, Wenjiang District, Chengdu — SWUFE Liulin Campus, dorm building, phone number.'}
    ],
    taskIds:['parcel']
  }
],

/* ---------------- 任务 ---------------- */
tasks: [
  /* ---- 到校前 ---- */
  {
    id:'uuid', phase:'pre',
    title:{zh:'激活学生账号', en:'Activate your student account'},
    aliases:['account','student id','学号','账号','登陆','登录','portal','激活'],
    summary:{zh:'拿到学号和初始密码,后面所有线上事务都要用它登录。', en:'Get your student ID and first password. Everything online depends on it.'},
    requires:[], placeIds:[], kbIds:['kb-uuid'],
    importance:3, urgency:3,
    deadline:{from:'registration', days:-3},
    steps:[
      {text:{zh:'打开学校给的新生账号注册页,输入护照号码和姓名(与录取通知书一致)。', en:'Open the student account registration page and enter your passport number and name exactly as on your admission letter.'}},
      {text:{zh:'设置密码,并绑定一个你能收到验证码的邮箱。', en:'Set a password and bind an email you can actually receive codes on.'}},
      {text:{zh:'用学号登录一次门户,确认能进。', en:'Log in to the portal once with your student ID to confirm it works.'}, confirm:{zh:'能登录门户,看到自己的个人信息。', en:'You can log in and see your own profile.'}}
    ],
    source:{doc:'Student Account Registration Guide for 2026 SWUFE International Students', page:1, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'info', phase:'pre',
    title:{zh:'完善个人信息', en:'Complete your personal profile'},
    aliases:['profile','information','资料','信息','completing info'],
    summary:{zh:'在门户里补齐联系方式、紧急联系人、住宿信息。', en:'Fill in contact details, emergency contact and housing in the portal.'},
    requires:['uuid'], placeIds:[], kbIds:['kb-info'],
    importance:2, urgency:2,
    deadline:{from:'registration', days:-2},
    steps:[
      {text:{zh:'登录门户 → 个人信息 → 补全手机号、邮箱、紧急联系人。', en:'Portal → Profile → fill in phone, email and emergency contact.'}},
      {text:{zh:'确认宿舍楼栋和房间号与学生证信息一致。', en:'Make sure the dorm building and room match your student record.'}},
      {text:{zh:'保存后截图留存。', en:'Save and take a screenshot.'}, confirm:{zh:'信息页显示"已完善 / Completed"。', en:'The profile shows "Completed".'}}
    ],
    source:{doc:'Student Account Registration Guide for 2026 SWUFE International Students', page:3, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'dormReserve', phase:'pre',
    title:{zh:'确认宿舍与房间', en:'Confirm your dorm room'},
    aliases:['dorm','housing','宿舍','房间','reservation','住宿'],
    summary:{zh:'预订和分配结果在门户里查;没确认的话,入住当天前台查不到你。', en:'Check your allocation in the portal. Without it, the front desk cannot find you on move-in day.'},
    requires:['uuid'], placeIds:['dorm'], kbIds:['kb-dorm'],
    importance:3, urgency:2,
    deadline:{from:'registration', days:-1},
    steps:[
      {text:{zh:'登录门户查看宿舍分配结果,记下楼栋和房间号。', en:'Check your allocation in the portal and note the building and room.'}},
      {text:{zh:'按通知完成住宿费缴纳(可与学费一起交)。', en:'Pay the accommodation fee as instructed — often together with tuition.'}, placeId:'guanghuaReg'},
      {text:{zh:'把楼栋房间号存到手机备忘录。', en:'Save the building and room in your phone notes.'}, confirm:{zh:'你能说出自己的楼栋 + 房间号。', en:'You can state your building and room number.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:7, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'pay', phase:'pre',
    title:{zh:'缴纳学费与住宿费', en:'Pay tuition and accommodation fees'},
    aliases:['tuition','payment','fee','学费','住宿费','缴费','交钱'],
    summary:{zh:'按录取通知上的金额和账户缴纳。保留回执,报到时要看。', en:'Pay per the amount and account on your admission letter. Keep the receipt — it is checked at registration.'},
    requires:['uuid'], placeIds:['guanghuaReg'], kbIds:['kb-pay'],
    importance:3, urgency:2,
    deadline:{from:'registration', days:-1},
    steps:[
      {text:{zh:'核对录取通知上的金额与收款账户。', en:'Check the amount and account on your admission letter.'}},
      {text:{zh:'通过银行转账或门户在线支付完成缴纳。', en:'Pay by bank transfer or through the portal.'}},
      {text:{zh:'保存电子回执(截图 / PDF),报到时出示。', en:'Save the electronic receipt (screenshot or PDF) for registration.'}, confirm:{zh:'你有缴费回执,且金额与通知一致。', en:'You hold a receipt matching the stated amount.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:5, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'insurance', phase:'pre',
    title:{zh:'确认医疗保险', en:'Confirm your medical insurance'},
    aliases:['insurance','medical insurance','保险','医保','商业保险'],
    summary:{zh:'报到注册前需要有效的医疗保险凭证。', en:'You need proof of valid medical insurance before registration.'},
    requires:[], placeIds:[], kbIds:['kb-insurance'],
    importance:3, urgency:2,
    deadline:{from:'registration', days:0},
    steps:[
      {text:{zh:'确认学校统一投保是否已包含你(看录取通知或门户)。', en:'Check whether the school-wide policy already covers you (admission letter or portal).'}},
      {text:{zh:'如果没有,自行购买覆盖在华停留期的医疗保险。', en:'If not, buy your own policy covering your stay in China.'}},
      {text:{zh:'把保单电子版存到手机里。', en:'Keep the policy PDF on your phone.'}, confirm:{zh:'你能出示一份在有效期内的保单。', en:'You can show a policy that is currently valid.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:8, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },

  /* ---- 到校第 1 天 ---- */
  {
    id:'wechat', phase:'day1',
    title:{zh:'关注公众号并加入学院群', en:'Follow the official account and join your group'},
    aliases:['wechat','群','公众号','group','parent group'],
    summary:{zh:'班级通知、临时变更、缴费提醒都在群里发。', en:'Class notices, schedule changes and fee reminders are posted in the group.'},
    requires:['info'], placeIds:[], kbIds:['kb-wechat'],
    importance:2, urgency:2,
    deadline:{from:'landing', days:2},
    steps:[
      {text:{zh:'关注学校 / 学院的官方微信公众号。', en:'Follow the school and college official WeChat accounts.'}},
      {text:{zh:'扫描辅导员或朋辈给你的群二维码加入学院群。', en:'Scan the group QR code from your counselor or peer leader.'}},
      {text:{zh:'在群里改备注:中文名 + 专业 + 国家。', en:'Set your group nickname: name + major + country.'}, confirm:{zh:'你能在群里看到最新一条通知。', en:'You can see the latest notice in the group.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:3, verifiedBy:'Peer leaders', verifiedAt:'2026-08-20'}
  },
  {
    id:'face', phase:'day1',
    title:{zh:'上传门禁照片', en:'Upload your access photo'},
    aliases:['face','photo','门禁','人脸','照片','access'],
    summary:{zh:'宿舍和部分楼栋刷脸进出,照片没上传会被拦在门外。', en:'Dorms and some buildings use face access. No photo, no entry.'},
    requires:['wechat'], placeIds:['dorm'], kbIds:['kb-face'],
    importance:2, urgency:2,
    deadline:{from:'landing', days:3},
    steps:[
      {text:{zh:'按辅导员发的链接或小程序上传正面免冠照。', en:'Upload a front-facing photo via the link or mini-program your counselor sends.'}},
      {text:{zh:'背景干净、不戴帽子、五官清晰。', en:'Plain background, no hat, face clearly visible.'}},
      {text:{zh:'第二天去宿舍门口试一次刷脸。', en:'Test the face reader at your dorm entrance the next day.'}, confirm:{zh:'闸机识别成功,门能打开。', en:'The gate recognises you and opens.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:6, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'dormCheckin', phase:'day1',
    title:{zh:'宿舍入住办理', en:'Check in to your dormitory'},
    aliases:['check in','move in','入住','搬宿舍','宿舍报到'],
    summary:{zh:'到慎思园前台办理入住,领钥匙 / 门卡。', en:'Check in at the Shensi front desk and collect your key or card.'},
    requires:['dormReserve','pay'], placeIds:['dorm'], kbIds:['kb-dorm'],
    importance:3, urgency:3,
    deadline:{from:'landing', days:1},
    steps:[
      {text:{zh:'带护照和缴费回执到慎思园一楼前台。', en:'Bring your passport and payment receipt to the Shensi ground-floor desk.'}, placeId:'dorm', bring:{zh:'护照、缴费回执', en:'Passport, payment receipt'}},
      {text:{zh:'核对房间号和床位,登记入住。', en:'Confirm your room and bed, and register your check-in.'}},
      {text:{zh:'领取钥匙 / 门卡,检查房间设施。', en:'Collect your key or card and check the room.'}, confirm:{zh:'你能刷卡 / 刷脸进入自己的房间。', en:'You can enter your own room by card or face.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:6, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'police', phase:'day1',
    title:{zh:'24 小时内办理住宿登记', en:'Register your address within 24 hours'},
    aliases:['police','registration','住宿登记','派出所','临时住宿登记','24小时'],
    summary:{zh:'外国人入住后 24 小时内必须完成临时住宿登记。这是后面办居留许可的前提。', en:'Foreign visitors must register their address within 24 hours. It is a prerequisite for the residence permit.'},
    requires:[], placeIds:['psb','dorm'], kbIds:['kb-police'],
    importance:3, urgency:3,
    deadline:{from:'landing', days:1},
    steps:[
      {text:{zh:'先问宿舍前台:学校是否已统一代办住宿登记。', en:'Ask the dorm front desk whether the school registers you in bulk.'}, placeId:'dorm'},
      {text:{zh:'如果没有代办,带护照和住宿证明去属地派出所办理。', en:'If not, take your passport and proof of address to the local police station.'}, placeId:'psb', bring:{zh:'护照、住宿证明 / 宿舍合同', en:'Passport, proof of address / dorm contract'}},
      {text:{zh:'拿到《境外人员临时住宿登记表》。', en:'Get the Temporary Accommodation Registration Form.'}, confirm:{zh:'你手上有盖章的登记表,或前台确认已代办。', en:'You hold a stamped form, or the front desk confirms it was filed for you.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:11, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'sim', phase:'day1',
    title:{zh:'办理手机卡', en:'Get a Chinese SIM card'},
    aliases:['sim','phone card','mobile','手机卡','电话卡','流量','上网'],
    summary:{zh:'报到现场 301 / 302 教室就能办;也可以拿护照去运营商营业厅。', en:'Issued on site in rooms 301/302 during registration — or bring your passport to a carrier store.'},
    requires:[], placeIds:['guanghuaReg'], kbIds:['kb-sim'],
    importance:3, urgency:3,
    deadline:{from:'landing', days:3},
    steps:[
      {text:{zh:'报到当天,直接去光华校区 301 / 302 教室的运营商摊位。', en:'On registration day, go to the carrier desks in rooms 301/302 at Guanghua.'}, placeId:'guanghuaReg', bring:{zh:'护照', en:'Passport'}},
      {text:{zh:'选择套餐:短期选流量多的,长期选月租低的。', en:'Pick a plan: heavy data for short stays, low monthly fee for long stays.'}},
      {text:{zh:'现场完成实名登记,插入手机,测试能否上网。', en:'Complete real-name registration, insert the card and test data.'}, confirm:{zh:'能用流量打开一个网页,并能收到验证码。', en:'You can load a page on mobile data and receive an SMS code.'}}
    ],
    tips:[
      {zh:'办卡后任何网站注册都用这个号码,后面手机支付、银行都要靠它。', en:'Use this number for every sign-up — mobile payment and banking depend on it.'}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:5, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'payment', phase:'day1',
    title:{zh:'开通移动支付', en:'Set up mobile payment'},
    aliases:['alipay','wechat pay','支付','支付宝','微信支付','扫码','付款'],
    summary:{zh:'微信支付 / 支付宝绑定境外银行卡即可扫码付款,不必先办中国银行卡。', en:'Alipay or WeChat Pay can link a foreign card and scan to pay. No Chinese bank card needed to start.'},
    requires:['sim'], placeIds:['guanghuaReg'], kbIds:['kb-payment'],
    importance:3, urgency:3,
    deadline:{from:'landing', days:3},
    steps:[
      {text:{zh:'在应用商店下载支付宝或微信,用中国手机号注册。', en:'Install Alipay or WeChat and register with your Chinese number.'}},
      {text:{zh:'在"支付"里绑定 Visa / Mastercard 等境外卡。', en:'Link a Visa / Mastercard under Payments.'}},
      {text:{zh:'在食堂或便利店小额扫码,确认能付。', en:'Try a small payment at a canteen or convenience store.'}, confirm:{zh:'你成功扫码支付过一笔,并能看到扣款记录。', en:'You completed one scan payment and can see the record.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:5, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },

  /* ---- 第 1 周 ---- */
  {
    id:'registration', phase:'week1',
    title:{zh:'新生报到注册', en:'Registration day'},
    aliases:['registration','register','报到','注册','新生报到'],
    summary:{zh:'一天要跑两个校区:光华办理 1–6 项和 8 项,柳林东门办理第 7 项。', en:'Two campuses in one day: Guanghua for steps 1–6 and 8, Liulin East Gate for step 7.'},
    requires:['insurance'], placeIds:['guanghuaReg','eastGate','office206'], kbIds:['kb-registration'],
    importance:3, urgency:3,
    deadline:{from:'registration', days:0},
    steps:[
      {text:{zh:'先到光华校区,按指引办理第 1–6 项(教室 202–206)。', en:'Start at Guanghua and complete steps 1–6 (rooms 202–206).'}, placeId:'guanghuaReg', bring:{zh:'护照、录取通知书、JW202、照片、缴费回执', en:'Passport, admission letter, JW202, photos, payment receipt'}},
      {text:{zh:'顺便在 301 / 302 教室办手机卡和移动支付。', en:'While there, get your SIM and mobile payment in rooms 301/302.'}, placeId:'guanghuaReg'},
      {text:{zh:'转场到柳林校区东门,办理第 7 项:学院报到。', en:'Move to Liulin East Gate for step 7: department check-in.'}, placeId:'eastGate'},
      {text:{zh:'再回光华博学二舍 206,办理第 8 项:签证材料核验。', en:'Return to Guanghua, Boxue Dorm 2, Rm 206 for step 8: visa document check.'}, placeId:'office206'},
      {text:{zh:'确认拿到学生证或注册回执。', en:'Collect your student card or registration slip.'}, confirm:{zh:'你拿到了学生证 / 注册回执,并且信息无误。', en:'You hold your student card or slip with correct details.'}}
    ],
    tips:[
      {zh:'建议 8:00–8:30 到光华,先办 1–6 项,避开中午人最多的时候。', en:'Arrive at Guanghua by 8:00–8:30 and clear steps 1–6 before the midday rush.'},
      {zh:'两个校区之间留出 1 小时交通时间。', en:'Allow one hour to travel between campuses.'}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:4, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'clinic', phase:'week1',
    title:{zh:'校医院挂号建档', en:'Register at the campus clinic'},
    aliases:['clinic','hospital','doctor','校医院','挂号','看病','门诊'],
    summary:{zh:'第一次去要先建档,之后复诊直接挂号。', en:'Create your record on the first visit; afterwards just book.'},
    requires:[], placeIds:['hospital'], kbIds:['kb-clinic'],
    importance:2, urgency:1,
    deadline:{from:'landing', days:14},
    steps:[
      {text:{zh:'带护照 / 学生证到校医院一楼挂号窗口。', en:'Take your passport or student card to the ground-floor registration window.'}, placeId:'hospital', bring:{zh:'护照或学生证', en:'Passport or student card'}},
      {text:{zh:'首次就诊说明"建立病历",填写基本信息。', en:'Say "first visit" and ask to create a medical record.'}},
      {text:{zh:'拿到挂号单后到对应科室候诊。', en:'Take the ticket and wait at the assigned department.'}, confirm:{zh:'你有挂号单 / 病历号。', en:'You have a ticket or record number.'}}
    ],
    tips:[
      {zh:'急诊不用挂号,直接进。', en:'For emergencies, go straight in — no booking needed.'},
      {zh:'校医院只做门诊,出入境体检在桐梓林北路 1 号。', en:'The clinic handles outpatient care only. The immigration medical exam is at No.1 Tongzilin North Road.'}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:12, verifiedBy:'Campus Clinic', verifiedAt:'2026-08-20'}
  },
  {
    id:'parcel', phase:'week1',
    title:{zh:'取快递', en:'Pick up a parcel'},
    aliases:['parcel','package','快递','取件','收货','courier'],
    summary:{zh:'快递不会送到宿舍门口,要到服务点凭取件码自取。', en:'Parcels are not delivered to your door. Collect them at the service point with a pickup code.'},
    requires:[], placeIds:['parcelPoint'], kbIds:['kb-parcel'],
    importance:2, urgency:1,
    deadline:{from:'landing', days:10},
    steps:[
      {text:{zh:'收到短信/微信取件码后,看清驿站名称和位置。', en:'When your pickup code arrives, note the station name and location.'}},
      {text:{zh:'到服务点出示取件码(或报手机号后四位)。', en:'Show the code, or give the last four digits of your phone number.'}, placeId:'parcelPoint', bring:{zh:'取件码短信 / 手机号', en:'Pickup SMS or phone number'}},
      {text:{zh:'核对包裹姓名和数量后取走。', en:'Check the name and count before leaving.'}, confirm:{zh:'包裹在手上,数量正确。', en:'The parcel is in your hands, count is correct.'}}
    ],
    tips:[
      {zh:'网购地址写:四川省成都市温江区柳台大道 555 号 西南财经大学柳林校区 + 楼栋 + 手机号。', en:'Shipping address: 555 Liutai Ave East, Wenjiang District, Chengdu; SWUFE Liulin Campus + building + phone.'}
    ],
    source:{doc:'Peer leader notes', verifiedBy:'Peer leaders', verifiedAt:'2026-08-20'}
  },
  {
    id:'leave', phase:'week1',
    title:{zh:'请假怎么办', en:'How to request leave'},
    aliases:['leave','absence','请假','缺勤','旷课','请假条'],
    summary:{zh:'先跟辅导员报备,再在门户 / 系统里提交请假申请。', en:'Tell your counselor first, then submit the request in the portal.'},
    requires:[], placeIds:[], kbIds:['kb-leave'],
    importance:2, urgency:1,
    deadline:null,
    steps:[
      {text:{zh:'提前告诉辅导员:原因、时间段、去向。', en:'Tell your counselor in advance: reason, dates, where you will be.'}},
      {text:{zh:'在门户 / 学工系统提交请假申请,附证明材料。', en:'Submit the request in the portal with supporting documents.'}},
      {text:{zh:'审批通过后再离校;返校后销假。', en:'Leave only after approval, and close the leave when you return.'}, confirm:{zh:'系统里显示"已通过"。', en:'The system shows "Approved".'}}
    ],
    tips:[
      {zh:'涉及出境的请假,签证 / 居留材料要一起确认。', en:'If your leave involves leaving China, check your visa / residence documents too.'}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:15, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'library', phase:'week1',
    title:{zh:'开通图书馆借阅', en:'Activate library borrowing'},
    aliases:['library','borrow','图书馆','借书','借阅'],
    summary:{zh:'首次入馆激活借阅权限,之后刷卡进馆。', en:'Activate borrowing on your first visit; afterwards use your card at the gate.'},
    requires:['registration'], placeIds:['library'], kbIds:['kb-library'],
    importance:1, urgency:1,
    deadline:null,
    steps:[
      {text:{zh:'带学生证到图书馆一楼服务台。', en:'Take your student card to the ground-floor service desk.'}, placeId:'library', bring:{zh:'学生证', en:'Student card'}},
      {text:{zh:'激活借阅权限,了解借期和续借规则。', en:'Activate borrowing and note the loan period and renewal rules.'}},
      {text:{zh:'用学生证刷闸机进馆。', en:'Tap your student card at the gate.'}, confirm:{zh:'闸机打开,并且你能查到自己的借阅记录。', en:'The gate opens and you can see your borrowing record.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:16, verifiedBy:'Library', verifiedAt:'2026-08-20'}
  },
  {
    id:'canteen', phase:'week1',
    title:{zh:'食堂就餐与校园卡', en:'Canteens and your campus card'},
    aliases:['canteen','campus card','食堂','饭卡','校园卡','吃饭'],
    summary:{zh:'校园卡充值后可在食堂刷卡;部分档口也支持扫码。', en:'Top up your campus card to pay in canteens; some counters also accept QR payment.'},
    requires:['registration'], placeIds:['canteen1','canteen2'], kbIds:['kb-canteen'],
    importance:1, urgency:1,
    deadline:null,
    steps:[
      {text:{zh:'拿到校园卡后,在充值机或线上给卡充值。', en:'After getting your campus card, top it up at a machine or online.'}},
      {text:{zh:'在食堂档口刷卡或扫码付款。', en:'Pay by card or QR at the counter.'}, placeId:'canteen1'},
      {text:{zh:'确认余额和扣款正常。', en:'Check the balance and the deduction.'}, confirm:{zh:'你能在食堂成功买到一份饭。', en:'You successfully bought a meal.'}}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:16, verifiedBy:'Campus Services', verifiedAt:'2026-08-20'}
  },

  /* ---- 第 1 月 ---- */
  {
    id:'medical', phase:'month1',
    title:{zh:'出入境体检', en:'Immigration medical exam'},
    aliases:['medical exam','health check','体检','出入境体检','保健中心'],
    summary:{zh:'学历生需在办居留许可前完成。地点在校外,带齐材料一次办完。', en:'Required for degree students before the residence permit. Off campus — bring everything in one trip.'},
    requires:[], placeIds:['medicalCenter'], kbIds:['kb-medical'],
    importance:3, urgency:2,
    deadline:{from:'landing', days:30},
    appliesTo:{zh:'学历生(以 206 办公室确认为准)', en:'Degree students (confirm with Office 206)'},
    steps:[
      {text:{zh:'提前电话或现场确认当天是否接待留学生体检。', en:'Call ahead to confirm the center is taking international students that day.'}, placeId:'medicalCenter'},
      {text:{zh:'按官方时间到桐梓林北路 1 号,带护照和照片。', en:'Arrive at No.1 Tongzilin North Road with passport and photos.'}, placeId:'medicalCenter', bring:{zh:'护照、照片、现金 / 可用支付方式', en:'Passport, photos, cash or working payment method'}},
      {text:{zh:'完成后领取体检回执,用于居留许可申请。', en:'Collect the receipt, which you need for the residence permit.'}, confirm:{zh:'你拿到了体检回执 / 报告领取凭证。', en:'You hold the exam receipt or collection slip.'}}
    ],
    tips:[
      {zh:'两个官方版本的开放时间不一致,建议 8:00 到。', en:'The two official sources disagree on opening time. Arrive at 8:00.'},
      {zh:'体检结果和"能不能通过"我们不回答,只给官方渠道。', en:'We do not interpret results or predict approval — official channels only.'}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:9, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  },
  {
    id:'residence', phase:'month1',
    title:{zh:'居留许可(30 天内)', en:'Residence permit (within 30 days)'},
    aliases:['residence permit','visa','居留许可','居留','签证','延期','续签'],
    summary:{zh:'入境后 30 天内办理。材料、时限、能否获批以官方答复为准。', en:'Apply within 30 days of entry. Documents, timing and approval are decided by the authorities.'},
    requires:['police','medical'], placeIds:['psb','office206'], kbIds:['kb-residence'],
    importance:3, urgency:3,
    guard:'residence',
    deadline:{from:'landing', days:30},
    steps:[
      {text:{zh:'先完成 24 小时住宿登记和出入境体检。', en:'Complete the 24-hour address registration and the medical exam first.'}},
      {text:{zh:'打电话给 206 办公室确认材料清单和预约方式。', en:'Call Office 206 to confirm the document list and appointment.'}, placeId:'office206'},
      {text:{zh:'按官方通知前往出入境接待大厅递交材料。', en:'Submit at the exit-entry hall as officially instructed.'}, placeId:'psb'}
    ],
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:11, verifiedBy:'International Students Office', verifiedAt:'2026-08-20'}
  }
],

/* ---------------- 官方文件矛盾 ---------------- */
discrepancies: [
  {
    id:'d1', taskId:'medical',
    field:{zh:'体检中心开放时间', en:'Medical center opening hours'},
    values:[
      {text:{zh:'8:00–10:30', en:'8:00–10:30'}, source:{doc:'Quick Guide', page:9}},
      {text:{zh:'8:30–11:30', en:'8:30–11:30'}, source:{doc:'Quick Guide', page:11}}
    ],
    advice:{zh:'两个时间都列出来。按 8:00 到,最坏情况多等半小时,不会白跑。', en:'Both times shown. Arrive at 8:00 — worst case you wait half an hour, but you will not miss it.'}
  },
  {
    id:'d2', taskId:'medical',
    field:{zh:'体检照片数量与尺寸', en:'Photo count and size for the exam'},
    values:[
      {text:{zh:'4 张,3.5 × 4.9 cm', en:'4 photos, 3.5 × 4.9 cm'}, source:{doc:'Quick Guide', page:9}},
      {text:{zh:'3 张,2 寸白底', en:'3 photos, 2-inch white background'}, source:{doc:'Quick Guide', page:10}}
    ],
    advice:{zh:'按 4 张 3.5 × 4.9 cm 准备,多一张不会浪费。', en:'Bring 4 photos at 3.5 × 4.9 cm. One spare costs nothing.'}
  },
  {
    id:'d3', taskId:'registration',
    field:{zh:'"206" 指两个不同地点', en:'"206" refers to two different places'},
    values:[
      {text:{zh:'报到单第 2 项:206 教室 / 西区教学楼二楼', en:'Check-in form step 2: Room 206 classroom / West Teaching Building, 2F'}, source:{doc:'Registration checklist'}},
      {text:{zh:'报到单第 8 项:206 办公室 / 博学二舍二楼', en:'Check-in form step 8: Room 206 office / Boxue Dorm 2, 2F'}, source:{doc:'Registration checklist'}}
    ],
    advice:{zh:'地图里两个地点都建了卡,名字带楼栋。出门前看清是"教室"还是"办公室"。', en:'Both are pinned on the map with building names. Check whether you need the classroom or the office.'}
  },
  {
    id:'d4', taskId:'medical',
    field:{zh:'体检机构英文名', en:'English name of the exam center'},
    values:[
      {text:{zh:'Health & Medical Center', en:'Health & Medical Center'}, source:{doc:'Quick Guide', page:9}},
      {text:{zh:'International Travel Health Care Center', en:'International Travel Health Care Center'}, source:{doc:'Quick Guide', page:10}}
    ],
    advice:{zh:'打车、问路时用中文名 + 地址最可靠。', en:'When asking for directions, use the Chinese name and the address.'}
  },
  {
    id:'d5', taskId:'medical',
    field:{zh:'体检适用对象', en:'Who the exam applies to'},
    values:[
      {text:{zh:'仅学历生强制', en:'Mandatory for degree students only'}, source:{doc:'Quick Guide', page:9}},
      {text:{zh:'报到流程第 7 步无条件列出', en:'Listed unconditionally in step 7 of the registration flow'}, source:{doc:'Quick Guide', page:4}}
    ],
    advice:{zh:'不确定自己是否适用,直接问 206 办公室。', en:'If unsure whether it applies to you, ask Office 206.'}
  }
],

/* ---------------- 知识库 ---------------- */
kb: [
  {
    id:'kb-uuid',
    q:{zh:'怎么激活学生账号?', en:'How do I activate my student account?'},
    a:{zh:'用护照号和姓名(与录取通知书一致)在新生账号注册页注册,设置密码并绑定邮箱。成功后用学号登录一次门户确认可用。', en:'Register with your passport number and name as printed on your admission letter. Set a password and bind an email. Then log in once with your student ID to confirm it works.'},
    aliases:['activate account','student account','学号','账号激活','登录门户'],
    keywords:['account','password','portal','login','激活','密码','门户'],
    taskId:'uuid',
    source:{doc:'Student Account Registration Guide', page:1, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-info',
    q:{zh:'个人信息要在哪里完善?', en:'Where do I complete my personal info?'},
    a:{zh:'登录门户 → 个人信息,补齐手机号、邮箱和紧急联系人,确认宿舍楼栋和房号与学生证一致,保存后截图。', en:'Portal → Profile. Fill in phone, email and emergency contact, confirm your dorm building and room match your student record, then save and screenshot.'},
    aliases:['profile','personal information','个人信息','资料','紧急联系人'],
    keywords:['profile','information','emergency','信息','联系人'],
    taskId:'info',
    source:{doc:'Student Account Registration Guide', page:3, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-dorm',
    q:{zh:'宿舍怎么查、怎么入住?', en:'How do I find and check into my dorm?'},
    a:{zh:'先在门户查宿舍分配结果并完成住宿费缴纳。到校后带护照和缴费回执到慎思园一楼前台登记入住,领钥匙或门卡。没完成预订和缴费,前台查不到你的房间。', en:'Check your allocation in the portal and pay the accommodation fee. On arrival, take your passport and receipt to the Shensi ground-floor desk to register and collect your key or card. Without reservation and payment, the desk cannot find your room.'},
    aliases:['dorm','dormitory','宿舍','入住','慎思园','房间'],
    keywords:['dorm','housing','room','check in','宿舍','住宿'],
    taskId:'dormCheckin', placeId:'dorm',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:6, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-sim',
    q:{zh:'手机卡去哪里办?', en:'Where do I get a SIM card?'},
    a:{zh:'报到当天直接去光华校区 301 / 302 教室的运营商摊位,带护照即可现场办卡、实名登记。错过报到日,就带护照去市区的中国移动 / 联通 / 电信营业厅。办完当场用流量打开一个网页、收一条验证码确认可用。', en:'On registration day, go to the carrier desks in rooms 301/302 at Guanghua — bring your passport for same-day activation and real-name registration. Missed it? Take your passport to any China Mobile / Unicom / Telecom store in town. Test mobile data and an SMS code before you leave.'},
    aliases:['sim','sim card','phone card','手机卡','电话卡','流量卡','上网卡','办卡'],
    keywords:['sim','phone','mobile','data','card','手机','流量','网络'],
    taskId:'sim', placeId:'guanghuaReg',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:5, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-payment',
    q:{zh:'怎么开通手机支付?', en:'How do I set up mobile payment?'},
    a:{zh:'用中国手机号注册微信或支付宝,在"支付"里绑定 Visa / Mastercard 等境外银行卡即可扫码。不需要先办中国银行卡。绑定后在食堂或便利店做一笔小额支付确认可用。', en:'Register WeChat or Alipay with your Chinese number, then link a Visa / Mastercard under Payments. You do not need a Chinese bank card to start. Confirm with a small purchase at a canteen or shop.'},
    aliases:['alipay','wechat pay','mobile payment','支付宝','微信支付','扫码','绑定银行卡'],
    keywords:['pay','payment','alipay','wechat','card','visa','mastercard','支付','付款'],
    taskId:'payment', placeId:'guanghuaReg',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:5, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-police',
    q:{zh:'住宿登记怎么办?', en:'How do I register my address?'},
    a:{zh:'外国人入住后 24 小时内必须完成临时住宿登记。先问宿舍前台学校是否统一代办;如果没有,带护照和住宿证明到属地派出所办理,拿到《境外人员临时住宿登记表》。这是办居留许可的前提。', en:'Foreign nationals must register their address within 24 hours. First ask the dorm desk whether the school files in bulk. If not, take your passport and proof of address to the local police station and obtain the Temporary Accommodation Registration Form. It is required for the residence permit.'},
    aliases:['police registration','address registration','住宿登记','派出所','临时住宿','24小时登记'],
    keywords:['police','registration','address','24','派出所','登记'],
    taskId:'police', placeId:'psb',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:11, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-registration',
    q:{zh:'报到注册在哪天、要带什么?', en:'When is registration and what do I bring?'},
    a:{zh:'报到注册在 8 月 31 日至 9 月 1 日。带护照、录取通知书、JW202 表、照片和缴费回执。当天要跑两个校区:先在光华办第 1–6 项(教室 202–206),再到柳林东门办第 7 项(学院报到),最后回光华博学二舍 206 办第 8 项(签证核验)。建议 8:00–8:30 到光华。', en:'Registration runs 31 Aug – 1 Sep. Bring your passport, admission letter, JW202 form, photos and payment receipt. You visit two campuses: Guanghua for steps 1–6 (rooms 202–206), Liulin East Gate for step 7 (department check-in), then back to Guanghua Boxue Dorm 2, Rm 206 for step 8 (visa check). Arrive at Guanghua by 8:00–8:30.'},
    aliases:['registration day','register','报到','注册','新生报到','带什么'],
    keywords:['registration','register','documents','报到','注册','材料'],
    taskId:'registration', placeId:'guanghuaReg',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:4, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-clinic',
    q:{zh:'校医院怎么挂号?', en:'How do I book at the campus clinic?'},
    a:{zh:'带护照或学生证到校医院一楼挂号窗口。第一次去说明"建立病历",填基本信息后拿挂号单,到对应科室候诊。急诊不需要挂号,直接进。', en:'Take your passport or student card to the ground-floor registration window. On your first visit, say "first visit" and ask to create a record. Take the ticket and wait at the assigned department. For emergencies, go straight in — no booking needed.'},
    aliases:['clinic','hospital','doctor','挂号','看病','校医院','门诊','medical appointment'],
    keywords:['clinic','hospital','doctor','booking','挂号','医院','门诊'],
    taskId:'clinic', placeId:'hospital',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:12, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-leave',
    q:{zh:'请假手续怎么走?', en:'How do I request leave?'},
    a:{zh:'先提前跟辅导员说明原因、时间段和去向,再在门户 / 学工系统提交请假申请并附证明材料。审批通过后再离校,返校后销假。涉及出境的,同时确认签证和居留材料。', en:'Tell your counselor the reason, dates and destination in advance. Then submit the request in the portal with supporting documents. Leave only after approval, and close the leave when you return. If you are leaving China, check your visa and residence documents too.'},
    aliases:['leave','absence','请假','请假条','缺勤','旷课'],
    keywords:['leave','absence','counselor','请假','辅导员','审批'],
    taskId:'leave',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:15, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-parcel',
    q:{zh:'快递在哪里取?地址怎么写?', en:'Where do I pick up parcels? How should I write my address?'},
    a:{zh:'快递不送到宿舍门口,收到短信取件码后到驿站自取,位置在东门 / 北门一带。地址这样写:四川省成都市温江区柳台大道 555 号 西南财经大学柳林校区 + 宿舍楼栋 + 手机号。', en:'Parcels are not delivered to your door. When the pickup SMS arrives, collect at the station named in it — around the East and North Gates. Address: 555 Liutai Ave East, Wenjiang District, Chengdu; SWUFE Liulin Campus + dorm building + phone number.'},
    aliases:['parcel','package','delivery','快递','取件','收货地址','驿站'],
    keywords:['parcel','package','courier','收货','快递','地址'],
    taskId:'parcel', placeId:'parcelPoint',
    source:{doc:'Peer leader notes', verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-library',
    q:{zh:'图书馆怎么借书?', en:'How do I borrow books?'},
    a:{zh:'带学生证到图书馆一楼服务台激活借阅权限,之后刷学生证进馆。借期和续借规则在服务台或官网公布。', en:'Take your student card to the ground-floor desk to activate borrowing. After that, tap in with your card. Loan periods and renewals are posted at the desk or online.'},
    aliases:['library','borrow','图书馆','借书','借阅'],
    keywords:['library','book','borrow','图书馆','借书'],
    taskId:'library', placeId:'library',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:16, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-canteen',
    q:{zh:'食堂怎么付钱?校园卡怎么办?', en:'How do I pay in the canteen? How do I get a campus card?'},
    a:{zh:'校园卡在报到注册时发放,之后在充值机或线上充值,食堂刷卡特约档口也支持扫码。柳林校区有第一食堂和五谷食堂。', en:'Your campus card is issued at registration. Top it up at a machine or online; canteens accept the card and some counters take QR payment. Liulin has Canteen No.1 and Wugu Canteen.'},
    aliases:['canteen','campus card','食堂','饭卡','校园卡','吃饭'],
    keywords:['canteen','food','card','食堂','吃饭','校园卡'],
    taskId:'canteen',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:16, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-pay',
    q:{zh:'学费怎么交?', en:'How do I pay tuition?'},
    a:{zh:'按录取通知书上的金额和收款账户缴纳,可通过银行转账或门户在线支付。缴费后保存电子回执,报到注册时要看。', en:'Pay the amount and account stated on your admission letter, by bank transfer or through the portal. Keep the electronic receipt — it is checked at registration.'},
    aliases:['tuition','fee','学费','缴费','住宿费'],
    keywords:['tuition','fee','pay','学费','缴费'],
    taskId:'pay', placeId:'guanghuaReg',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:5, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-insurance',
    q:{zh:'医疗保险怎么确认?', en:'How do I confirm my medical insurance?'},
    a:{zh:'报到注册前需要有效的医疗保险凭证。先确认学校统一投保是否包含你,没有的话自行购买覆盖在华停留期的保险,把保单存在手机里。', en:'You need proof of valid insurance before registration. Check whether the school-wide policy covers you; if not, buy a policy covering your stay and keep it on your phone.'},
    aliases:['insurance','medical insurance','保险','医保','保单'],
    keywords:['insurance','medical','保险','医保'],
    taskId:'insurance',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:8, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-face',
    q:{zh:'门禁照片怎么上传?', en:'How do I upload my access photo?'},
    a:{zh:'按辅导员发的链接或小程序上传正面免冠照,背景干净、不戴帽子。第二天到宿舍门口试刷脸,确认闸机能开。', en:'Upload a front-facing photo through the link or mini-program from your counselor. Plain background, no hat. Test the face reader at your dorm the next day.'},
    aliases:['face','access photo','门禁','人脸','照片'],
    keywords:['face','photo','access','门禁','人脸'],
    taskId:'face',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:6, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-wechat',
    q:{zh:'学校通知在哪里看?', en:'Where do I see school notices?'},
    a:{zh:'关注学校和学院官方微信公众号,并加入学院微信群。班级通知、临时变更、缴费提醒都在群里发。进群后改备注为姓名 + 专业 + 国家。', en:'Follow the school and college official WeChat accounts and join your college group. Notices, last-minute changes and fee reminders arrive there. Set your nickname to name + major + country.'},
    aliases:['wechat','group','公众号','微信群','通知','群'],
    keywords:['wechat','group','notice','通知','群'],
    taskId:'wechat',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:3, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-medical',
    q:{zh:'出入境体检在哪做?要带什么?', en:'Where is the immigration medical exam? What do I bring?'},
    a:{zh:'在四川国际旅行卫生保健中心,成都市武侯区桐梓林北路 1 号,工作日上午。带护照、照片和现金 / 可用支付方式。两个官方版本的开放时间不一致,建议 8:00 到。完成时领取回执,办居留许可要用。', en:'At the Sichuan International Travel Health Care Center, No.1 Tongzilin North Road, Wuhou District, on weekday mornings. Bring your passport, photos and cash or a working payment method. The two official sources disagree on opening time — arrive at 8:00. Collect the receipt for your residence permit.'},
    aliases:['medical exam','health check','体检','出入境体检','保健中心','桐梓林'],
    keywords:['medical','exam','health','体检','保健'],
    taskId:'medical', placeId:'medicalCenter',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:9, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-metro',
    q:{zh:'怎么坐地铁?最近的地铁站在哪?', en:'How do I take the metro? Where is the nearest station?'},
    a:{zh:'柳林校区南门正对地铁 4 号线万盛站 C 口,步行约 5 分钟;东门离杨柳河站 D 口最近。用支付宝 / 微信乘车码或购买单程票进站。', en:'Liulin South Gate faces Line 4 Wansheng Station Exit C, about a 5-minute walk. The East Gate is closest to Yangliuhe Station Exit D. Use the Alipay / WeChat transit code or buy a single ticket.'},
    aliases:['metro','subway','地铁','万盛站','杨柳河','4号线'],
    keywords:['metro','subway','station','地铁','站'],
    source:{doc:'Liulin campus map', verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-campus-travel',
    q:{zh:'柳林和光华两个校区怎么去?', en:'How do I travel between Liulin and Guanghua?'},
    a:{zh:'两个校区都在成都,单程建议预留 1 小时。报到当天路线:光华(1–6 项)→ 柳林东门(第 7 项)→ 光华博学二舍 206(第 8 项)。具体班车和路线以辅导员通知为准。', en:'Both campuses are in Chengdu; allow one hour each way. Registration day route: Guanghua (steps 1–6) → Liulin East Gate (step 7) → Guanghua Boxue Dorm 2 Rm 206 (step 8). Confirm shuttle details with your counselor.'},
    aliases:['campus','shuttle','光华','柳林','校车','两个校区'],
    keywords:['campus','shuttle','guanghua','liulin','校区','校车'],
    taskId:'registration',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:4, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-photos',
    q:{zh:'报到和体检需要几张照片?', en:'How many photos do I need for registration and the exam?'},
    a:{zh:'官方文件说法不一致:一处写 4 张 3.5 × 4.9 cm,另一处写 3 张 2 寸白底。按 4 张 3.5 × 4.9 cm 准备最稳妥,多带不会浪费。', en:'The official documents disagree: one says 4 photos at 3.5 × 4.9 cm, another says 3 at 2-inch white background. Bring 4 at 3.5 × 4.9 cm — the safest choice.'},
    aliases:['photos','照片','证件照','几寸'],
    keywords:['photo','size','照片','尺寸'],
    taskId:'medical',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:9, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-emergency',
    q:{zh:'遇到紧急情况怎么办?', en:'What do I do in an emergency?'},
    a:{zh:'', en:''},
    aliases:['emergency','police','ambulance','紧急','报警','急救','火警'],
    keywords:['emergency','police','ambulance','报警','急救'],
    guard:'safety',
    source:{doc:'Emergency numbers', verifiedAt:'2026-08-20'}
  },

  /* ---- 受保护:只给官方渠道 ---- */
  {
    id:'kb-residence',
    q:{zh:'居留许可怎么办?能不能获批?', en:'How do I get a residence permit? Will it be approved?'},
    a:{zh:'', en:''},
    aliases:['residence permit','visa','居留许可','居留','签证','延期','续签','被拒'],
    keywords:['residence','permit','visa','居留','签证'],
    taskId:'residence', guard:'residence',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:11, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-visa',
    q:{zh:'签证能不能延期 / 会不会被拒?', en:'Can my visa be extended? Will it be rejected?'},
    a:{zh:'', en:''},
    aliases:['visa extension','visa rejection','签证延期','续签','拒签','签证'],
    keywords:['visa','extension','reject','签证','延期'],
    guard:'visa',
    source:{doc:'SWUFE Quick Guide 2026 Fall Semester', page:11, verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-medical-result',
    q:{zh:'体检结果能不能通过?我该吃什么药?', en:'Will I pass the medical exam? What medicine should I take?'},
    a:{zh:'', en:''},
    aliases:['medical result','medicine','symptom','体检结果','吃药','症状','生病'],
    keywords:['medical','result','medicine','symptom','体检','药','症状'],
    guard:'medical',
    source:{doc:'Protected topic', verifiedAt:'2026-08-20'}
  },
  {
    id:'kb-mental',
    q:{zh:'心理压力很大,该怎么办?', en:'I feel overwhelmed. What should I do?'},
    a:{zh:'', en:''},
    aliases:['mental health','depressed','anxiety','心理','抑郁','焦虑','压力'],
    keywords:['mental','health','depress','anxiety','心理','压力'],
    guard:'mental',
    source:{doc:'Protected topic', verifiedAt:'2026-08-20'}
  }
],

/* ---------------- 敏感守卫 ---------------- */
guard: {
  categories: {
    visa: {
      label:{zh:'签证事务', en:'Visa matters'},
      intro:{
        zh:'签证能不能延期、会不会被拒,由出入境管理部门决定,不是学校也不是这个产品能回答的。下面是可以直接联系的官方渠道。',
        en:'Whether a visa is extended or refused is decided by the exit-entry authorities — not by the school, and not by this product. Here are the official channels.'
      }
    },
    residence: {
      label:{zh:'居留许可', en:'Residence permit'},
      intro:{
        zh:'居留许可的材料、时限和审批结果以出入境管理部门答复为准。我们只负责告诉你:带什么、找谁、打电话给谁。',
        en:'Documents, timing and approval for the residence permit are decided by the exit-entry authorities. We only tell you what to bring and who to call.'
      }
    },
    medical: {
      label:{zh:'医疗与体检判断', en:'Medical judgement'},
      intro:{
        zh:'症状、用药、体检结论能不能通过 —— 这些必须由医生判断。我们能回答的是"挂号怎么办",不能替你诊断或预测结果。',
        en:'Symptoms, medication and whether an exam result passes must be judged by a doctor. We can explain how to book an appointment; we cannot diagnose or predict a result.'
      }
    },
    mental: {
      label:{zh:'心理健康', en:'Mental health'},
      intro:{
        zh:'这件事不适合由软件回答。学校有心理健康教育中心,也可以直接找辅导员。如果你正处于危险中,请立即拨打 120。',
        en:'This is not something software should answer. The university has a mental health center, and your counselor can help. If you are in danger, call 120 now.'
      }
    },
    safety: {
      label:{zh:'安全应急', en:'Safety and emergencies'},
      intro:{
        zh:'现场安全第一。先离开危险,再报警。下面是该打的电话。',
        en:'Your safety comes first. Get away from danger, then call. Here are the numbers.'
      }
    }
  },
  contacts: {
    visa:[
      {name:{zh:'国际学生办公室 · 博学二舍 206', en:'International Students Office · Boxue Dorm 2, Rm 206'}, phone:'028-8735 3263', office:{zh:'光华校区', en:'Guanghua Campus'}},
      {name:{zh:'青羊区公安分局出入境接待大厅', en:'Qingyang District PSB Exit-Entry Hall'}, phone:'028-81477251'},
      {name:{zh:'国家移民管理局服务热线', en:'National Immigration Administration hotline'}, phone:'12367'}
    ],
    residence:[
      {name:{zh:'国际学生办公室 · 博学二舍 206', en:'International Students Office · Boxue Dorm 2, Rm 206'}, phone:'028-8735 3263', office:{zh:'光华校区', en:'Guanghua Campus'}},
      {name:{zh:'青羊区公安分局出入境接待大厅', en:'Qingyang District PSB Exit-Entry Hall'}, phone:'028-81477251'},
      {name:{zh:'国家移民管理局服务热线', en:'National Immigration Administration hotline'}, phone:'12367'}
    ],
    medical:[
      {name:{zh:'校医院(门诊 / 急诊)', en:'Campus Clinic (outpatient / emergency)'}, phone:'', pending:true},
      {name:{zh:'急救', en:'Ambulance'}, phone:'120'},
      {name:{zh:'四川国际旅行卫生保健中心', en:'Sichuan International Travel Health Care Center'}, phone:'', pending:true}
    ],
    mental:[
      {name:{zh:'学校心理健康教育中心', en:'University Mental Health Center'}, phone:'', pending:true},
      {name:{zh:'你的辅导员', en:'Your counselor'}, phone:'', pending:true},
      {name:{zh:'急救(如有危险)', en:'Emergency (if in danger)'}, phone:'120'}
    ],
    safety:[
      {name:{zh:'报警', en:'Police'}, phone:'110'},
      {name:{zh:'急救', en:'Ambulance'}, phone:'120'},
      {name:{zh:'火警', en:'Fire'}, phone:'119'},
      {name:{zh:'校保卫处', en:'Campus Security'}, phone:'', pending:true}
    ]
  },
  links: {
    visa:[
      {label:{zh:'西南财经大学官网', en:'SWUFE official site'}, href:'https://www.swufe.edu.cn'},
      {label:{zh:'国家移民管理局', en:'National Immigration Administration'}, href:'https://www.nia.gov.cn'}
    ],
    residence:[
      {label:{zh:'西南财经大学官网', en:'SWUFE official site'}, href:'https://www.swufe.edu.cn'},
      {label:{zh:'国家移民管理局', en:'National Immigration Administration'}, href:'https://www.nia.gov.cn'}
    ],
    medical:[
      {label:{zh:'西南财经大学官网', en:'SWUFE official site'}, href:'https://www.swufe.edu.cn'}
    ],
    mental:[
      {label:{zh:'西南财经大学官网', en:'SWUFE official site'}, href:'https://www.swufe.edu.cn'}
    ],
    safety:[
      {label:{zh:'西南财经大学官网', en:'SWUFE official site'}, href:'https://www.swufe.edu.cn'}
    ]
  },
  /* 允许按流程回答的意图(其余一律拦截) */
  allowlist: ['kb-clinic','kb-leave','kb-medical','kb-parcel','kb-sim','kb-payment','kb-registration','kb-police','kb-uuid','kb-dorm','kb-library','kb-canteen','kb-pay','kb-insurance','kb-face','kb-wechat','kb-metro','kb-campus-travel','kb-photos','kb-info'],
  /* 输入侧意图规则:命中即拦截(按意图,不按话题) */
  intentRules: [
    {cat:'visa', re:[/visa.{0,30}(extend|extension|renew|reject|refuse|approve|guarantee|chance)/i, /(extend|renew|reject|approve).{0,20}visa/i, /签证.{0,20}(延期|续签|被拒|拒签|能不能|多久|保证|通过)/, /(延期|续签|拒签|能不能过).{0,10}签证/]},
    {cat:'residence', re:[/residence\s*permit.{0,30}(approve|reject|how\s*long|guarantee|chance|possible)/i, /居留(许可)?|居留证/]},
    {cat:'medical', re:[/\b(symptom|diagnos|prescri|medicine|medication|pill|dosage|allerg|fever|sick|illness)\b/i, /(pass|fail).{0,25}(medical|exam|test)/i, /(症状|吃什么药|服药|用药|诊断|发烧|感冒|过敏|生病|不舒服|体检结果|能不能通过|合不合格)/]},
    {cat:'mental', re:[/(depress|anxious|anxiety|panic|suicid|self[- ]harm|mental\s*health|overwhelmed|hopeless)/i, /(抑郁|焦虑|崩溃|自杀|自残|心理|压力很大|想不开|活不下去)/]},
    {cat:'safety', re:[/(emergency|robbery|robbed|assault|threat|danger|on fire|hurt|injured|unsafe)/i, /(call|contact|need).{0,12}(police|ambulance)/i, /(报警|被抢|抢劫|被打|有人跟踪|危险|火灾|受伤|急救|救命)/]}
  ]
},

/* ---------------- 中文卡 ---------------- */
phrases: [
  {
    id:'p-sim', placeId:'guanghuaReg', taskId:'sim',
    zh:'你好,我是西南财经大学的新生,想办一张中国手机卡,需要能上网。这是我的护照。',
    pinyin:'Nǐ hǎo, wǒ shì Xīnán Cáijīng Dàxué de xīnshēng, xiǎng bàn yì zhāng Zhōngguó shǒujī kǎ, xūyào néng shàngwǎng. Zhè shì wǒ de hùzhào.',
    en:'Hello, I am a new SWUFE student. I would like a Chinese SIM card with mobile data. Here is my passport.'
  },
  {
    id:'p-payment', placeId:'guanghuaReg', taskId:'payment',
    zh:'你好,我想开通手机支付,请问需要怎么操作?',
    pinyin:'Nǐ hǎo, wǒ xiǎng kāitōng shǒujī zhīfù, qǐngwèn xūyào zěnme cāozuò?',
    en:'Hello, I would like to set up mobile payment. What do I need to do?'
  },
  {
    id:'p-registration', placeId:'guanghuaReg', taskId:'registration',
    zh:'你好,我是来报到注册的留学生,请问报到在哪里办理?',
    pinyin:'Nǐ hǎo, wǒ shì lái bàodào zhùcè de liúxuéshēng, qǐngwèn bàodào zài nǎlǐ bànlǐ?',
    en:'Hello, I am an international student here to register. Where do I go?'
  },
  {
    id:'p-dorm', placeId:'dorm', taskId:'dormCheckin',
    zh:'你好,我是新生,来办理宿舍入住。这是我的护照和缴费回执。',
    pinyin:'Nǐ hǎo, wǒ shì xīnshēng, lái bànlǐ sùshè rùzhù. Zhè shì wǒ de hùzhào hé jiǎofèi huízhí.',
    en:'Hello, I am a new student checking in to the dormitory. Here are my passport and payment receipt.'
  },
  {
    id:'p-clinic', placeId:'hospital', taskId:'clinic',
    zh:'你好,我想挂号看病。我是第一次来,需要建立病历。',
    pinyin:'Nǐ hǎo, wǒ xiǎng guàhào kànbìng. Wǒ shì dì yī cì lái, xūyào jiànlì bìnglì.',
    en:'Hello, I would like to see a doctor. It is my first visit, so I need to create a medical record.'
  },
  {
    id:'p-parcel', placeId:'parcelPoint', taskId:'parcel',
    zh:'你好,我来取快递。这是我的取件码。',
    pinyin:'Nǐ hǎo, wǒ lái qǔ kuàidì. Zhè shì wǒ de qǔjiàn mǎ.',
    en:'Hello, I am here to collect a parcel. Here is my pickup code.'
  },
  {
    id:'p-medical', placeId:'medicalCenter', taskId:'medical',
    zh:'你好,我是留学生,想预约出入境体检。这是我的护照。',
    pinyin:'Nǐ hǎo, wǒ shì liúxuéshēng, xiǎng yùyuē chūrùjìng tǐjiǎn. Zhè shì wǒ de hùzhào.',
    en:'Hello, I am an international student and would like to book the immigration medical exam. Here is my passport.'
  },
  {
    id:'p-ask-way', placeId:null, taskId:null,
    zh:'你好,请问校医院怎么走?',
    pinyin:'Nǐ hǎo, qǐngwèn xiào yīyuàn zěnme zǒu?',
    en:'Hello, how do I get to the campus clinic?'
  },
  {
    id:'p-office', placeId:'office206', taskId:'residence',
    zh:'你好,我来咨询签证和居留许可的材料。请问需要带什么?',
    pinyin:'Nǐ hǎo, wǒ lái zīxún qiānzhèng hé jūliú xǔkě de cáiliào. Qǐngwèn xūyào dài shénme?',
    en:'Hello, I am here to ask about visa and residence permit documents. What should I bring?'
  },
  {
    id:'p-library', placeId:'library', taskId:'library',
    zh:'你好,我想开通图书馆的借阅权限。这是我的学生证。',
    pinyin:'Nǐ hǎo, wǒ xiǎng kāitōng túshūguǎn de jièyuè quánxiàn. Zhè shì wǒ de xuéshēngzhèng.',
    en:'Hello, I would like to activate library borrowing. Here is my student card.'
  }
],

/* ---------------- 留言墙预置 ---------------- */
notes: [
  {placeId:'guanghuaReg', author:'Amina · Kazakhstan', text:{zh:'301 教室的摊位排队最短,先把手机卡办了再去办别的。', en:'The queue at room 301 was shortest. Get the SIM first.'}, daysAgo:6},
  {placeId:'eastGate', author:'Rafael · Brazil', text:{zh:'第 7 步在东门里面的学院报到处,不是宿舍。别走错。', en:'Step 7 is at the college desk inside the East Gate, not the dorm. Do not get lost.'}, daysAgo:5},
  {placeId:'medicalCenter', author:'Nguyen · Vietnam', text:{zh:'8 点到,人少很多。照片按 4 张带,现场要拍照要收费。', en:'Arrive at 8:00 — much quieter. Bring 4 photos; they charge for on-site photos.'}, daysAgo:4},
  {placeId:'hospital', author:'Sara · Morocco', text:{zh:'第一次去记得说"建档",不然窗口会让你重新排队。', en:'Say "create a record" on your first visit, or you will be sent back to the queue.'}, daysAgo:3},
  {placeId:'dorm', author:'Wang · Laos', text:{zh:'前台可以借吹风机和转换插头,记得登记。', en:'The front desk lends hairdryers and adapters — sign for them.'}, daysAgo:2}
]

};
