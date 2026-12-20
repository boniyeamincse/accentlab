# AccentLab • AI execution plan

বাংলাভাষী শিক্ষার্থীর জন্য American English • সংস্করণ ১ • ২০ ডিসেম্বর ২০২৬

## ১। কাজ শুরুর নির্দেশনা

এই ফাইলটি পরবর্তী AI-এর কাজের মূল নথি। প্রথমে README.md, app.js, english.js, course.js, sw.js এবং tests/smoke.cjs পড়ো। বিদ্যমান কাজের অবস্থা যাচাই করে প্রথম অসমাপ্ত কাজ নাও। ব্যবহারকারীর সর্বশেষ নির্দেশ অগ্রাধিকার পাবে। প্রতিটি ছোট পরিবর্তনের পর build, প্রাসঙ্গিক পরীক্ষা এবং পুরোনো শিক্ষার্থীর ডেটা যাচাই করো। কাজের শেষে এই নথিতে অবস্থা, প্রমাণ ও বাকি সীমাবদ্ধতা লেখো।

AI-কে দেওয়ার প্রথম নির্দেশ

> PROJECT_PLAN.md অনুসরণ করে P01 সম্পন্ন করো। পুরোনো ডেটার fixture দিয়ে migration এবং rollback যাচাই করো। production deploy বা ব্যক্তিগত অডিও প্রেরণ কোরো না। টেস্ট ফল ও বাকি কাজ নথিভুক্ত করো।

## ২। বর্তমান অবস্থা

- চালু • Speaking-এ ৬ স্তরের প্রতিটিতে ২০টি করে মোট ১২০টি কাজ। ২৪টি English পাঠের key অপরিবর্তিত রেখে speaking.js-এ ৯৬টি অতিরিক্ত কাজ যোগ করা হয়েছে। Speaking-এর কাউন্টার ও রেজিউমের জন্য speakingTasks এবং nextSpeaking ব্যবহার করো।

- চালু • #home ও #learn-এর কার্ড sections.js থেকে তৈরি হয়। dashboard.js-এ নেভিগেশন, চলতি পাঠ, দৈনিক লক্ষ্য, সাপ্তাহিক হিসাব, Settings ও Vocabulary আছে। নতুন কার্ডের নমুনা README.md-তে।
- চালু • #vocabulary পেজে গল্পের ৩০০টি এন্ট্রি, বাংলা ও ইংরেজি সার্চ, ফিল্টার এবং বুকমার্ক আছে। শব্দের key গল্প ও শব্দের ক্রমভিত্তিক। migration-এ known, recent, lastSection, lastWord, activity, seconds, goal, rate ও name সংরক্ষণ করো। দৈনিক প্ল্যান আপাতত নির্দিষ্ট কাজের তালিকা। P04-এ অভিযোজিত সময় বণ্টন বাকি।

- চালু • Listening-এ ১০টি মডিউল ও ১০০টি নতুন ভিডিও। ২০টি VOA সংলাপ, ২০টি Jennifer-এর পাঠ, ১০টি শোনার অনুশীলন ও ৫০টি American English Podcast পর্ব। listening.csv শুধু নতুন পথের জন্য। videos.csv-তে দুই পথ মিলিয়ে ২৪০টি ভিডিও। 
- listening.js-এ স্থির ক্রম ধরে রাখো। listenOrder ও state.listenLast আলাদা। ডেটা স্থানান্তরে ২৩৯ থেকে ৩৩৮ পর্যন্ত Listening key, notes ও checks রেখো। #lesson-240 প্রথম ভিডিও।

- চালু • Stories-এ ১০০টি গল্প, ৩০০টি শব্দ ও ফ্রেজের বাংলা অর্থ এবং উদাহরণ আছে। reader.js এবং stories.js দেখো। state.story ও state.read স্থানীয় অগ্রগতি ধরে রাখে। নতুন গল্প শেষে যোগ করো।

