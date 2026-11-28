/* سيناريوهات إضافية: 100+ موضوع في مجالات مختلفة (بدون إنترنت) */
const SC_CATS = [
  ['daily','🏠','حياة يومية'],['food','🍽️','مطاعم وأكل'],['shop','🛍️','تسوق'],
  ['travel','✈️','سفر ومواصلات'],['med','🩺','طب وصحة'],['biz','💼','شغل وبيزنس'],
  ['tech','💻','تكنولوجيا'],['edu','🎓','تعليم'],['bank','🏦','بنوك وفلوس'],
  ['sport','⚽','رياضة'],['serv','🛠️','خدمات وطوارئ'],['fun','🎉','اجتماعيات وترفيه']
];
const EXTRA_SCENARIOS = [];
function S(cat, lvl, icon, title, ...steps){
  EXTRA_SCENARIOS.push({id:cat+'-'+EXTRA_SCENARIOS.length, cat, lvl, icon, title,
    steps: steps.map(s=>({ai:s[0], hint:s[1], expect:s[2].split(',')}))});
}
/* ---------- حياة يومية ---------- */
S('daily','b','🍳','الفطار',
 ["Good morning! What do you want for breakfast?","قول: I want eggs and bread","egg,bread,cheese,tea,milk,want,like,breakfast"],
 ["Do you want tea or milk?","قول: Tea, please","tea,milk,coffee,please,juice"],
 ["How many eggs do you want?","قول: Two eggs, please","one,two,three,egg,please,1,2,3"],
 ["Here you go. Be careful, it is hot!","قول: Thank you, mom","thank,thanks,ok,hot"]);
S('daily','b','🏡','بيتي',
 ["Tell me about your home. Is it big or small?","قول: My home is big / small","big,small,home,house,flat,apartment,is"],
 ["How many rooms are there?","قول: There are four rooms","room,rooms,there,three,four,five,two,have"],
 ["What is your favorite room?","قول: My favorite room is the kitchen","favorite,room,kitchen,bedroom,living,my"],
 ["Do you live with your family?","قول: Yes, I live with my family","yes,no,live,family,alone,with"]);
S('daily','b','👨‍👩‍👧','عيلتي',
 ["Tell me about your family. How many people are in your family?","قول: There are five people in my family","people,family,five,four,three,six,there,have"],
 ["Do you have brothers or sisters?","قول: I have one brother","brother,sister,have,one,two,no"],
 ["What does your father do?","قول: My father is a teacher","father,dad,is,work,teacher,engineer,doctor,retired"],
 ["Do you like spending time with your family?","قول: Yes, I love it","yes,no,love,like,time,family"]);
S('daily','i','⏰','يوم مزدحم',
 ["You look busy today. What is your plan for the day?","قول: I have a meeting and then I will go shopping","plan,have,will,going to,meeting,shopping,work,then"],
 ["What time do you need to leave home?","قول: I need to leave at eight","leave,need,at,eight,seven,nine,o'clock"],
 ["Do you usually finish everything on your list?","قول: Not always, but I try","yes,no,not,always,usually,try,sometimes"],
 ["How do you relax after a long day?","قول: I watch TV or take a walk","relax,watch,walk,read,sleep,listen,music,tv"]);
S('daily','i','🧹','شغل البيت',
 ["The house is messy. Who cleans it in your family?","قول: My mother and I clean it","clean,mother,mom,i,we,wife,sister,everyone"],
 ["How often do you clean your room?","قول: I clean it every weekend","often,every,week,weekend,day,once,twice,clean"],
 ["What chores do you hate the most?","قول: I hate washing the dishes","hate,dislike,dishes,laundry,washing,cleaning,ironing"],
 ["Could you help me wash the dishes now?","قول: Sure, no problem","sure,ok,yes,problem,help,of course,sorry"]);
S('daily','i','🌦️','الجو',
 ["What is the weather like today?","قول: It is sunny and hot","sunny,hot,cold,rainy,cloudy,windy,weather,warm,it is"],
 ["Which season do you like the most?","قول: I like spring because it is nice","season,spring,summer,winter,autumn,like,because,favorite"],
 ["What do you wear when it is cold?","قول: I wear a jacket and a scarf","wear,jacket,coat,scarf,sweater,warm,clothes"],
 ["What will you do if it rains tomorrow?","قول: I will stay at home","will,stay,home,umbrella,if,watch,read"]);
S('daily','a','🏘️','مشكلة مع الجيران',
 ["Excuse me, I live next door. Your music was very loud last night.","اعتذر: I am so sorry, I did not know","sorry,apologize,sorry,loud,music,didn't,did not,know"],
 ["I could not sleep and I have an early job. Could you turn it down after ten?","وعد: Of course, I will keep it down after ten","of course,will,promise,sure,after ten,down,quiet"],
 ["Thank you. By the way, we are having a small party on Friday.","اعرض: You are welcome to come / I will let you know","welcome,come,invite,party,friday,let you know,thanks"],
 ["That is kind of you. Let us exchange phone numbers in case of any problem.","قول: Good idea, here is my number","number,phone,idea,sure,here,good,ok"]);
S('daily','a','🌱','عادات جديدة',
 ["I want to build healthy habits this year. What do you suggest?","اقترح: You could walk every day and sleep early","suggest,could,should,walk,sleep,early,water,exercise,eat"],
 ["That is difficult for me. How do you stay motivated?","قول: I set small goals and track them","motivated,goals,set,small,track,friend,plan,reward"],
 ["What do you do when you miss a day?","قول: I just start again the next day","miss,start,again,next,try,continue,keep"],
 ["Do you think habits can really change a life?","قول رأيك: Yes, small steps add up","yes,no,think,believe,change,steps,life,habits"]);
/* ---------- مطاعم وأكل ---------- */
S('food','b','🍕','مطعم بيتزا',
 ["Welcome to Pizza House! A table for how many?","قول: A table for two, please","table,two,three,four,one,for,please"],
 ["Here is the menu. What would you like?","قول: I would like a cheese pizza","would like,pizza,cheese,want,have,burger,pasta"],
 ["Anything to drink?","قول: A cola, please","cola,water,juice,drink,tea,please,nothing"],
 ["Your pizza is ready. Enjoy!","قول: Thank you, it looks great","thank,thanks,great,good,nice,delicious"]);
S('food','b','🍔','وجبات سريعة',
 ["Hi! Can I take your order?","قول: One burger and fries, please","burger,fries,chicken,sandwich,please,one,i want,can i"],
 ["Do you want a small or large size?","قول: Large, please","large,small,medium,please"],
 ["Is that for here or takeaway?","قول: Takeaway, please","takeaway,take away,to go,here,eat in"],
 ["That is 80 pounds. Cash or card?","قول: Card, please","cash,card,pay,please,credit"]);
