/* ============ محتوى التطبيق: جمل النطق + دروس الجرامر + سيناريوهات المحادثة ============ */

const SENTENCES = [
  // ---- أطفال ----
  {level:'kids', en:"This is my cat.", ar:"دي القطة بتاعتي."},
  {level:'kids', en:"The dog is big.", ar:"الكلب كبير."},
  {level:'kids', en:"I love my mom and dad.", ar:"بحب ماما وبابا."},
  {level:'kids', en:"My ball is red.", ar:"الكورة بتاعتي حمرا."},
  {level:'kids', en:"I can jump high.", ar:"أقدر أقفز عالي."},
  {level:'kids', en:"The bird can fly.", ar:"العصفور يقدر يطير."},
  {level:'kids', en:"I have two hands.", ar:"عندي إيدين اتنين."},
  {level:'kids', en:"The sun is yellow.", ar:"الشمس صفرا."},
  {level:'kids', en:"I drink milk every day.", ar:"بشرب لبن كل يوم."},
  {level:'kids', en:"My school is fun.", ar:"مدرستي حلوة."},
  {level:'kids', en:"We play in the garden.", ar:"بنلعب في الجنينة."},
  {level:'kids', en:"The baby is sleeping.", ar:"الطفل نايم."},
  // ---- مبتدئ ----
  {level:'beginner', en:"Hello, how are you today?", ar:"أهلاً، عامل إيه النهارده؟"},
  {level:'beginner', en:"My name is Ahmed. What is your name?", ar:"اسمي أحمد. إيه اسمك؟"},
  {level:'beginner', en:"I am from Egypt.", ar:"أنا من مصر."},
  {level:'beginner', en:"Nice to meet you.", ar:"سعيد إني أتعرف عليك."},
  {level:'beginner', en:"How much is this?", ar:"بكام ده؟"},
  {level:'beginner', en:"Where is the bathroom, please?", ar:"فين الحمام من فضلك؟"},
  {level:'beginner', en:"I would like a cup of tea, please.", ar:"عايز كوباية شاي من فضلك."},
  {level:'beginner', en:"What time is it now?", ar:"الساعة كام دلوقتي؟"},
  {level:'beginner', en:"I go to work every day.", ar:"بروح الشغل كل يوم."},
  {level:'beginner', en:"Can you help me, please?", ar:"ممكن تساعدني من فضلك؟"},
  {level:'beginner', en:"I do not understand. Can you repeat that?", ar:"مش فاهم. ممكن تعيد اللي قلته؟"},
  {level:'beginner', en:"Thank you very much. Have a nice day.", ar:"شكراً جداً. يومك سعيد."},
  // ---- متوسط ----
  {level:'intermediate', en:"I have been working in procurement for six years.", ar:"أنا شغال في المشتريات من ست سنين."},
  {level:'intermediate', en:"Could you send me the price list by email?", ar:"ممكن تبعتلي قايمة الأسعار على الإيميل؟"},
  {level:'intermediate', en:"We need to compare three offers before we decide.", ar:"لازم نقارن تلات عروض قبل ما نقرر."},
  {level:'intermediate', en:"The supplier promised to deliver the goods next week.", ar:"المورد وعد إنه يسلّم البضاعة الأسبوع الجاي."},
  {level:'intermediate', en:"I would like to book a table for two people at eight.", ar:"عايز أحجز ترابيزة لشخصين الساعة تمانية."},
  {level:'intermediate', en:"How long does it take to get to the airport?", ar:"الطريق للمطار بياخد قد إيه؟"},
  {level:'intermediate', en:"I am looking for a new job near my home.", ar:"بدور على شغل جديد قريب من بيتي."},
  {level:'intermediate', en:"Please let me know if the price changes.", ar:"لو السعر اتغير، قولي من فضلك."},
  {level:'intermediate', en:"We should check the quality before we pay.", ar:"لازم نراجع الجودة قبل ما ندفع."},
  {level:'intermediate', en:"I will call you as soon as I finish the meeting.", ar:"هكلمك أول ما الاجتماع يخلص."},
  {level:'intermediate', en:"The invoice does not match the purchase order.", ar:"الفاتورة مش مطابقة لأمر الشراء."},
  {level:'intermediate', en:"Can we meet tomorrow morning to discuss the contract?", ar:"ممكن نتقابل بكرة الصبح نتكلم في العقد؟"},
  // ---- متقدم ----
  {level:'advanced', en:"If we order in larger quantities, could you offer us a better discount?", ar:"لو طلبنا كميات أكبر، تقدروا تقدمولنا خصم أحسن؟"},
  {level:'advanced', en:"The shipment was delayed because of bad weather conditions.", ar:"الشحنة اتأخرت بسبب ظروف الجو السيئة."},
  {level:'advanced', en:"We are currently evaluating several suppliers for this project.", ar:"إحنا بنقيّم حالياً كذا مورد للمشروع ده."},
  {level:'advanced', en:"I would appreciate it if you could reply before Friday.", ar:"هكون ممتن لو تقدر ترد قبل يوم الجمعة."},
  {level:'advanced', en:"Our main concern is whether the material meets the specifications.", ar:"أهم حاجة تهمننا هي إن الخامة تكون مطابقة للمواصفات."},
  {level:'advanced', en:"Let me double check the numbers and get back to you.", ar:"خليني أراجع الأرقام كويس وأرجعلك."},
  {level:'advanced', en:"We cannot accept these terms unless the payment period is extended.", ar:"مش هنقدر نقبل الشروط دي إلا لو مدة السداد اتمدت."},
  {level:'advanced', en:"The report clearly shows that costs have increased this quarter.", ar:"التقرير بيوضح إن التكاليف زادت الربع ده."},
  {level:'advanced', en:"I have been learning English because it opens many doors for me.", ar:"أنا بتعلم إنجليزي لأنه بيفتحلي أبواب كتير."},
  {level:'advanced', en:"Practice makes perfect, so do not be afraid of making mistakes.", ar:"التمرين بيعمل الإتقان، فمتخافش من الغلط."},
  {level:'advanced', en:"Technology is changing the way we learn and work.", ar:"التكنولوجيا بتغير طريقة تعلمنا وشغلنا."},
  {level:'advanced', en:"The more you practice speaking, the more confident you become.", ar:"كل ما تتمرن على الكلام أكتر، كل ما تبقى واثق أكتر."},
];