- চালু • English-এ ৬ স্তরে ২৪টি পরিচায়ক পাঠ। প্রতি পাঠে বাংলা ব্যাখ্যা, দুই লাইনের সংলাপ, ডিভাইসের ইংরেজি কণ্ঠে শোনার অপশন, এক প্রশ্নের কুইজ, নিজের উত্তর ও self-assessment আছে।
- চালু • Accent-এ ২৪ মডিউলে ১৪০টি YouTube ভিডিও ও ৯৯টি speaking exercise। প্রতি মডিউলে শেষে একটি মেন্টর ভিডিও আছে। videos.csv-তে দেখার ক্রমে লিংক আছে। প্রতিটি নতুন English পাঠে একটি সংশ্লিষ্ট Accent মডিউল যুক্ত।
- চালু • নোট, বুকমার্ক ও অগ্রগতি ব্রাউজারে থাকে। কুইজ ও self-assessment শেষে English রিভিউ ১, ৩, ৭, ১৪, ৩০ ও ৬০ দিনের ব্যবধানে আসে। পরবর্তী রিভিউ ৬০ দিন পর। একই সেশনে ভুল করলে ব্যবধান ১ দিনে ফেরে।
- চালু • রেকর্ডিং শোনা ও ডাউনলোড করা যায়। ডায়ালগ বন্ধ হলে অডিও মুছে যায়। বিল্ট-ইন কণ্ঠের মান ও অফলাইন সুবিধা ডিভাইসভেদে আলাদা।
- প্রস্তুত • Vercel static build, manifest, icons, offline cache ও Chromium smoke test। উৎপাদন ডোমেইনে প্রকাশ এবং বাস্তব ফোনে যাচাই বাকি।
- পরিকল্পিত • পূর্ণ সিলেবাস, adaptive placement, কণ্ঠের ইতিহাস, multi-device sync, AI coach ও মূল্যায়ন। বর্তমান কুইজ শিক্ষার্থীর CEFR স্তর প্রমাণ করে না।

## ৩। শিক্ষার্থীর যাত্রা

লক্ষ্য হলো পরিচিত এবং নতুন পরিস্থিতিতে বোধগম্যভাবে কথা বলা। উচ্চারণের মডেল General American। আঞ্চলিক বৈচিত্র্য ও বোধগম্য বাংলা টানকে ভুল হিসেবে ধরা যাবে না। প্রতিটি নতুন দক্ষতায় শুনে বোঝা, অনুকরণ, সাহায্য ছাড়া বলা এবং কয়েক দিন পরে নতুন পরিস্থিতিতে প্রয়োগ দেখতে হবে।

- Starter • নাম, সংখ্যা, বানান, সময়, মানুষ, অবস্থান ও সাহায্য চাওয়া। শেষে নিজের পরিচয় ও তিনটি ছোট প্রশ্ন। পড়তে সমস্যা হলে অক্ষর ও অডিওভিত্তিক সহায়তা দাও।
- A1 • দৈনন্দিন কাজ, পরিবার, কেনাকাটা, পথ, সাধারণ প্রশ্ন ও present simple। শেষে অপরিচিত মেনু থেকে খাবার চেয়ে দাম নিশ্চিত করা।
- A2 • ঘটনা, পরিকল্পনা, তুলনা ও পরিষেবা। শেষে এক মিনিটে গতকালের ঘটনা এবং ফোনে বুকিং পরিবর্তন। অতীতের শেষ ধ্বনি ও ছোট শব্দের দুর্বল রূপ শোনাও।
- B1 • অভিজ্ঞতা, গল্প, শর্ত, মতামত ও কারণ। শেষে ৯০ সেকেন্ডের গল্প, দুটি অপ্রস্তুত follow-up এবং মূল বক্তব্যের সারাংশ।
- B2 • সমঝোতা, reported speech, অন্যের যুক্তি ও উপস্থাপনা। শেষে তুলনামূলক প্রস্তাব, প্রশ্নোত্তর ও অন্য পক্ষের উদ্বেগের জবাব। বিরতি এবং জোরে অর্থ বদল দেখাও।
- C1 অনুশীলন • সূক্ষ্ম ভিন্নমত, প্রমাণের সীমা, ভিন্ন বক্তব্যের সমন্বয় ও register। শেষে অদেখা বিষয়ের ওপর পাঁচ মিনিটের উপস্থাপনা, দশ মিনিটের আলোচনা ও আত্মপর্যালোচনা।