S('food','b','🥗','أكل صحي',
 ["Do you eat vegetables every day?","قول: Yes, I eat vegetables every day","yes,no,eat,vegetables,every,sometimes,salad"],
 ["What is your favorite fruit?","قول: My favorite fruit is mango","favorite,fruit,mango,apple,banana,orange,grapes,like"],
 ["Do you drink enough water?","قول: I drink about six glasses","water,drink,glasses,liters,yes,no,enough"],
 ["Do you eat a lot of sweets?","قول: Sometimes, but not a lot","sweets,sugar,chocolate,sometimes,no,yes,not,lot"]);
S('food','i','📞','حجز طاولة',
 ["Good evening, Blue Nile Restaurant. How can I help you?","قول: I would like to book a table","book,reserve,table,would like,want"],
 ["For what day and what time?","قول: For Friday at eight","friday,saturday,thursday,eight,seven,nine,at,tonight,tomorrow"],
 ["How many people will there be?","قول: Six people","people,six,five,four,eight,for,we are"],
 ["May I have your name and phone number, please?","قول: My name is ... and my number is ...","name,number,phone,my,is"]);
S('food','i','😕','شكوى في المطعم',
 ["Is everything OK with your meal?","اشتكي بأدب: Actually, my food is cold","cold,actually,problem,wrong,not,food,salty,raw"],
 ["I am so sorry. Would you like me to bring a new one?","قول: Yes, please","yes,please,new,another,bring,sure"],
 ["It will take ten minutes. Can I bring you a drink while you wait?","قول: Yes, a water, please","yes,no,water,drink,juice,please,thank"],
 ["Here is your new dish. Sorry again!","قول: Thank you, it is fine now","thank,thanks,fine,good,ok,no problem"]);
S('food','i','🍰','وصفة',
 ["Your cake smells great! How did you make it?","قول: First I mixed the eggs and sugar","first,mixed,mix,eggs,sugar,flour,added,add"],
 ["Then what did you do?","قول: Then I added flour and milk","then,added,flour,milk,butter,put,poured"],
 ["How long did you bake it?","قول: I baked it for forty minutes","baked,bake,minutes,hour,oven,for,forty,thirty"],
 ["Can you give me the recipe?","قول: Sure, I will send it to you","sure,yes,send,write,recipe,of course,will"]);
S('food','i','🛵','طلب أكل دليفري',
 ["Hello, Fast Bites delivery. What is your order?","قول: I want two chicken meals","want,two,chicken,meal,order,i would like"],
 ["What is your address?","قول: It is 12 Park Street, Giza","address,street,giza,cairo,building,floor,is"],
 ["It will take about 40 minutes. Is that OK?","قول: That is fine / Can you make it faster?","fine,ok,faster,minutes,long,fast,yes"],
 ["How will you pay?","قول: I will pay cash on delivery","cash,card,pay,delivery,online,will"]);
S('food','a','🍷','عشاء عمل',
 ["Shall we order? I recommend the grilled fish here.","قول: That sounds good, I will try it","sounds good,try,recommend,fish,will,have,order"],
 ["Now, about our partnership. What are your main concerns?","اشرح: My main concern is the delivery time","concern,main,delivery,price,time,quality,worried"],
 ["I understand. We can adjust the schedule if you need.","قول: That would be very helpful","helpful,thank,appreciate,great,good,schedule,adjust"],
 ["Wonderful. Let me take care of the bill tonight.","قول: That is very kind, next time is on me","kind,thank,next time,on me,bill,generous,insist"]);
S('food','a','👨‍🍳','وجبات وحميات',
 ["I am trying to lose weight. What kind of diet do you follow?","قول: I try to eat less sugar and more protein","diet,eat,less,more,sugar,protein,follow,try"],
 ["Does it work for you?","قول: Yes, I feel more energetic","yes,no,work,feel,energy,energetic,lost,weight"],
 ["Do you ever cheat on your diet?","قول: Sometimes, on weekends","sometimes,weekend,cheat,yes,no,rarely,often"],
 ["What advice would you give to a beginner?","انصح: Start slowly and be patient","advice,start,slowly,patient,should,don't,drink,exercise"]);
/* ---------- تسوق ---------- */
S('shop','b','👕','محل ملابس',
 ["Hello! Can I help you?","قول: I am looking for a shirt","looking,shirt,need,want,jeans,dress,trousers"],
 ["What size are you?","قول: I am medium","medium,small,large,size,xl,am"],
 ["Do you want to try it on?","قول: Yes, where is the fitting room?","yes,try,fitting,room,where"],
 ["How is it? Do you like it?","قول: I like it, how much is it?","like,love,how much,price,good,small,big,fits"]);
S('shop','b','🛒','سوبر ماركت',
 ["Welcome to the supermarket. What do you need today?","قول: I need milk and bread","need,milk,bread,eggs,rice,want,buy"],
 ["The milk is on the second shelf. Anything else?","قول: Yes, where are the vegetables?","yes,no,where,vegetables,fruit,thank"],
 ["They are at the end of the aisle on the left.","قول: Thank you very much","thank,thanks,ok,great"],
 ["Do you have a bag or do you want one?","قول: I want a bag, please","bag,want,have,please,need,no"]);
S('shop','b','🎁','شراء هدية',
 ["Who is the gift for?","قول: It is for my mother","for,mother,father,friend,sister,brother,wife,my"],
 ["What does she like?","قول: She likes flowers and perfume","likes,flowers,perfume,books,bags,she,loves"],
 ["How much do you want to spend?","قول: About 500 pounds","about,pounds,spend,500,hundred,less,around"],
 ["Do you want it gift-wrapped?","قول: Yes, please","yes,no,please,wrap,thank"]);
S('shop','i','💬','تفاوض على السعر',
 ["This carpet is 2000 pounds. It is handmade.","قول: That is expensive, can you give me a discount?","expensive,discount,cheaper,price,high,can you,less"],
 ["I can do 1800 for you.","قول: Can you do 1500?","1500,fifteen,can you,lower,less,cheaper,last price"],
 ["My last price is 1650.","قول: OK, I will take it","ok,take,deal,agree,fine,accept,think"],
 ["Cash or card?","قول: Cash, please","cash,card,pay,please"]);
S('shop','i','📦','إرجاع منتج',
 ["How can I help you today?","قول: I want to return this jacket","return,exchange,jacket,want,bought,refund"],
 ["What is the problem with it?","قول: It is too small for me","small,big,broken,problem,size,wrong,tight,color"],
 ["Do you have the receipt?","قول: Yes, here it is","yes,no,receipt,here,lost"],
 ["Would you like a refund or a different size?","قول: A different size, please","refund,different,size,exchange,money,please"]);
S('shop','i','🛍️','تسوق أونلاين',
 ["Have you ever bought anything online?","قول: Yes, I bought shoes online","yes,no,bought,online,shoes,phone,never,once"],
 ["How was the delivery?","قول: It arrived after three days","delivery,arrived,days,late,fast,took,good,week"],
 ["Was the product as described?","قول: Yes, it was exactly the same","yes,no,same,different,as,photo,described,quality"],
 ["Do you trust online shopping?","قول رأيك: I trust it if the site is known","trust,safe,site,reviews,careful,if,yes,no,think"]);