const LEVEL_NAMES = {kids:'أطفال 👶', beginner:'مبتدئ', intermediate:'متوسط', advanced:'متقدم'};

/* ============ دروس الجرامر ============ */
const GRAMMAR_LESSONS = [
{
  id:'to-be', title:'الدرس 1: فعل الكون am / is / are',
  intro:'أهم فعل في الإنجليزي. معناه "يكون" وبنستخدمه مع الاسم والصفة والمكان، ومفيش له ترجمة صوتية في العربي بس لازم يبقى موجود في الجملة الإنجليزية.',
  rules:[
    'I <b>am</b> — أنا باخد am دايماً.',
    'He / She / It <b>is</b> — المفرد الغايب بياخد is.',
    'You / We / They <b>are</b> — الباقي كله بياخد are.',
    'في النفي بنحط not بعدها: I am not, she is not (isn\'t), they are not (aren\'t).',
    'في السؤال بنقدمها: <span dir="ltr">Are you ready?</span>',
  ],
  examples:[
    {en:"I am a purchasing specialist.", ar:"أنا أخصائي مشتريات."},
    {en:"She is at work now.", ar:"هي في الشغل دلوقتي."},
    {en:"They are very kind.", ar:"هما ناس لطاف جداً."},
    {en:"Are you from Cairo?", ar:"إنت من القاهرة؟"},
  ],
  mistakes:[
    {wrong:"I is happy.", right:"I am happy.", note:"I دايماً معاها am، مفيش I is."},
    {wrong:"He are my friend.", right:"He is my friend.", note:"المفرد الغايب (he/she/it) بياخد is."},
    {wrong:"You not are late.", right:"You are not late.", note:"النفي: الفعل الأول وبعدين not."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"She ___ a teacher.", opts:["am","is","are","be"], a:1, ex:"She مفرد غايب → is."},
    {q:"اختار الصح:", en:"They ___ at home.", opts:["is","am","are","be"], a:2, ex:"They جمع → are."},
    {q:"اختار الصح:", en:"___ you ready?", opts:["Is","Am","Are","Do"], a:2, ex:"السؤال مع you → Are."},
    {q:"اختار الصح:", en:"I ___ not tired.", opts:["is","am","are","do"], a:1, ex:"I → am."},
  ]
},
{
  id:'present-simple', title:'الدرس 2: المضارع البسيط Present Simple',
  intro:'بنستخدمه للعادات والحقايق والحاجات اللي بتحصل كل يوم: بروح الشغل، بشرب شاي، بشتغل في المشتريات.',
  rules:[
    'التصريف الأساسي من غير أي إضافة: <span dir="ltr">I work, you go, they play</span>.',
    'مع he/she/it بنضيف <b>s</b> للفعل: <span dir="ltr">he works, she goes, it rains</span>.',
    'النفي بـ don\'t / doesn\'t: <span dir="ltr">I don\'t like, he doesn\'t like</span> (الفعل بعد doesn\'t بيرجع من غير s).',
    'السؤال بـ Do / Does: <span dir="ltr">Do you work? Does she work?</span>',
  ],
  examples:[
    {en:"I drink tea every morning.", ar:"بشرب شاي كل الصبح."},
    {en:"She works in a big company.", ar:"هي شغالة في شركة كبيرة."},
    {en:"He does not like coffee.", ar:"هو مابيحبش القهوة."},
    {en:"Do you speak English?", ar:"بتتكلم إنجليزي؟"},
  ],
  mistakes:[
    {wrong:"He go to work early.", right:"He goes to work early.", note:"مع he/she/it الفعل بياخد s."},
    {wrong:"She doesn't likes tea.", right:"She doesn't like tea.", note:"بعد doesn't الفعل بيرجع لأصله من غير s."},
    {wrong:"Does he works here?", right:"Does he work here?", note:"نفس الفكرة في السؤال: بعد Does الفعل أصله."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"He ___ to work by car.", opts:["go","goes","going","went"], a:1, ex:"he + s → goes."},
    {q:"اختار الصح:", en:"___ you like tea?", opts:["Does","Do","Is","Are"], a:1, ex:"السؤال مع you → Do."},
    {q:"اختار الصح:", en:"She ___ watch TV at night.", opts:["don't","doesn't","isn't","not"], a:1, ex:"النفي مع she → doesn't."},
    {q:"اختار الصح:", en:"We ___ English every day.", opts:["studies","study","studying","studied"], a:1, ex:"We من غير s → study."},
  ]
},
{
  id:'present-cont', title:'الدرس 3: المضارع المستمر Present Continuous',
  intro:'للحاجة اللي بتحصل دلوقتي حالاً، اللحظة دي: أنا باكل، هو شغال، إحنا بنتعلم.',
  rules:[
    'القاعدة: am/is/are + فعل + <b>ing</b> → <span dir="ltr">I am eating, she is working, they are playing</span>.',
    'النفي: <span dir="ltr">I am not sleeping, he isn\'t coming</span>.',
    'السؤال: <span dir="ltr">Are you listening? Is she cooking?</span>',
    'أفعال زي like, want, need, know, love عادةً مابتاخدش ing: <span dir="ltr">I want tea</span> مش I am wanting.',
  ],
  examples:[
    {en:"I am learning English now.", ar:"أنا بتعلم إنجليزي دلوقتي."},
    {en:"She is talking on the phone.", ar:"هي بتتكلم في التليفون."},
    {en:"They are playing football.", ar:"هما بيلعبوا كورة."},
    {en:"Are you listening to me?", ar:"إنت بتسمعني؟"},
  ],
  mistakes:[
    {wrong:"I working now.", right:"I am working now.", note:"الـ ing لوحدها مش كفاية، لازم am/is/are."},
    {wrong:"He is go to school.", right:"He is going to school.", note:"بعد is الفعل بياخد ing."},
    {wrong:"I am want water.", right:"I want water.", note:"want من الأفعال اللي مابتاخدش ing."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"Look! It ___ raining.", opts:["is","are","am","do"], a:0, ex:"it → is."},
    {q:"اختار الصح:", en:"We ___ a new project this week.", opts:["start","are starting","starting","starts"], a:1, ex:"حاجة بتحصل الفترة دي → are starting."},
    {q:"اختار الصح:", en:"___ he sleeping?", opts:["Does","Is","Do","Are"], a:1, ex:"سؤال مستمر مع he → Is."},
    {q:"اختار الصح:", en:"I ___ what you mean.", opts:["am understanding","understand","understanding","understands"], a:1, ex:"understand مابتاخدش ing."},
  ]
},
{
  id:'past-simple', title:'الدرس 4: الماضي البسيط Past Simple',
  intro:'للحاجة اللي حصلت وخلصت في الماضي: رحت، شفت، اشتريت. الكلمات الدالة عليه: yesterday, last week, ago.',
  rules:[
    'الأفعال المنتظمة بيتحط لها <b>ed</b>: work → worked, play → played.',
    'أفعال شاذة لازم تتحفظ: go → went, eat → ate, buy → bought, see → saw, come → came.',
    'النفي بـ didn\'t والفعل بيرجع لأصله: <span dir="ltr">I didn\'t go</span> مش didn\'t went.',
    'السؤال بـ Did: <span dir="ltr">Did you see him?</span> والفعل بعده أصله برضه.',
  ],
  examples:[
    {en:"I went to work yesterday.", ar:"رحت الشغل إمبارح."},
    {en:"She bought a new phone last week.", ar:"هي اشترت موبايل جديد الأسبوع اللي فات."},
    {en:"We did not finish the report.", ar:"ماخلصناش التقرير."},
    {en:"Did you call the supplier?", ar:"كلمت المورد؟"},
  ],
  mistakes:[
    {wrong:"I didn't went.", right:"I didn't go.", note:"بعد didn't الفعل بيرجع للأصل."},
    {wrong:"Did you saw him?", right:"Did you see him?", note:"بعد Did الفعل أصله: see مش saw."},
    {wrong:"Yesterday I go early.", right:"Yesterday I went early.", note:"مع yesterday لازم الماضي: went."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"I ___ him yesterday.", opts:["see","saw","seen","seeing"], a:1, ex:"yesterday → ماضي: saw."},
    {q:"اختار الصح:", en:"She ___ not come to the meeting.", opts:["does","did","was","is"], a:1, ex:"النفي في الماضي → did not."},
    {q:"اختار الصح:", en:"___ they finish on time?", opts:["Do","Does","Did","Are"], a:2, ex:"سؤال في الماضي → Did."},
    {q:"اختار الصح:", en:"We ___ a lot of work last month.", opts:["do","done","did","doing"], a:2, ex:"last month → ماضي: did."},
  ]
},
{
  id:'future', title:'الدرس 5: المستقبل will و going to',
  intro:'طريقتين للمستقبل، والفرق بينهم بسيط: will للقرار اللحظي والوعود، و going to للخطة اللي خدتها قبل كده.',
  rules:[
    '<b>will</b> + الفعل في الأصل: قرار في لحظة الكلام أو وعد → <span dir="ltr">I will help you</span>.',
    '<b>going to</b> + الفعل: خطة متقررة من قبل → <span dir="ltr">I am going to visit Alex tomorrow</span>.',
    'النفي: won\'t / not going to → <span dir="ltr">I won\'t be late</span>.',
    'السؤال: <span dir="ltr">Will you come? Are you going to travel?</span>',
  ],
  examples:[
    {en:"I will call you tonight.", ar:"هكلمك بالليل."},
    {en:"We are going to start a new project.", ar:"هنبدأ مشروع جديد (خطة)."},
    {en:"She will not forget.", ar:"هي مش هتنسى."},
    {en:"Are you going to apply for the job?", ar:"هتقدم على الشغلانة؟"},
  ],
  mistakes:[
    {wrong:"I will to go.", right:"I will go.", note:"بعد will الفعل من غير to."},
    {wrong:"I going to study.", right:"I am going to study.", note:"لازم am/is/are قبل going to."},
    {wrong:"Will you to help me?", right:"Will you help me?", note:"بعد Will مفيش to."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"I promise I ___ be on time.", opts:["will","going to","am","would"], a:0, ex:"وعد → will."},
    {q:"اختار الصح:", en:"We ___ travel next month. We booked already!", opts:["will","are going to","going","would"], a:1, ex:"خطة محجوزة → going to."},
    {q:"اختار الصح:", en:"He ___ not come tomorrow.", opts:["will","is","does","going"], a:0, ex:"will not = won't."},
    {q:"اختار الصح:", en:"___ you going to help me?", opts:["Will","Are","Do","Did"], a:1, ex:"Are you going to..."},
  ]
},
{
  id:'negation', title:'الدرس 6: النفي don\'t / doesn\'t / didn\'t',
  intro:'النفي في الإنجليزي سهل لو فهمت إن فيه "فعل مساعد" بيشيل النفي، والفعل الأساسي بيرجع لأصله.',
  rules:[
    'مضارع بسيط: don\'t (مع I/you/we/they) و doesn\'t (مع he/she/it).',
    'ماضي: didn\'t مع الكل، والفعل يرجع أصله: <span dir="ltr">I didn\'t go</span>.',
    'مع am/is/are و can/will من غير do: <span dir="ltr">I am not, she can\'t, they won\'t</span>.',
    'ممنوع نفين في جملة واحدة: <span dir="ltr">I don\'t know anything</span> مش I don\'t know nothing.',
  ],
  examples:[
    {en:"I do not like noise.", ar:"مابحبش الزعيق."},
    {en:"He does not work here.", ar:"هو مش شغال هنا."},
    {en:"They did not answer my call.", ar:"ماردوش على مكالمتي."},
    {en:"She cannot come today.", ar:"هي مش تقدر تيجي النهارده."},
  ],
  mistakes:[
    {wrong:"He don't like it.", right:"He doesn't like it.", note:"he/she/it → doesn't."},
    {wrong:"I no have money.", right:"I don't have money.", note:"مفيش no قبل الفعل؛ بنستخدم don't."},
    {wrong:"She didn't came.", right:"She didn't come.", note:"بعد didn't الفعل أصله."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"She ___ speak French.", opts:["don't","doesn't","isn't","not"], a:1, ex:"she → doesn't."},
    {q:"اختار الصح:", en:"I ___ see him yesterday.", opts:["don't","doesn't","didn't","am not"], a:2, ex:"ماضي → didn't."},
    {q:"اختار الصح:", en:"They ___ ready yet.", opts:["don't","aren't","doesn't","didn't"], a:1, ex:"مع صفة بدون فعل → aren't."},
    {q:"اختار الصح:", en:"We ___ go there last week.", opts:["don't","doesn't","didn't","aren't"], a:2, ex:"last week → didn't."},
  ]
},
{
  id:'questions', title:'الدرس 7: تكوين الأسئلة',
  intro:'السؤال في الإنجليزي له ترتيب ثابت: أداة السؤال + فعل مساعد + فاعل + فعل. أدوات السؤال: What (إيه/ما)، Where (فين)، When (إمتى)، Why (ليه)، Who (مين)، How (إزاي)، How much/many (بكام/قد إيه).',
  rules:[
    'في المضارع البسيط: <span dir="ltr">What do you want? Where does he live?</span>',
    'في الماضي: <span dir="ltr">When did you arrive?</span>',
    'مع am/is/are من غير مساعد: <span dir="ltr">Where are you? What is this?</span>',
    'أسئلة نعم/لا بتبدأ بالمساعد بس: <span dir="ltr">Do you agree? Are you sure?</span>',
  ],
  examples:[
    {en:"What do you do?", ar:"بتشتغل إيه؟"},
    {en:"Where does the manager work?", ar:"المدير بيشتغل فين؟"},
    {en:"Why did you leave early?", ar:"ليه مشيت بدري؟"},
    {en:"How long have you worked here?", ar:"بتشتغل هنا من قد إيه؟"},
  ],
  mistakes:[
    {wrong:"What you want?", right:"What do you want?", note:"ناقص الفعل المساعد do."},
    {wrong:"Where does he lives?", right:"Where does he live?", note:"بعد does الفعل بيرجع أصله."},
    {wrong:"Why you are late?", right:"Why are you late?", note:"مع are الترتيب: Why are you..."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"___ do you live?", opts:["What","Where","Why","Who"], a:1, ex:"السؤال عن المكان → Where."},
    {q:"اختار الصح:", en:"___ did she say?", opts:["Where","When","What","How"], a:2, ex:"السؤال عن الكلام → What."},
    {q:"اختار الصح:", en:"How ___ does it cost?", opts:["many","much","long","often"], a:1, ex:"السعر → How much."},
    {q:"اختار الصح:", en:"___ are you late?", opts:["Why","What","Who","Where"], a:0, ex:"السؤال عن السبب → Why."},
  ]
},
{
  id:'articles', title:'الدرس 8: a / an / the',
  intro:'العربي عنده "ال" بس، الإنجليزي عنده تلاتة. القاعدة الذهبية: حاجة عامة أو أول مرة تتذكر = a/an، حاجة معروفة أو اتكلمنا عنها = the.',
  rules:[
    '<b>a</b> قبل الحرف الساكن: a car, a book, a university (بتتنطق يو).',
    '<b>an</b> قبل حرف متحرك بالنطق: an apple, an hour (الـ h ساكتة).',
    '<b>the</b> لما السامع يعرف إنت بتتكلم عن إيه بالظبط: <span dir="ltr">The manager called me</span>.',
    'الجمع والأسماء العامة من غير أداة: <span dir="ltr">I like tea, Cats are cute</span>.',
  ],
  examples:[
    {en:"I need a pen.", ar:"محتاج قلم (أي قلم)."},
    {en:"She ate an apple.", ar:"هي أكلت تفاحة."},
    {en:"The report is ready.", ar:"التقرير جاهز (تقرير معروف)."},
    {en:"I bought a car. The car is red.", ar:"اشتريت عربية. العربية حمرا."},
  ],
  mistakes:[
    {wrong:"I am a engineer.", right:"I am an engineer.", note:"engineer بتبدأ بحرف متحرك → an."},
    {wrong:"The life is beautiful.", right:"Life is beautiful.", note:"الكلام العام عن الحياة من غير the."},
    {wrong:"I need the pen (أي قلم).", right:"I need a pen.", note:"أول ذكر وحاجة غير محددة → a."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"She is ___ honest person.", opts:["a","an","the","-"], a:1, ex:"honest الـ h ساكتة → an."},
    {q:"اختار الصح:", en:"___ sun rises in the east.", opts:["A","An","The","-"], a:2, ex:"حاجة وحيدة معروفة → The."},
    {q:"اختار الصح:", en:"I saw ___ dog in the street.", opts:["a","an","the","-"], a:0, ex:"أول ذكر → a."},
    {q:"اختار الصح:", en:"He plays ___ football every Friday.", opts:["a","an","the","-"], a:3, ex:"الألعاب الرياضية من غير أداة."},
  ]
},
{
  id:'prepositions', title:'الدرس 9: حروف الجر in / on / at',
  intro:'أكتر حاجة بتتلخبط، بس فيه خريطة بسيطة: at للنقطة المحددة، on للسطح واليوم، in للمكان الكبير والفترة الطويلة.',
  rules:[
    '<b>at</b>: ساعة محددة ومكان كنقطة → <span dir="ltr">at 5 o\'clock, at the door, at work</span>.',
    '<b>on</b>: أيام وأسطح → <span dir="ltr">on Sunday, on the table, on the wall</span>.',
    '<b>in</b>: شهور وسنين وأماكن مغلقة → <span dir="ltr">in March, in 2026, in Cairo, in the car</span>.',
    'تعبيرات ثابتة: at night, in the morning, on the weekend (أمريكي).',
  ],
  examples:[
    {en:"The meeting is at 3 o'clock.", ar:"الاجتماع الساعة 3."},
    {en:"I was born on Friday.", ar:"اتولدت يوم جمعة."},
    {en:"We travel in December.", ar:"بنسافر في ديسمبر."},
    {en:"The file is on my desk.", ar:"الملف على مكتبي."},
  ],
  mistakes:[
    {wrong:"In Sunday...", right:"On Sunday...", note:"الأيام دايماً on."},
    {wrong:"At the morning...", right:"In the morning...", note:"الصبح = in the morning."},
    {wrong:"I live at Cairo.", right:"I live in Cairo.", note:"المدن والبلاد → in."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"The party is ___ Saturday.", opts:["in","on","at","by"], a:1, ex:"اليوم → on."},
    {q:"اختار الصح:", en:"She wakes up ___ 6 a.m.", opts:["in","on","at","to"], a:2, ex:"الساعة → at."},
    {q:"اختار الصح:", en:"We met ___ 2020.", opts:["in","on","at","from"], a:0, ex:"السنة → in."},
    {q:"اختار الصح:", en:"The keys are ___ the table.", opts:["in","on","at","by"], a:1, ex:"على سطح → on."},
  ]
},
{
  id:'comparatives', title:'الدرس 10: المقارنة والتفضيل',
  intro:'لما تقارن بين حاجتين أو تقول "الأحسن" و"الأكبر". القاعدة على عدد مقاطع الصفة.',
  rules:[
    'صفة قصيرة (مقطع واحد): نضيف <b>er</b> → tall → taller, fast → faster. ومع than: <span dir="ltr">He is taller than me</span>.',
    'صفة طويلة: نحط <b>more</b> قبلها → more expensive, more important.',
    'التفضيل: القصيرة تاخد <b>the ... est</b> → the fastest، والطويلة <b>the most</b> → the most expensive.',
    'شواذ مشهورة: good → better → the best، bad → worse → the worst، many/much → more → the most.',
  ],
  examples:[
    {en:"This offer is better than that one.", ar:"العرض ده أحسن من ده."},
    {en:"My car is faster than yours.", ar:"عربيتي أسرع من عربيتك."},
    {en:"This is the most expensive item.", ar:"ده أغلى صنف."},
    {en:"She is the best engineer in the team.", ar:"هي أحسن مهندسة في الفريق."},
  ],
  mistakes:[
    {wrong:"More better.", right:"Better.", note:"better لوحدها كفاية، more better غلط."},
    {wrong:"The most big.", right:"The biggest.", note:"big قصيرة → biggest."},
    {wrong:"He is tall than me.", right:"He is taller than me.", note:"المقارنة لازم er: taller."},
  ],
  quiz:[
    {q:"اختار الصح:", en:"English is ___ than I thought.", opts:["easy","easier","easiest","more easy"], a:1, ex:"مقارنة → easier."},
    {q:"اختار الصح:", en:"This is ___ movie I have ever seen.", opts:["good","better","the best","best"], a:2, ex:"تفضيل → the best."},
    {q:"اختار الصح:", en:"My phone is ___ than yours.", opts:["expensive","more expensive","most expensive","expensiver"], a:1, ex:"صفة طويلة → more expensive."},
    {q:"اختار الصح:", en:"Today is ___ day of the year.", opts:["hot","hotter","the hottest","most hot"], a:2, ex:"تفضيل قصير → the hottest."},
  ]
},
];