প্রস্তাবিত দৈনিক ৩০ মিনিটে ৫ মিনিট পুরোনো ভুল, ৫ মিনিট শুনে অর্থ ধরা, ৫ মিনিট shadowing, ১০ মিনিট নিজের ভাষায় উত্তর এবং ৫ মিনিট শুনে সংশোধন। কম সময়ে নতুন বিষয় কমাও। নিজের ভাষায় বলার অংশ রাখো। প্রতি সপ্তম সেশনে আগের কাজের নতুন সংস্করণ দাও।

## ৪। পাঠ তৈরির নিয়ম

প্রতি স্তরে প্রথমে আরও ৮টি করে মৌলিক পাঠ লিখে মোট ৭২টি বাস্তব পাঠে পৌঁছাও। এটি প্রথম সম্প্রসারণের লক্ষ্য। শব্দতালিকা গণনা করে দক্ষতা ধরে নিও না। প্রতিটি স্তরে চার ধরনের কাজ রাখো। ব্যক্তিগত আলাপ, তথ্য আদানপ্রদান, সমস্যা সমাধান এবং স্বাধীন বক্তব্য। পরের স্তরে শব্দ, বাক্যের জটিলতা ও উত্তর দেওয়ার স্বাধীনতা বাড়াও।

- প্রতিটি পাঠে অপরিবর্তনীয় id, level, prerequisites, canDo, বাংলা নির্দেশনা, তিনটি প্রাসঙ্গিক phrase, grammar focus, pronunciation focus ও accentModuleId রাখো।
- dialogue-তে speaker, text, audioAssetId রাখো। প্রথমে লেখা আড়াল করে gist প্রশ্ন, তারপর detail প্রশ্ন ও transcript দাও। audio unavailable হলে একই লক্ষ্য মাপার বিকল্প reading task স্পষ্টভাবে চিহ্নিত করো।
- তিনটি ভিন্ন প্রশ্ন, একটি গ্রহণযোগ্য উত্তর ও ভুলের নির্দিষ্ট ব্যাখ্যা রাখো। একই প্রশ্ন সঙ্গে সঙ্গে পুনরায় দিয়ে mastery গণনা কোরো না।
- একটি guided reply, একটি unseen challenge, rubric, homework, source, license ও reviewStatus রাখো। বাংলা ও ইংরেজি সম্পাদক যাচাইয়ের আগে draft কনটেন্ট প্রকাশ থেকে বাদ রাখো।
- নমুনা A2 কাজ • টিকিট বদলাতে বলো। প্রথম ট্রেন ৮টায়, পরেরটি ১০টা ১৫ মিনিটে। নতুন সময় শুনে নিশ্চিত করো। বদলের ফি জিজ্ঞেস করো। শেষে অন্য গন্তব্য দিয়ে নিজে সংলাপ বানাও।

## ৫। কাজের ক্রম ও গ্রহণযোগ্যতার শর্ত

### P01 • ডেটা স্থিতিশীল করা • পরবর্তী কাজ

app.js থেকে storage ও route আলাদা করো। English-এর en-1-1 এবং Accent-এর ০ থেকে ২৩৮ positional key বর্তমান তালিকা থেকে একবার স্থির ID-তে map করো। পুরোনো #lesson-1 লিংক চালু রাখো। accentLab1 না মুছে নতুন versioned key-তে migration করো। JSON backup, preview ও restore যোগ করো।