S('shop','a','🏠','شراء عفش',
 ["Welcome to the furniture showroom. Are you furnishing a new place?","قول: Yes, I just moved into a new flat","yes,moved,new,flat,apartment,house,furnish"],
 ["What are you looking for first?","قول: A sofa and a dining table","sofa,table,bed,looking,need,dining,wardrobe"],
 ["This sofa comes with a two-year warranty. Delivery is free above 10,000.","اسأل: Does the warranty cover damage?","warranty,cover,damage,delivery,free,how long,does"],
 ["We can deliver next Tuesday if you pay a deposit today.","قول: How much is the deposit?","deposit,how much,percent,pay,tuesday,fine,ok"]);
S('shop','a','💻','مقارنة منتجات',
 ["Which of these two phones are you thinking about?","قارن: This one has a better camera but it is more expensive","better,more,expensive,cheaper,camera,battery,than,this one"],
 ["Which feature matters most to you?","قول: Battery life matters most","battery,camera,price,screen,matters,important,most"],
 ["Then I recommend this one. It lasts two days on one charge.","قول: That is impressive, I will take it","impressive,take,buy,great,good,will,sounds"],
 ["Would you like to add a case and a screen protector?","قول: Just the case, please","case,protector,yes,no,just,only,please"]);
/* ---------- سفر ومواصلات ---------- */
S('travel','b','✈️','في المطار',
 ["Good morning. Passport and ticket, please.","قول: Here you are","here,you are,passport,ticket,thank"],
 ["Do you have any bags to check in?","قول: Yes, one bag","yes,no,one,bag,two,suitcase"],
 ["Do you prefer a window or an aisle seat?","قول: A window seat, please","window,aisle,seat,please"],
 ["Here is your boarding pass. Gate 12. Have a nice flight!","قول: Thank you very much","thank,thanks,you too,great"]);
S('travel','b','🚕','تاكسي',
 ["Hello! Where do you want to go?","قول: To the airport, please","airport,please,go,to,station,hotel,mall"],
 ["OK. Do you have any bags?","قول: Yes, two bags","yes,no,bag,two,one,suitcase"],
 ["It will take about thirty minutes.","قول: OK, no problem","ok,fine,no problem,thank,good,fast"],
 ["Here we are. That is 150 pounds.","قول: Here you are, keep the change","here,keep,change,thank,pay,ok"]);
S('travel','b','🚌','سؤال عن طريق',
 ["Excuse me, can I help you?","قول: Where is the train station?","where,station,train,bus,hotel,excuse"],
 ["Go straight and turn left at the traffic light.","قول: Is it far from here?","far,near,close,is it,how"],
 ["No, it is only five minutes on foot.","قول: Thank you so much","thank,thanks,great,ok"],
 ["You are welcome. Have a nice day!","قول: You too, goodbye","you too,bye,goodbye,thanks,nice"]);
S('travel','i','🏨','حجز فندق',
 ["Welcome to Sunrise Hotel. Do you have a reservation?","قول: Yes, under the name ...","yes,reservation,name,booked,under,no"],
 ["How many nights will you stay?","قول: Three nights","nights,three,two,four,five,week,stay"],
 ["Would you like breakfast included?","قول: Yes, and what time is it?","yes,no,breakfast,time,included,what time"],
 ["Here is your key. Your room is on the fifth floor.","قول: Thank you, is there Wi-Fi?","thank,wifi,wi-fi,internet,key,floor,where"]);
S('travel','i','🧳','ضاع شنطتي',
 ["Can I help you, sir?","قول: My suitcase did not arrive","suitcase,bag,luggage,lost,arrive,missing,did not"],
 ["What does it look like?","وصف: It is big and black with a red tag","big,black,red,small,blue,tag,color,suitcase,it is"],
 ["Which flight were you on?","قول: Flight 245 from Dubai","flight,from,dubai,london,number,245"],
 ["We will call you when we find it. Can you give me your address?","قول: Sure, I am staying at ...","address,staying,hotel,sure,phone,number,call"]);
S('travel','i','🚆','قطر',
 ["Next, please! Where are you traveling?","قول: A ticket to Alexandria, please","ticket,alexandria,aswan,luxor,cairo,to,please"],
 ["One way or return?","قول: Return, please","return,one way,round,please,back"],
 ["First class or second class?","قول: Second class","first,second,class,cheap,please"],
 ["The train leaves at 8 from platform 3.","قول: Thank you, how long is the trip?","thank,how long,trip,hours,platform,leaves"]);
S('travel','a','🗺️','تخطيط رحلة',
 ["I am planning a trip abroad. Where would you recommend?","اقترح: I would recommend Turkey because it is beautiful","recommend,suggest,turkey,italy,spain,because,beautiful,would"],
 ["What is the best season to go there?","قول: Spring is the best time to visit","season,spring,summer,autumn,best,time,visit"],
 ["How long should I stay to see the main places?","قول: About a week is enough","week,days,enough,long,should,about,five,ten"],
 ["Any tips to save money on the trip?","انصح: Book early and use public transport","book,early,public,transport,save,cheap,hostel,tips"]);
S('travel','a','🛂','جوازات وجمارك',
 ["Good evening. What is the purpose of your visit?","قول: I am here for business","business,tourism,visit,holiday,work,study,conference,tourist"],
 ["How long do you plan to stay?","قول: For ten days","days,week,stay,plan,ten,five,month,for"],
 ["Where will you be staying?","قول: At the Hilton hotel","hotel,staying,hilton,friend,apartment,at,with"],
 ["Do you have anything to declare?","قول: No, nothing to declare","no,nothing,declare,yes,just,personal"]);
/* ---------- طب وصحة ---------- */
S('med','b','🤒','عندي برد',
 ["You do not look well. What is wrong?","قول: I have a cold","cold,have,sick,flu,fever,wrong,feel"],
 ["Do you have a sore throat?","قول: Yes, and a cough","yes,no,throat,cough,sore,headache"],
 ["You should stay in bed and drink warm drinks.","قول: OK, thank you","ok,thank,thanks,will,yes"],
 ["Take this medicine three times a day.","قول: After food or before food?","after,before,food,when,how,thank"]);
S('med','b','🦷','دكتور الأسنان',
 ["Hello. What is the problem?","قول: I have a toothache","toothache,tooth,pain,hurts,have"],
 ["Which tooth hurts?","قول: This one, on the left","left,right,this,one,tooth,bottom,top,back"],
 ["Open your mouth, please. You have a small hole.","قول: Do I need a filling?","filling,need,do i,fix,hole,pain,hurt"],
 ["Yes. It will take only twenty minutes.","قول: OK, please start","ok,start,fine,please,yes,go"]);
S('med','b','💊','في الصيدلية',
 ["Hello, how can I help you?","قول: I need medicine for headache","need,medicine,headache,pain,want,something"],
 ["Do you have any allergies?","قول: No, I do not","no,yes,allergy,allergic,don't,do not"],
 ["Take one pill after meals, twice a day.","قول: How many days?","how many,days,long,week,when"],
 ["For three days. That is 40 pounds.","قول: Here you are, thanks","here,thank,thanks,pay,cash,card"]);