/* ============ قواعد التصحيح التلقائي للمحادثة ============ */
const CORRECTION_RULES = [
  {re:/\bi am agree\b/i, fix:"I agree", note:"agree معناها أوافق، مابتحتاجش am قبلها."},
  {re:/\bi am not agree\b/i, fix:"I don't agree", note:"نفي agree بيبقى I don't agree."},
  {re:/\b(he|she|it) don't\b/i, fix:"$1 doesn't", note:"مع he/she/it بنستخدم doesn't مش don't."},
  {re:/\b(he|she|it) (go|do|have|like|want|need|work|play|speak|eat|drink|live)\b(?!\s*(s|es|ing))/i, fix:"$1 $2s", note:"مع he/she/it في المضارع البسيط الفعل بياخد s."},
  {re:/\bi have (\d+) years\b/i, fix:"I am $1 years old", note:"العمر بالإنجليزي بـ am مش have: I am 30 years old."},
  {re:/\bmy old is\b/i, fix:"I am ... years old", note:"قول I am 30 years old مش my old is 30."},
  {re:/\bpeoples\b/i, fix:"people", note:"people أصلاً جمع، مابتاخدش s."},
  {re:/\badvices\b/i, fix:"advice", note:"advice مابتتجمعش، زي information."},
  {re:/\binformations\b/i, fix:"information", note:"information مابتتجمعش."},
  {re:/\bmore better\b/i, fix:"better", note:"better لوحدها كفاية."},
  {re:/\bmore easier\b/i, fix:"easier", note:"easier لوحدها كفاية."},
  {re:/\bmore faster\b/i, fix:"faster", note:"faster لوحدها كفاية."},
  {re:/\bi (didn't|did not) (went|saw|ate|bought|came|took|wrote|spoke|did)\b/i, fix:"I $1 go/see/eat/buy/come/take/write/speak/do", note:"بعد didn't الفعل بيرجع لأصله (المصدر)."},
  {re:/\bcan you to\b/i, fix:"can you", note:"بعد can الفعل من غير to."},
  {re:/\bmust to\b/i, fix:"must", note:"بعد must الفعل من غير to."},
  {re:/\bi need (go|buy|see|talk|ask|send|check|call)\b/i, fix:"I need to $1", note:"بعد need بنحط to قبل الفعل."},
  {re:/\bi want (go|buy|see|talk|ask|send|check|call|learn|work)\b/i, fix:"I want to $1", note:"بعد want بنحط to قبل الفعل."},
  {re:/\bi am boring\b/i, fix:"I am bored", note:"bored = زهقان، boring = مُمل (للحاجة مش للشخص)."},
  {re:/\bi very like\b/i, fix:"I like ... very much", note:"الترتيب: I like it very much."},
  {re:/\bmake (a )?photo\b/i, fix:"take a photo", note:"الصورة بناخدها مش بنعملها: take a photo."},
  {re:/\bopen the (light|tv|air ?condition)\b/i, fix:"turn on the $1", note:"الأجهزة بنفتحها بـ turn on."},
  {re:/\bclose the (light|tv|air ?condition)\b/i, fix:"turn off the $1", note:"الأجهزة بنقفلها بـ turn off."},
  {re:/\bhow much time\b/i, fix:"how long", note:"عن المدة بنسأل بـ How long."},
  {re:/\bfrom (\d+|two|three|four|five|six|seven|many) (day|week|month|year)s? ago\b/i, fix:"$1 $2s ago", note:"ago بتيجي في الآخر: two days ago."},
  {re:/\bi am (working|living|staying) here from\b/i, fix:"I have been $1 here for/since", note:"لمدة لحد دلوقتي → have been + for/since."},
  {re:/\bshe say\b/i, fix:"she says", note:"she في المضارع → says."},
  {re:/\bhe don't know\b/i, fix:"he doesn't know", note:"he → doesn't."},
  {re:/\bis you\b/i, fix:"are you", note:"you دايماً معاها are."},
  {re:/\bi is\b/i, fix:"I am", note:"I دايماً معاها am."},
  {re:/\byou is\b/i, fix:"you are", note:"you دايماً are."},
];

/* ============ سيناريوهات المحادثة (محرك قواعد - يعمل بدون إنترنت) ============ */
const CONVO_SCENARIOS = {
beginner: [
  { id:'intro', title:'التعارف', icon:'👋', steps:[
    {ai:"Hello! What is your name?", hint:"قول اسمك: My name is ...", expect:["my name is","i am","i'm","name"]},
    {ai:"Nice to meet you! Where are you from?", hint:"قول بلدك: I am from Egypt", expect:["from","egypt","cairo","giza","alex"]},
    {ai:"Great! How old are you?", hint:"قول عمرك: I am 30 years old", expect:["i am","i'm","years old","years"]},
    {ai:"What do you do? Are you a student or do you work?", hint:"قول شغلك: I work in... / I am a ...", expect:["work","student","i am","i'm","engineer","teacher","manager"]},
    {ai:"Interesting! Do you like your job?", hint:"جاوب: Yes, I do / No, I don't", expect:["yes","no","like","love","do","don't"]},
    {ai:"Very good! It was nice talking to you. Goodbye!", hint:"قول: Nice talking to you too / Goodbye", expect:["nice","goodbye","bye","too","thank"]},
  ]},
  { id:'cafe', title:'في الكافيه', icon:'☕', steps:[
    {ai:"Hello sir! Welcome. What would you like to drink?", hint:"اطلب: I would like ... / Can I have ...", expect:["would like","can i have","tea","coffee","want","please"]},
    {ai:"Anything to eat with it?", hint:"جاوب: Yes, ... please / No, thank you", expect:["yes","no","thank","cake","sandwich","nothing"]},
    {ai:"Sure. Small, medium, or large?", hint:"اختار الحجم: Medium, please", expect:["small","medium","large","please"]},
    {ai:"OK! For here or to go?", hint:"قول: For here / To go", expect:["here","to go","take"]},
    {ai:"That will be fifty pounds. How would you like to pay?", hint:"قول: Cash, please / By card", expect:["cash","card","pay","money"]},
    {ai:"Here you are. Enjoy your drink!", hint:"قول: Thank you very much", expect:["thank","thanks"]},
  ]},
  { id:'day', title:'يومك بيمشي إزاي', icon:'🌞', steps:[
    {ai:"Good morning! What time do you wake up every day?", hint:"قول: I wake up at ...", expect:["wake","at","o'clock","6","7","8","nine","seven"]},
    {ai:"Do you drink tea or coffee in the morning?", hint:"قول: I drink tea/coffee", expect:["tea","coffee","drink","both"]},
    {ai:"How do you go to work? By car or by bus?", hint:"قول: I go by car / by bus / I drive", expect:["car","bus","drive","metro","taxi","walk"]},
    {ai:"What time do you finish work?", hint:"قول: I finish at ...", expect:["finish","at","five","six","o'clock","5","6"]},
    {ai:"What do you do in the evening?", hint:"قول حاجة بتحبها: I watch TV / I play football...", expect:["watch","play","read","go","visit","sleep","gym"]},
  ]},
],
intermediate: [
  { id:'job', title:'مقابلة عمل', icon:'💼', steps:[
    {ai:"Good morning. Please, tell me about yourself.", hint:"قول اسمك وخبرتك: My name is... I have ... years of experience in...", expect:["name","experience","years","work","i am","i have"]},
    {ai:"Why do you want to work with us?", hint:"قول سبب: Because I want to grow / I like this field...", expect:["because","want","like","grow","learn","company","develop"]},
    {ai:"What are your strengths?", hint:"قول نقط قوتك: I am hard-working / I learn fast...", expect:["i am","i can","good at","hard","fast","organized","team"]},
    {ai:"What is a mistake you made at work, and what did you learn?", hint:"احكي بصراحة: Once, I ... and I learned to ...", expect:["i ","learned","mistake","once","when","forgot","learn"]},
    {ai:"What salary do you expect?", hint:"قول: I expect around ... / I am open to discussion", expect:["expect","salary","pounds","around","open","discuss"]},
    {ai:"Do you have any questions for us?", hint:"اسأل: Yes, what are the working hours? / No, thank you", expect:["yes","no","question","hours","when","what"]},
  ]},
  { id:'supplier', title:'مكالمة مع مورد', icon:'📦', steps:[
    {ai:"Hello, this is Delta Supplies. How can I help you?", hint:"عرّف بنفسك: Hello, this is ... from ... I am calling about...", expect:["hello","this is","calling","about","order","price","quote"]},
    {ai:"Sure. Which items do you need, and what quantities?", hint:"حدد الأصناف والكميات: We need 100 pieces of ...", expect:["need","pieces","items","quantity","kg","boxes","want"]},
    {ai:"OK. When do you need the delivery?", hint:"حدد ميعاد: We need it by next week / as soon as possible", expect:["need","by","next","week","soon","urgent","friday"]},
    {ai:"Our price is 45 pounds per piece. Is that OK for you?", hint:"فاوض: Can you give us a better price? / That is a bit high", expect:["price","discount","high","better","expensive","ok","accept"]},
    {ai:"I can offer 42 if you order 200 pieces. What do you think?", hint:"جاوب: That sounds good / Let me check and call you back", expect:["good","agree","ok","check","call you back","deal","accept"]},
    {ai:"Great. I will send you the offer by email today.", hint:"قول: Perfect, thank you. I will wait for it", expect:["thank","perfect","great","email","wait"]},
  ]},
  { id:'doctor', title:'عند الدكتور', icon:'🩺', steps:[
    {ai:"Good afternoon. What seems to be the problem?", hint:"اوصف اللي بتحسه: I have a headache / I feel tired...", expect:["have","feel","pain","headache","tired","sick","stomach"]},
    {ai:"How long have you felt like this?", hint:"قول المدة: For two days / Since yesterday", expect:["for","since","days","yesterday","week"]},
    {ai:"Do you have a fever? Did you take any medicine?", hint:"جاوب: Yes, I took ... / No, nothing", expect:["yes","no","took","medicine","fever","nothing","panadol"]},
    {ai:"OK. I will give you medicine twice a day. Do you have any allergies?", hint:"جاوب: No, I don't / Yes, I am allergic to ...", expect:["no","yes","allergic","allergy","don't"]},
    {ai:"Rest well and drink a lot of water. Anything else?", hint:"قول: No, thank you doctor", expect:["no","thank","nothing","yes"]},
  ]},
],
advanced: [
  { id:'negotiation', title:'تفاوض على عقد', icon:'🤝', steps:[
    {ai:"Thank you for coming. We reviewed your offer, but the price is higher than our budget. What can you do about it?", hint:"اعرض حل: We can offer a discount if you increase the quantity...", expect:["discount","if","quantity","offer","reduce","budget","price"]},
    {ai:"A discount would help. But we also need 60 days payment terms, not 30.", hint:"فاوض: We can accept 45 days / 60 days is difficult because...", expect:["accept","days","difficult","45","60","terms","agree"]},
    {ai:"And what about delivery? Our project starts in June.", hint:"طمنهم: We can deliver before June / Delivery takes two weeks", expect:["deliver","before","weeks","june","guarantee","promise"]},
    {ai:"If there is a delay, what is the penalty?", hint:"وضح: We can add a penalty clause of ...%", expect:["penalty","clause","percent","delay","compensate"]},
    {ai:"OK. I think we can reach an agreement. I will prepare the contract.", hint:"اختم: Excellent. We look forward to working with you", expect:["excellent","look forward","thank","agreement","pleasure"]},
  ]},
  { id:'presentation', title:'عرض شغل قدام المدير', icon:'📊', steps:[
    {ai:"So, can you summarize the results of this quarter for us?", hint:"لخص: This quarter, costs went down by 10% because...", expect:["quarter","costs","results","increased","decreased","went","achieved"]},
    {ai:"Interesting. What was the biggest challenge?", hint:"قول التحدي: The biggest challenge was ...", expect:["challenge","problem","difficult","biggest","supplier","delay"]},
    {ai:"And how did you deal with it?", hint:"اشرح الحل: We solved it by ... / I contacted ...", expect:["solved","by","contacted","changed","fixed","managed"]},
    {ai:"What is your plan for next quarter?", hint:"قول الخطة: Next quarter, we plan to ...", expect:["plan","next","will","going to","target","improve"]},
    {ai:"Sounds good. Any support you need from management?", hint:"اطلب بوضوح: We need support in ... / It would help if...", expect:["need","support","help","budget","team","approve"]},
  ]},
  { id:'opinion', title:'مناقشة رأي', icon:'💬', steps:[
    {ai:"Some people say working from home is better than the office. What do you think?", hint:"عبّر عن رأيك: In my opinion... / I think that...", expect:["think","opinion","believe","i ","because","better"]},
    {ai:"Why do you think so?", hint:"ادعم رأيك بسبب: Because ...", expect:["because","so","when","that","if"]},
    {ai:"But some people say the office builds better teamwork. Do you agree?", hint:"وافق أو اختلف بأدب: I see your point, but... / I totally agree because...", expect:["agree","disagree","point","but","yes","no"]},
    {ai:"What is better for learning new skills: home or office?", hint:"قول رأيك مع مثال: For me, ... For example, ...", expect:["for me","example","think","learn","better","i "]},
    {ai:"Great points! It was a nice discussion.", hint:"اختم: Thank you, I enjoyed it", expect:["thank","enjoyed","nice","you too"]},
  ]},
],
};

/* بنك أسئلة المحادثة المفتوحة (يعمل بدون نت) */
const OPEN_QUESTIONS = {
  beginner: [
    "What is your favorite food?",
    "Do you have any brothers or sisters?",
    "What is your favorite color?",
    "What do you do every morning?",
    "Do you like tea or coffee?",
    "What is your favorite day of the week?",
    "Can you play any sports?",
    "What is the weather like today?",
    "Do you have a pet?",
    "What time do you sleep?",
  ],
  intermediate: [
    "What did you do last weekend?",
    "Tell me about your job. What do you do exactly?",
    "What is your favorite place in Egypt, and why?",
    "What are you going to do next Friday?",
    "Tell me about a good movie you watched.",
    "What skill do you want to learn this year?",
    "How do you usually spend your evenings?",
    "What is the best gift you ever received?",
    "If you could travel anywhere, where would you go?",
    "What was your favorite subject at school?",
  ],
  advanced: [
    "What do you think is the biggest challenge in your work?",
    "If you could change one thing about your city, what would it be?",
    "Do you think technology makes our lives better or more stressful? Why?",
    "Tell me about a difficult decision you made and how you made it.",
    "Where do you see yourself in five years?",
    "What is more important in a job: money or satisfaction? Why?",
    "How has your field changed in the last few years?",
    "What advice would you give to someone starting your career?",
    "Do you think English will stay the world's most important language?",
    "Describe a person who influenced you a lot.",
  ],
};