পরীক্ষা • পুরোনো notes, saved, checks, last, current, review ও done মেলে। দ্বিতীয়বার migration করলে নকল রেকর্ড নেই। ইনপুটে অজানা ID, অবৈধ JSON বা storage পূর্ণ হলেও মূল কপি অক্ষত। একই শিরোনামের দুটি পাঠের ডেটা মিশবে না।

### P02 • Placement ও baseline • P01-এর পরে

নতুন শিক্ষার্থীকে Starter থেকে শুরু বা ১০ মিনিটের diagnostic বেছে নিতে দাও। অর্থ বোঝা, grammar in context, শুনে তথ্য ধরা, পড়ে বলা এবং ৪৫ সেকেন্ডের স্বাধীন উত্তর রাখো। প্রতি দক্ষতার evidence ও self-report আলাদা দেখাও। পরামর্শের কারণ দেখিয়ে স্তর বদলাতে দাও।

পরীক্ষা • মাইক না থাকলে speaking unassessed থাকবে। উত্তর না দিলে শূন্য ধরে স্তর নামাবে না। শুরু থেকে শেখা, মাঝপথে ফেরা এবং পুনরায় পরীক্ষা সম্ভব হবে।

### P03 • সিলেবাস ও যাচাই • P01-এর পরে

প্রথমে একটি A1 unit তৈরি করে schema, বাংলা copy, keyboard, ছোট স্ক্রিন ও offline fallback যাচাই করো। তারপর পর্যায়ক্রমে বাকি স্তর প্রকাশ করো। vocabulary, collocations, grammar, listening ও speaking একই কাজের মধ্যে রাখো। বাংলা ভাষাভাষীর জন্য V/W, ship/sheep, TH, R/L, final clusters এবং syllable stress এর contrast যোগ করো।

পরীক্ষা • build-এ duplicate ID, ভাঙা prerequisite, চক্র, অনুপস্থিত audio license, ভুল answer key ও অকার্যকর accent link ধরো। প্রতি স্তরে অন্তত একটি unseen কথোপকথন এবং একটি পরবর্তী রিভিউ থাকলে প্রকাশ করো।

### P04 • Daily plan ও দুর্বলতা • P02 এবং P03-এর পরে

১৫, ৩০, ৪৫, ৬০, ৯০ বা ১২০ মিনিটের বাজেট রাখো। আগে due review, তারপর দুর্বলতম দক্ষতা, এরপর একটি নতুন কাজ। বড় কাজ ভাগ করো। স্থানীয় তারিখে plan সংরক্ষণ করো। miss হলে streak হারানোর চাপ না দিয়ে পরের সেশনে অগ্রাধিকার দাও।

পরীক্ষা • মধ্যরাত, সময় অঞ্চল পরিবর্তন, ৫০টি overdue, কোনো দুর্বলতা না থাকা ও অফলাইন অবস্থায় একই দিনের তালিকা যাচাই করো। বরাদ্দ সময় অতিক্রম করবে না। কুইজ ভুল ও স্বপ্রতিবেদিত সমস্যা আলাদা দেখা যাবে।

### P05 • Ear training ও shadowing • P03-এর পরে

নিজস্ব বা অনুমতিপ্রাপ্ত কণ্ঠে প্রথমে ৩০টি minimal pair ও ১২টি ছোট সংলাপ তৈরি করো। চাহিদা ও মান দেখে ৫০০ exercise পর্যন্ত বাড়াও। audio segment, replay, speed, A-B repeat, transcript reveal এবং মডেল ও নিজের অডিও পালা করে শোনার ব্যবস্থা দাও। YouTube থেকে অডিও কপি বা cache কোরো না।