S('med','i','📅','حجز دكتور',
 ["Good morning, City Clinic. How can I help?","قول: I want to make an appointment","appointment,book,see,doctor,make,want,would like"],
 ["Which doctor do you want to see?","قول: A heart specialist","specialist,heart,doctor,dr,skin,eye,bones,general"],
 ["Is Tuesday at 5 pm OK for you?","قول: Tuesday is fine / Do you have an earlier time?","tuesday,fine,ok,earlier,later,another,no,yes"],
 ["Please come ten minutes early and bring your ID.","قول: Sure, thank you","sure,ok,thank,will,yes,early"]);
S('med','i','🏥','غرفة الطوارئ',
 ["Emergency room. What happened?","قول: I fell down and hurt my arm","fell,hurt,arm,leg,accident,pain,cut,burn"],
 ["Can you move your fingers?","قول: Yes, but it hurts a lot","yes,no,hurts,pain,move,little,lot"],
 ["We need to take an X-ray. Are you allergic to anything?","قول: No, nothing","no,nothing,allergic,yes,don't,x-ray"],
 ["It is just a small fracture. We will put a cast on it.","قول: How long will I wear it?","how long,wear,weeks,cast,days,month,when"]);
S('med','i','🧠','نوم وتوتر',
 ["You look tired. Are you sleeping well?","قول: Not really, I sleep only four hours","not,sleep,hours,four,five,tired,bad,no"],
 ["Why do you think that happens?","قول: I am stressed because of work","stressed,stress,work,because,phone,worry,exam,busy"],
 ["I advise you to avoid coffee at night and exercise more.","قول: That is a good idea, I will try","good idea,try,will,ok,thank,sure"],
 ["Come back after two weeks and we will see.","قول: OK, see you then","ok,see you,thank,fine,weeks"]);
S('med','a','📋','نتيجة تحاليل',
 ["Your test results are back. Overall they look fine, but your sugar is a little high.","اسأل: Is it serious? What should I do?","serious,what,should,do,worry,problem,high"],
 ["It is not serious yet, but you need to change your diet.","اسأل: Which foods should I avoid?","avoid,foods,sugar,sweets,rice,should,which,eat"],
 ["Also, walk at least thirty minutes every day.","قول: I will start from tomorrow","start,tomorrow,will,walk,promise,today,try"],
 ["Let us repeat the test in three months.","قول: Sure, I will book an appointment","sure,book,appointment,will,ok,thank,months"]);
S('med','a','🩺','شرح أعراض بالتفصيل',
 ["Tell me more about your pain. When did it start?","وصف: It started two days ago after dinner","started,ago,after,dinner,two,days,yesterday,morning"],
 ["Is the pain constant or does it come and go?","قول: It comes and goes, mostly at night","comes,goes,constant,night,mostly,always,sometimes"],
 ["Does anything make it better or worse?","قول: It gets worse when I eat spicy food","worse,better,when,eat,spicy,food,lying,walking"],
 ["I will order some tests and prescribe something for now.","قول: Thank you doctor, I appreciate it","thank,appreciate,doctor,ok,great"]);
/* ---------- شغل وبيزنس ---------- */
S('biz','b','📞','مكالمة شغل',
 ["Hello, ABC Company. How can I help you?","قول: Can I speak to Mr. Ahmed, please?","speak,mr,ahmed,please,can i,manager"],
 ["I am sorry, he is in a meeting. Can I take a message?","قول: Yes, please tell him I called","yes,message,tell,called,please,call back"],
 ["May I have your name and number?","قول: My name is ... and my number is ...","name,number,my,is,phone"],
 ["OK, I will give him the message.","قول: Thank you, goodbye","thank,goodbye,bye,thanks"]);
S('biz','b','🏢','أول يوم في الشغل',
 ["Welcome to the team! Let me show you your desk.","قول: Thank you, it is nice","thank,nice,great,good,welcome"],
 ["Here is your computer. Do you need anything else?","قول: Yes, I need a pen and paper","yes,need,pen,paper,password,no,please"],
 ["Lunch is at one o'clock. Do you want to eat with us?","قول: Yes, I would love to","yes,love,sure,ok,thank,no"],
 ["Great. Ask me if you have any questions.","قول: OK, thank you for your help","ok,thank,thanks,help,will"]);
S('biz','b','📧','إيميل وملفات',
 ["Did you send the email to the manager?","قول: Yes, I sent it this morning","yes,no,sent,morning,not yet,will,today"],
 ["Did you attach the file?","قول: Yes, the file is attached","yes,no,attached,file,forgot,sorry"],
 ["Please print two copies of the report.","قول: Sure, I will do it now","sure,ok,print,will,now,copies"],
 ["Thanks! Put them on my desk.","قول: OK, no problem","ok,no problem,sure,fine,will"]);
S('biz','i','🛒','طلب شراء',
 ["Hello, Purchasing Department. What do you need?","قول: I need to place an order for office supplies","order,need,place,office,supplies,purchase,buy"],
 ["Do you have a purchase request approved by your manager?","قول: Yes, I have it here","yes,no,approved,request,have,here,manager"],
 ["Which supplier do you prefer?","قول: The one with the best price","supplier,price,best,quality,prefer,cheapest,delivery"],
 ["OK. I will ask three suppliers for a quotation.","قول: Great, please send me the quotes","great,send,quotes,quotation,thank,please,compare"]);
S('biz','i','📊','عرض سعر',
 ["Thank you for your inquiry. Which products are you interested in?","قول: We are interested in 500 units","interested,units,500,products,need,quantity"],
 ["For 500 units, our price is 30 pounds each.","قول: Is the price including delivery?","including,delivery,price,tax,included,does"],
 ["Delivery is free for orders over 400 units.","قول: What are the payment terms?","payment,terms,days,advance,credit,how"],
 ["We accept 50% in advance and 50% on delivery.","قول: That is acceptable","acceptable,ok,agree,fine,accept,discuss"]);
S('biz','i','📅','تحديد ميعاد',
 ["I would like to arrange a meeting next week. Are you free on Monday?","قول: Monday morning is fine","monday,morning,fine,free,afternoon,busy,tuesday"],
 ["Is ten o'clock OK?","قول: Yes, ten works for me","yes,ten,works,ok,fine,eleven,no"],
 ["Should we meet at your office or ours?","قول: Let us meet at your office","office,meet,yours,ours,your,let us,our"],
 ["Perfect. I will send a calendar invitation.","قول: Thank you, see you then","thank,see you,perfect,great,ok"]);
S('biz','i','😠','عميل غاضب',
 ["I am very upset. My order is two weeks late!","اعتذر: I am very sorry for the delay","sorry,apologize,delay,late,understand"],
 ["This is not acceptable. What are you going to do?","اعرض حل: I will check it right away and call you back","check,right away,call,back,solve,fix,will,send"],
 ["I need it by Friday at the latest.","قول: I promise it will arrive by Friday","promise,friday,arrive,will,guarantee,deliver,by"],
 ["OK, but please keep me informed.","قول: Of course, I will update you daily","of course,update,daily,inform,keep,sure,will"]);
S('biz','a','💡','عرض فكرة جديدة',
 ["You asked for this meeting. What is your idea?","اشرح: I propose that we offer a delivery service","propose,suggest,idea,offer,service,delivery,app,discount"],
 ["How will it benefit the company?","قول: It will increase sales by around 20 percent","benefit,increase,sales,percent,customers,profit,reduce,cost"],
 ["What are the risks?","قول: The main risk is the initial cost","risk,cost,main,initial,time,competition,budget"],
 ["Interesting. Prepare a detailed proposal and we will review it.","قول: I will have it ready by next week","ready,prepare,next week,will,proposal,send,thank"]);
S('biz','a','🧾','مراجعة ميزانية',
 ["We are over budget this month. Can you explain why?","اشرح: The main reason is higher shipping costs","reason,because,higher,costs,shipping,prices,increase,due"],
 ["Which expenses can we reduce?","اقترح: We can reduce travel and printing","reduce,cut,travel,printing,expenses,suppliers,save,could"],
 ["How much will that save per month?","قول: Around ten thousand pounds","around,thousand,save,pounds,about,approximately,ten"],
 ["Good. Send me a revised budget by Thursday.","قول: Understood, I will send it on time","understood,will,send,thursday,time,ok,sure"]);
/* ---------- تكنولوجيا ---------- */
S('tech','b','📱','تليفوني',
 ["Is that a new phone?","قول: Yes, it is new","yes,new,phone,bought,old,no"],
 ["What do you use it for?","قول: I use it for calls and photos","calls,photos,use,games,videos,whatsapp,messages,internet"],
 ["Which apps do you use every day?","قول: I use WhatsApp and Facebook","whatsapp,facebook,youtube,apps,use,instagram,tiktok"],
 ["How many hours a day are you on your phone?","قول: About three hours","hours,three,two,four,about,many,day"]);
S('tech','b','🔑','الباسورد والواي فاي',
 ["Hi, I cannot connect to the Wi-Fi.","قول: What is the problem?","problem,what,wifi,connect,password,wrong"],
 ["It says the password is wrong.","قول: Please try again, slowly","try,again,slowly,password,check,please,type"],
 ["It works now! Thank you!","قول: You are welcome","welcome,glad,no problem,happy,great"],
 ["Can you write the password for me?","قول: Sure, here it is","sure,here,write,ok,yes"]);
S('tech','b','🎮','ألعاب',
 ["Do you like video games?","قول: Yes, I love them","yes,no,love,like,games,play"],
 ["What is your favorite game?","قول: My favorite game is football","favorite,game,football,fifa,minecraft,pubg,my"],
 ["Do you play online with friends?","قول: Yes, with my friends","yes,no,friends,online,with,alone,brother"],
 ["How long do you play every day?","قول: About one hour","hour,hours,one,two,about,minutes,every"]);
S('tech','i','🛠️','دعم فني',
 ["Technical support. How can I help you?","قول: My laptop will not turn on","laptop,computer,turn on,won't,not,start,problem"],
 ["Is it plugged in? Is the battery charged?","قول: Yes, it is plugged in","yes,no,plugged,charger,battery,charged,light"],
 ["Please hold the power button for ten seconds.","قول: OK, I did it, nothing happened","ok,did,nothing,happened,still,works,screen"],
 ["Then please bring it to our service center.","قول: Where is the service center?","where,service,center,address,open,when,time"]);
S('tech','i','🔒','أمان الإنترنت',
 ["I got a strange message asking for my bank password.","انصح: Do not click the link, it is a scam","do not,don't,scam,link,click,delete,fake,password"],
 ["How can I protect my accounts?","قول: Use strong passwords and two-step verification","strong,password,two-step,verification,protect,update,different"],
 ["How often should I change my passwords?","قول: Every few months","months,every,often,year,change,regularly,few"],
 ["Thanks for the advice!","قول: You are welcome, stay safe","welcome,safe,glad,no problem,anytime"]);
S('tech','i','💾','الباكأب والتخزين',
 ["My phone says that the storage is full.","اقترح: Delete old photos and unused apps","delete,old,photos,apps,unused,clear,remove,videos"],
 ["But I do not want to lose my photos.","قول: Back them up to the cloud first","back up,backup,cloud,google,first,save,drive,copy"],
 ["Is the cloud free?","قول: The first 15 GB is free","free,gb,first,pay,cost,monthly,limited"],
 ["Great, can you show me how?","قول: Sure, open the settings","sure,open,settings,show,click,go,tap"]);
S('tech','a','🤖','الذكاء الاصطناعي',
 ["What do you think about artificial intelligence?","قول رأيك: I think it is useful but it needs control","think,useful,needs,control,dangerous,helpful,future,believe"],
 ["Will it replace human jobs?","قول: Some jobs, but it will also create new ones","some,jobs,create,new,replace,will,not,maybe"],
 ["How do you use it in your own life?","قول: I use it to learn and save time","use,learn,save,time,translate,write,study,work"],
 ["What is the biggest risk, in your view?","قول: Wrong information and privacy","risk,wrong,information,privacy,data,misuse,fake"]);
S('tech','a','🧑‍💻','مشروع برمجي',
 ["How is the software project going?","قول: We are a little behind schedule","behind,schedule,on track,ahead,going,fine,late"],
 ["What is causing the delay?","قول: We found several bugs in testing","bugs,testing,delay,problem,requirements,change,found"],
 ["When do you expect to release it?","قول: We expect to release it in two weeks","expect,release,weeks,two,launch,month,by"],
 ["Please keep the team updated on progress.","قول: I will send a weekly report","will,weekly,report,update,send,daily,progress"]);
/* ---------- تعليم ---------- */
S('edu','b','🏫','في الفصل',
 ["Good morning, class! Open your books.","قول: Which page, teacher?","which,page,teacher,book,open"],
 ["Page twenty. Read the first sentence.","قول: I do not understand this word","understand,word,what,meaning,don't,does"],
 ["It means a big house for a king.","قول: Thank you, I understand now","thank,understand,now,ok,great"],
 ["Good! Now write it in your notebook.","قول: OK, teacher","ok,teacher,yes,sure,will"]);
S('edu','b','📚','المذاكرة',
 ["Do you have an exam this week?","قول: Yes, I have a math exam","yes,no,exam,math,english,science,have"],
 ["When do you study?","قول: I study in the evening","study,evening,morning,night,after,school,when"],
 ["Do you study alone or with friends?","قول: I study with my friend","alone,friend,friends,with,study,together"],
 ["Good luck on your exam!","قول: Thank you, I need it","thank,thanks,luck,need,hope"]);
S('edu','b','🎒','أول يوم مدرسة',
 ["What is your name and how old are you?","قول: My name is ... and I am ten","name,my,old,ten,nine,eight,years,i am"],
 ["What is your favorite subject?","قول: My favorite subject is science","favorite,subject,science,math,english,art,pe,like"],
 ["Do you have a lot of friends here?","قول: Yes, I have two friends","yes,no,friends,two,one,new,not,many"],
 ["Do you like your teacher?","قول: Yes, she is kind","yes,no,kind,teacher,nice,funny,like,strict"]);