পরীক্ষা • দুই বক্তা ও নতুন শব্দে পুনরায় পরীক্ষা। ভুলের feedback-এ মুখের অবস্থান ও সংশ্লিষ্ট lesson link। transcript দেখার পরে উত্তর aided হিসেবে সংরক্ষণ। অডিও না চললে listening score দিও না।

### P06 • Recording portfolio ও Think in English • P01-এর পরে

অনুমতি নিয়ে IndexedDB-তে নির্বাচিত recording রাখো। সময়, prompt, MIME এবং size রাখো। স্থানীয়ভাবে play, rename, download, compare ও delete দাও। বস্তু চেনা থেকে ছবি বর্ণনা, দ্রুত উত্তর, গল্প ও অপ্রস্তুত আলোচনায় এগোও। প্রথম ও ৩০তম দিনের তুলনা রাখো।

পরীক্ষা • mic denied, interrupted audio, storage quota, Safari format, delete all এবং offline reload যাচাই। স্পষ্ট সম্মতি ছাড়া কোনো কণ্ঠ বা transcript ডিভাইস ছাড়বে না।

### P07 • Roleplay ও AI coach • P05 এবং P06-এর পরে

প্রথমে বিনা API-তে দোকান, হোটেল, চিকিৎসকের অ্যাপয়েন্টমেন্ট, client call, interview ও debate-এর scripted turn তৈরি করো। পরে আলাদা opt-in server endpoint দিয়ে AI conversation ও pronunciation feedback যোগ করো। API key শুধু server environment-এ রাখো। দৈনিক খরচসীমা, rate limit, timeout, মুছে ফেলার ব্যবস্থা এবং text-only fallback দাও।

পরীক্ষা • একই বক্তব্যে দুই প্রশিক্ষকের judgement-এর সঙ্গে বাংলা ভাষাভাষীর বিভিন্ন কণ্ঠে ফল মিলিয়ে দেখো। speech-to-text মিল থেকে phoneme score বানিও না। অনিশ্চিত ক্ষেত্রে আবার রেকর্ড বা শিক্ষক review দাও। AI ব্যর্থ হলেও মূল পাঠ সচল থাকবে।

### P08 • ঐচ্ছিক account ও sync • P01 এবং P06-এর পরে

গেস্ট মোড রাখো। আলাদা ডিভাইসে পড়তে চাইলে login, guest import preview ও conflict resolution দাও। progress event-এ idempotent ID, notes-এ revision ও deleted marker রাখো। audio sync ডিফল্ট বন্ধ। ব্যবহারকারীভিত্তিক access control, export ও delete account রাখো।

পরীক্ষা • দুই ডিভাইসে offline edit, একই note-এর দ্বন্দ্ব, sign out ও ভিন্ন account-এ প্রবেশ পরীক্ষা। অন্য ব্যবহারকারীর রেকর্ড দেখানো বা cache করা চলবে না।

### P09 • মূল্যায়ন ও release • P03 থেকে P06-এর পরে

প্রতি মাসে unseen listening, retell, interactive conversation ও problem solving রাখো। মূল্যায়নের পাঁচ ক্ষেত্র হলো উদ্দেশ্য পূরণ, বোধগম্যতা, প্রবাহ ও সংগঠন, ভাষার পরিসর ও নির্ভুলতা এবং পাল্টা প্রশ্ন সামলানো।

প্রতি ক্ষেত্রে ০ মানে চেষ্টা করেও কাজটি করতে পারেনি, ১ মানে সহায়তায় পেরেছে, ২ মানে স্বাধীনভাবে পেরেছে এবং ৩ মানে নতুন পরিস্থিতিতেও মানিয়ে নিতে পেরেছে। দেখা হয়নি এমন দক্ষতা unassessed থাকবে। দুই ভিন্ন দিনে অদেখা কাজে সব ক্ষেত্রে অন্তত ২ পেলে পরবর্তী স্তর সুপারিশ করো। এটি অভ্যন্তরীণ অনুশীলনের নিয়ম। যাচাই করা CEFR সার্টিফিকেট হিসেবে দেখাবে না।