S('edu','i','🎓','التقديم في جامعة',
 ["Welcome to the admissions office. Which program are you applying for?","قول: I am applying for engineering","applying,engineering,program,business,medicine,computer,law"],
 ["What was your high school score?","قول: I got ninety percent","got,percent,score,ninety,eighty,grade,high"],
 ["You need to submit your documents before the end of the month.","قول: Which documents do I need?","which,documents,need,certificate,id,photos,papers"],
 ["Your certificate, ID, and four photos.","قول: OK, I will bring them tomorrow","ok,bring,tomorrow,will,thank,sure,monday"]);
S('edu','i','👩‍🏫','اجتماع أولياء أمور',
 ["Thank you for coming. Your son is a smart student.","قول: Thank you, how is he doing in class?","thank,how,doing,class,behavior,grades,is he"],
 ["He is good, but he sometimes talks during lessons.","قول: I will talk to him about it","talk,will,speak,him,sorry,about,help"],
 ["His math needs some improvement.","قول: What can we do at home?","what,do,home,help,practice,can,extra"],
 ["Practice twenty minutes of exercises every day.","قول: We will start tonight","start,tonight,will,practice,every,thank,today"]);
S('edu','i','🌍','تعلم لغة',
 ["Why do you want to learn English?","قول: Because I need it for my job","because,job,work,travel,study,need,want,future"],
 ["What is the hardest part for you?","قول: Speaking is the hardest","hardest,speaking,listening,grammar,writing,vocabulary,pronunciation"],
 ["How do you practice?","قول: I watch movies and talk to my friends","watch,movies,talk,friends,app,practice,read,listen,songs"],
 ["Excellent! Practice every day and you will improve fast.","قول: Thank you for the advice","thank,advice,will,every day,ok,great"]);
S('edu','i','🧪','مشروع بحثي',
 ["What is your research project about?","قول: It is about solar energy","about,solar,energy,water,plants,history,project,is"],
 ["Why did you choose this topic?","قول: Because it is important for the future","because,important,future,interesting,choose,like,environment"],
 ["How did you collect your information?","قول: I read articles and made a survey","read,articles,survey,internet,books,asked,interviewed,collect"],
 ["When is the presentation?","قول: Next Monday","monday,next,tuesday,week,date,when,on"]);
S('edu','a','🗣️','نقاش أكاديمي',
 ["Some argue that university degrees are no longer necessary. What is your view?","قول رأيك: I partly disagree because experience is not enough","view,opinion,disagree,agree,degree,necessary,experience,because"],
 ["Can you give a concrete example?","قول: For example, doctors and engineers must study","example,doctors,engineers,study,instance,such as,must"],
 ["And what about self-taught programmers?","قول: They are exceptions, but they still study a lot","exceptions,study,self-taught,exception,still,but,learn"],
 ["A fair point. Thank you for the discussion.","قول: Thank you, it was a pleasure","thank,pleasure,enjoyed,good,discussion"]);
S('edu','a','✍️','كتابة بحث',
 ["How is your essay going?","قول: I have finished the introduction only","finished,introduction,only,started,going,working,almost"],
 ["Do you have enough sources?","قول: I need at least three more sources","need,sources,more,three,enough,have,yes,no"],
 ["Remember to cite all of them and avoid copying.","قول: Of course, I will use my own words","of course,own words,cite,will,avoid,sure,plagiarism"],
 ["When is the deadline?","قول: The deadline is next Sunday","deadline,sunday,next,friday,week,is,date"]);
/* ---------- بنوك وفلوس ---------- */
S('bank','b','🏦','فتح حساب',
 ["Hello! How can I help you today?","قول: I want to open a bank account","open,account,bank,want,would like"],
 ["Do you have your ID with you?","قول: Yes, here it is","yes,id,here,card,passport,no"],
 ["Please fill out this form.","قول: OK, where do I sign?","ok,sign,where,form,fill,pen"],
 ["Your account is open. Here is your card.","قول: Thank you very much","thank,thanks,great,good"]);
S('bank','b','🏧','ماكينة الصراف',
 ["Excuse me, how do I use this ATM?","قول: First, put your card in","first,put,card,insert,machine,enter"],
 ["Then what?","قول: Then enter your PIN number","then,enter,pin,number,code,type,password"],
 ["How do I take money?","قول: Choose the amount and take the cash","choose,amount,take,cash,select,money,press"],
 ["Thank you for your help!","قول: You are welcome","welcome,no problem,glad,ok"]);
S('bank','b','💱','تغيير عملة',
 ["Welcome to the exchange office.","قول: I want to change dollars to pounds","change,dollars,pounds,exchange,euro,want"],
 ["How many dollars?","قول: Two hundred dollars","dollars,hundred,two,one,fifty,three"],
 ["The rate today is fifty pounds per dollar.","قول: OK, that is fine","ok,fine,good,rate,accept,yes"],
 ["Here is ten thousand pounds. Please count it.","قول: It is correct, thank you","correct,thank,right,count,ok,good"]);
S('bank','i','💳','كارت بنك ضاع',
 ["Customer service. How can I help you?","قول: I lost my credit card","lost,card,credit,stolen,missing,my"],
 ["When did you notice that?","قول: This morning","morning,today,yesterday,night,noticed,when,ago"],
 ["I will block the card right now. Did you see any strange charges?","قول: No, I did not see anything","no,did not,anything,yes,charges,check,strange"],
 ["We will send you a new card within five days.","قول: Thank you, where will it be sent?","thank,where,sent,address,branch,home,deliver"]);
S('bank','i','🏠','قرض',
 ["What kind of loan are you interested in?","قول: A personal loan to buy a car","personal,loan,car,buy,home,interested,need"],
 ["How much do you need to borrow?","قول: About 200 thousand pounds","about,thousand,pounds,borrow,200,100,need"],
 ["For how many years do you want to pay it back?","قول: Five years","years,five,three,four,pay,back"],
 ["What is the interest rate?","اسأل: What is the interest rate?","interest,rate,percent,monthly,how much,high"]);
S('bank','i','📱','تطبيق البنك',
 ["Do you use the bank mobile app?","قول: Yes, I use it every day","yes,no,use,every,day,sometimes,app"],
 ["What do you do with it?","قول: I check my balance and transfer money","check,balance,transfer,money,pay,bills,send"],
 ["Is it safe?","قول: I think so, it needs a fingerprint","safe,think,fingerprint,password,secure,yes,no,need"],
 ["Have you ever had any problem?","قول: Once it was slow, nothing serious","once,slow,problem,never,no,yes,nothing,error"]);
S('bank','a','📈','استثمار',
 ["I have some savings. Where should I invest them?","اقترح: I suggest you diversify instead of choosing one option","suggest,diversify,invest,should,advise,savings,options,gold"],
 ["What is the safest option?","قول: A bank certificate is the safest","safest,certificate,bank,gold,safe,low,risk"],
 ["And what about the stock market?","قول: It offers higher returns but with more risk","higher,returns,risk,stocks,market,more,risky,profit"],
 ["How do you decide how much to invest?","قول: Only the money I can afford to lose","afford,lose,only,money,percent,invest,decide"]);
S('bank','a','🧮','ميزانية البيت',
 ["How do you manage your monthly budget?","قول: I divide my salary into needs, savings and fun","divide,salary,needs,savings,budget,fun,plan,manage"],
 ["What is your biggest expense?","قول: Rent and food are the biggest","rent,food,biggest,bills,school,expense,transport"],
 ["Do you save every month?","قول: I try to save ten percent","save,ten,percent,try,every,month,yes,no,sometimes"],
 ["Any tips for saving more?","انصح: Track your spending and avoid impulse buying","track,spending,avoid,impulse,tips,cook,compare,list"]);
/* ---------- رياضة ---------- */
S('sport','b','⚽','كرة القدم',
 ["Do you like football?","قول: Yes, I love football","yes,no,love,like,football"],
 ["Which team do you support?","قول: I support Al Ahly","support,ahly,zamalek,team,barcelona,real,liverpool"],
 ["Do you play football?","قول: Yes, every Friday with my friends","yes,no,play,friday,every,friends,sometimes"],
 ["Who is your favorite player?","قول: My favorite player is Salah","favorite,player,salah,messi,ronaldo,my"]);
S('sport','b','🏋️','الجيم',
 ["Welcome to the gym! Is this your first time?","قول: Yes, it is my first time","yes,first,time,no,been,before"],
 ["What is your goal?","قول: I want to lose weight","lose,weight,muscle,strong,fit,want,goal,healthy"],
 ["How many days can you come per week?","قول: Three days a week","three,days,week,four,two,five,a week"],
 ["Great! Let us start with a warm-up.","قول: OK, I am ready","ok,ready,start,let's,yes"]);
S('sport','b','🏊','السباحة',
 ["Can you swim?","قول: Yes, I can swim","yes,no,can,swim,little,not"],
 ["Where do you go swimming?","قول: I go to the club pool","club,pool,sea,beach,go,hotel,where"],
 ["How often do you swim?","قول: Twice a week","twice,week,once,every,often,three,times"],
 ["Swimming is good for your body!","قول: I agree, I feel great after it","agree,feel,great,good,yes,healthy,fit"]);
S('sport','i','🏃','الجري',
 ["Do you run regularly?","قول: Yes, I run three times a week","yes,no,run,times,week,regularly,every"],
 ["How far do you usually run?","قول: About five kilometers","kilometers,km,five,three,ten,about,far"],
 ["Do you run in the morning or the evening?","قول: In the morning, before work","morning,evening,before,after,work,early,night"],
 ["Do you want to join a running group?","قول: That sounds fun, when do you meet?","fun,join,when,meet,where,sure,yes,sounds"]);
S('sport','i','🥊','انضمام لنادي',
 ["Welcome to the sports club. Which activity are you interested in?","قول: I am interested in karate","interested,karate,tennis,swimming,gym,basketball,activity"],
 ["Do you have any experience?","قول: I trained for two years as a kid","trained,experience,years,two,kid,no,beginner,before"],
 ["The membership costs 500 pounds per month.","قول: Is there a discount for students?","discount,students,family,cheaper,is there,price"],
 ["Yes, ten percent. When would you like to start?","قول: I would like to start next week","start,next week,would like,monday,today,tomorrow"]);
S('sport','i','🏆','مباراة',
 ["Did you watch the match last night?","قول: Yes, it was an amazing game","yes,no,watched,amazing,game,match,great,missed"],
 ["Who won?","قول: Our team won two to one","won,team,two,one,lost,draw,score"],
 ["Who scored the goals?","قول: Salah scored both goals","scored,goals,salah,goal,player,both,first"],
 ["What do you think about the referee?","قول رأيك: He made a few mistakes","referee,mistakes,good,bad,fair,penalty,decision"]);
S('sport','a','🧘','لياقة ونمط حياة',
 ["How does exercise affect your daily life?","قول: It gives me energy and reduces stress","energy,stress,reduces,gives,affect,better,sleep,mood"],
 ["What was the hardest part when you started?","قول: Staying consistent was hard","consistent,hard,hardest,started,time,laziness,motivation"],
 ["How did you overcome it?","قول: I found a workout partner","partner,friend,schedule,overcome,found,plan,routine"],
 ["Would you recommend it to everyone?","قول: Absolutely, even a short walk helps","recommend,absolutely,yes,walk,helps,everyone,sure"]);
S('sport','a','🏅','الرياضة والمجتمع',
 ["Do you think sports are important for children?","قول: Yes, they teach teamwork and discipline","yes,teach,teamwork,discipline,important,children,health"],
 ["Should schools give more time to sports?","قول رأيك: I think they should, but not on the expense of studies","should,think,more,time,studies,balance,but,agree"],
 ["Is professional sport too commercial today?","قول: In some ways yes, money controls a lot","commercial,money,yes,ways,controls,agree,too,players"],
 ["Interesting views. Thanks for sharing.","قول: Thank you, my pleasure","thank,pleasure,welcome,glad"]);
/* ---------- خدمات وطوارئ ---------- */
S('serv','b','📮','البوسطة',
 ["Hello. How can I help you?","قول: I want to send this letter","send,letter,package,parcel,want,need"],
 ["Where do you want to send it?","قول: To Canada","canada,london,usa,abroad,to,cairo,alexandria"],
 ["It costs fifty pounds.","قول: Here you are","here,you are,pay,ok,thank"],
 ["It will arrive in a week.","قول: Thank you very much","thank,thanks,ok,great"]);
S('serv','b','🚨','ضاعت حاجتي',
 ["Police station. What happened?","قول: I lost my bag","lost,bag,wallet,phone,my,stolen"],
 ["Where did you lose it?","قول: In the metro","metro,bus,taxi,market,mall,street,in,at"],
 ["What was inside it?","قول: My wallet and my keys","wallet,keys,phone,money,papers,inside,my"],
 ["Please write your name and phone number here.","قول: OK, thank you","ok,thank,name,phone,number,write"]);
S('serv','b','✂️','الحلاق',
 ["Hello! Please sit down. How do you want your hair?","قول: A short haircut, please","short,haircut,please,little,hair,cut"],
 ["Short on the sides?","قول: Yes, and a little on top","yes,no,sides,top,little,short"],
 ["Do you want a shave too?","قول: No, thank you","no,yes,shave,thank,beard,trim"],
 ["Here is the mirror. Do you like it?","قول: It looks great, thank you","great,good,like,love,thank,nice"]);
S('serv','i','🚗','عطل في العربية',
 ["Roadside assistance. What is the problem?","قول: My car broke down on the highway","broke,car,highway,problem,won't,start,flat,tire"],
 ["Where exactly are you?","قول: Near exit number five","near,exit,five,highway,road,km,bridge,at"],
 ["What kind of car do you have?","قول: A white Toyota","white,toyota,car,hyundai,kia,black,silver"],
 ["A truck will arrive in thirty minutes.","قول: Thank you, I will wait here","thank,wait,here,ok,minutes"]);