পরীক্ষা • শুধু ভিডিও দেখা বা checkbox দিয়ে assessed skill বাড়বে না। প্রমাণের তারিখ, reviewer, prompt ও পুনরায় চেষ্টা দেখাও। AI ছাড়াও শিক্ষক বা partner rubric পূরণ করতে পারবেন।

## ৬। প্রযুক্তিগত হস্তান্তর

- index.html এবং style.css অ্যাপের কাঠামো। app.js routing, recorder, quiz ও local state পরিচালনা করে। english.js-এ stage tuple, course.js-এ পুরোনো video tuple। mentors.js-এর ২৪টি ভিডিও ২১৫ থেকে ২৩৮ নম্বরে সংরক্ষিত। দেখানোর ক্রম order থেকে নাও। P01 শেষ না হওয়া পর্যন্ত পুরোনো তালিকার ক্রম পাল্টাবে না।
- build.mjs নির্দিষ্ট ফাইল dist-এ নেয় এবং কনটেন্ট অনুযায়ী service worker cache version বানায়। নতুন local asset যোগ করলে build.mjs ও sw.js দুটিতেই দেখো। বর্তমানে hash routes ব্যবহার করায় আলাদা SPA rewrite লাগে না।
- manifest.webmanifest ও assets-এ standalone app icon আছে। sw.js কেবল অনুমোদিত স্থির ফাইল precache করে। নতুন সংস্করণ পেতে পুরোনো tab ও installed window বন্ধ করে আবার খোলো। ভবিষ্যতের API, ব্যবহারকারীর ডেটা ও তৃতীয় পক্ষের media cache থেকে বাদ রাখো।
- অফলাইন মানে প্রথম সফল অনলাইন লোডের পরের ব্যবহার। browser data পরিষ্কার হলে progress হারাতে পারে। preview, localhost ও production একই storage ভাগ করে না।
- Setup ও Vercel ধাপ README.md-তে। ভবিষ্যতের server feature যোগ করলে স্থির ফাইল ও API deployment পৃথকভাবে যাচাই করো।

## ৭। Release checklist

- node build.mjs চালাও। dist-এ HTML, JS, CSS, manifest, icons, fonts, sw.js থাকবে। ZIP, নথি ও গোপন ফাইল থাকবে না।
- tests/smoke.cjs চালাও। ৩২০ থেকে ১২৮০ পিক্সেল, keyboard focus, ২০০% zoom, বাংলা লেখা, screen reader labels ও dark system preference পর্যালোচনা করো।
- Vercel preview-তে HTTPS, manifest MIME, worker scope, offline reload, deep link, YouTube fallback ও cache upgrade যাচাই করো। নতুন release-এ পুরোনো notes ও progress মিলিয়ে দেখো।
- Android Chrome ও iPhone Safari-তে বাস্তব install, standalone launch, microphone, background থেকে ফিরে আসা এবং airplane mode পরীক্ষা করো। অসম্পন্ন পরীক্ষা আলাদা রিপোর্ট করো।
- পরিবর্তনের তালিকা, যাচাই, ঝুঁকি ও rollback সংস্করণ লিখে অনুমোদিত পরিবেশে প্রকাশ করো। কোনো সমস্যা হলে আগের deployment ফিরিয়ে আনো এবং migrated data অক্ষত রাখো।

## ৮। প্রমাণ ও রেফারেন্স

বর্তমান Chromium smoke test-এ offline reload, quiz gate, notes, due review, Accent navigation, mock microphone এবং পাঁচ viewport পাস করেছে। বাস্তব ফোন, বাস্তব মাইক্রোফোন এবং Vercel production এখনো যাচাই করা বাকি।

- Council of Europe CEFR global scale — https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale
- MDN PWA installation — https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- Vercel configuration — https://vercel.com/docs/project-configuration/vercel-json