S('serv','i','🔧','سباك وكهربائي',
 ["Hello, I am the plumber. What is the problem?","قول: The kitchen sink is leaking","sink,leaking,leak,water,pipe,kitchen,bathroom,problem"],
 ["Since when?","قول: Since yesterday","since,yesterday,days,morning,two,week"],
 ["I need to replace a part. It will cost about 300 pounds.","قول: OK, please go ahead","ok,go ahead,fine,please,cost,expensive,start"],
 ["All done! Call me if it happens again.","قول: Thank you, I will","thank,will,ok,call,great,good"]);
S('serv','i','🏠','إيجار شقة',
 ["Are you interested in this apartment?","قول: Yes, how much is the rent?","yes,rent,how much,interested,price,month"],
 ["It is 8000 pounds per month, with a one-year contract.","قول: Is electricity included?","included,electricity,water,bills,internet,does"],
 ["No, utilities are separate.","قول: Can I see the apartment tomorrow?","see,tomorrow,visit,when,can i,view,today"],
 ["Of course. Tomorrow at four?","قول: Four o'clock is fine","four,fine,ok,yes,tomorrow,works"]);
S('serv','a','🆘','حادث',
 ["Emergency services. What is your emergency?","قول: There has been a car accident","accident,car,crash,emergency,happened,hit"],
 ["Is anyone injured?","قول: Yes, one person is injured","yes,injured,hurt,one,person,two,no,bleeding"],
 ["Where is the accident exactly?","قول: On Ring Road near the bridge","ring road,road,bridge,near,street,exit,at,on"],
 ["An ambulance is on its way. Stay on the line.","قول: OK, please hurry","ok,hurry,please,thank,quick,stay"]);
S('serv','a','📑','مصلحة حكومية',
 ["Next! What can I do for you?","قول: I would like to renew my ID card","renew,id,card,passport,license,would like,need"],
 ["Do you have all the required documents?","قول: I have my old card and a photo","old,card,photo,documents,have,paper,receipt"],
 ["You also need to pay the fees at the cashier.","قول: How much are the fees?","how much,fees,cost,price,pay,cashier"],
 ["Come back in a week to collect it.","قول: Thank you, which day is best?","thank,which day,best,collect,week,when"]);
/* ---------- اجتماعيات وترفيه ---------- */
S('fun','b','🎂','عيد ميلاد',
 ["Happy birthday! How old are you today?","قول: Thank you, I am thirty","thank,thirty,twenty,old,years,i am,am"],
 ["Do you have a party?","قول: Yes, at home with my family","yes,no,party,home,family,friends,with,at"],
 ["What gift do you want?","قول: I want a new watch","gift,want,watch,phone,book,new,nothing"],
 ["Make a wish and blow out the candles!","قول: OK, I made a wish","ok,wish,made,thank,candles"]);
S('fun','b','🎬','السينما',
 ["Do you want to go to the cinema tonight?","قول: Yes, that is a great idea","yes,great,idea,ok,sure,no,tonight,love"],
 ["What kind of movies do you like?","قول: I like action movies","action,comedy,horror,drama,like,love,movies,cartoon"],
 ["What time do you want to go?","قول: At eight o'clock","eight,seven,nine,at,o'clock,after,evening"],
 ["Do you want popcorn?","قول: Yes, a large one","yes,no,popcorn,large,small,please,cola"]);
S('fun','b','🎵','موسيقى',
 ["What kind of music do you like?","قول: I like pop music","pop,rock,classical,arabic,like,love,music,songs"],
 ["Who is your favorite singer?","قول: My favorite singer is Amr Diab","favorite,singer,amr,diab,adele,my,tamer"],
 ["Do you play any instrument?","قول: No, but I want to learn guitar","no,yes,guitar,piano,play,learn,want,drums"],
 ["Do you listen to music when you work?","قول: Yes, it helps me focus","yes,no,helps,focus,listen,sometimes,work"]);
S('fun','i','🎤','حفلة وسهرة',
 ["Are you coming to Sara's party on Saturday?","قول: Yes, what time does it start?","yes,no,time,start,coming,saturday,when"],
 ["It starts at eight. Can you bring something?","قول: Sure, I will bring a cake","sure,bring,cake,drinks,juice,sweets,will,can"],
 ["Do you know anyone else there?","قول: Only Sara and her brother","only,sara,brother,know,no,yes,everyone,few"],
 ["Don't worry, everyone is friendly!","قول: Good, I am looking forward to it","good,looking forward,great,thank,nice,excited"]);
S('fun','i','🏖️','إجازة الصيف',
 ["Where did you spend your summer holiday?","قول: I went to the North Coast","went,north,coast,alexandria,sharm,hurghada,spent,home"],
 ["Who did you go with?","قول: With my family and cousins","with,family,cousins,friends,alone,wife,brother"],
 ["What did you do there?","قول: We swam and played football on the beach","swam,played,beach,sea,football,ate,sun,relaxed"],
 ["Sounds amazing! Did you take photos?","قول: Yes, I took a lot of photos","yes,took,photos,lot,no,many,videos"]);
S('fun','i','📺','مسلسلات وأفلام',
 ["What are you watching these days?","قول: I am watching a new series","watching,series,movie,show,new,these days,netflix"],
 ["What is it about?","قول: It is about a detective in London","about,detective,family,love,police,story,london,it is"],
 ["Do you recommend it?","قول: Yes, the story is exciting","yes,recommend,exciting,story,good,boring,no,great"],
 ["I will watch it this weekend.","قول: Tell me what you think","tell,think,enjoy,hope,like,let me know"]);
S('fun','a','🎭','حضور حدث',
 ["Have you ever been to a live concert or a play?","قول: Yes, I saw a play last year","yes,no,saw,play,concert,last year,never,once"],
 ["What did you like about it?","قول: The acting was brilliant","acting,brilliant,music,story,stage,liked,like,loved"],
 ["Is live entertainment better than watching at home?","قول: I think live is better because of the atmosphere","think,live,better,atmosphere,home,because,prefer"],
 ["Shall we book tickets for the next show?","قول: Absolutely, let us do it","absolutely,yes,sure,let us,book,tickets,great,ok"]);
S('fun','a','🤝','التعارف في مؤتمر',
 ["Hi, I do not think we have met. I am Laila, from the marketing team.","قول: Nice to meet you, I am ... from ...","nice,meet,i am,from,my name,pleasure"],
 ["What brings you to this conference?","قول: I came to learn about new trends","came,learn,trends,network,meet,speaker,interested,here"],
 ["Did you attend the morning session?","قول: Yes, the talk about innovation was inspiring","yes,no,talk,session,innovation,inspiring,missed,attended"],
 ["Let us stay in touch. Do you have a business card?","قول: Sure, here is my card / Let us connect on LinkedIn","card,linkedin,connect,touch,sure,here,email"]);
