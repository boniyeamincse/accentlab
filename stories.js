const stories = [
  [
    'Coffee for Two',
    'On my first morning in Chicago, I walked into a tiny coffee shop. “For here or to go?” the cashier asked. “To go, please.” I reached for my wallet. It was at home. “I’ve got it,” said a woman behind me. The next morning, I saw her in line. This time, I paid for two.',
    [
      ['to go', 'সঙ্গে নিয়ে যাওয়ার জন্য', 'Can I get a tea to go?'],
      ['cashier', 'ক্যাশ কাউন্টারের কর্মী', 'The cashier gave me my change.'],
      ['I’ve got it', 'খরচটা আমি দিচ্ছি', 'Put your card away. I’ve got it.'],
    ],
  ],
  [
    'The Empty Seat',
    '“Is this seat taken?” I asked a man on the bus. “Go ahead,” he said, moving his bag. Two stops later, I got up. “This is my stop.” He pointed out the window. “That’s a shoe store.” I checked my map. Wrong bus! He walked me to the right bus stop.',
    [
      [
        'Is this seat taken',
        'এই আসনে কেউ বসেছেন কি',
        'Excuse me, is this seat taken?',
      ],
      ['go ahead', 'নির্দ্বিধায় করুন', 'Go ahead and sit down.'],
      ['my stop', 'যেখানে আমি নামব', 'The library is my stop.'],
    ],
  ],
  [
    'Meet Max',
    'A little dog ran up to me in the park. A boy came after him. “Sorry! He got away.” I held out my hand. The dog dropped a wet tennis ball into it. “What’s his name?” I asked. “Max.” I laughed. “No way! That’s my name, too.” Now we both turn around when the boy calls.',
    [
      ['got away', 'ছুটে পালিয়েছিল', 'Our cat got away last night.'],
      ['held out', 'বাড়িয়ে দিলাম', 'I held out a towel.'],
      ['no way', 'বিশ্বাসই হচ্ছে না', 'No way! We have the same birthday!'],
    ],
  ],
  [
    'The Extra Key',
    'I was locked out of my apartment. I called my sister. “Are you home?” “Not yet. Check under the flowerpot.” I found a spare key and opened the door. A minute later she called back. “Did you water the plant?” I looked at the dry leaves. Now I knew why she kept the key there.',
    [
      [
        'locked out',
        'তালা খুলতে না পেরে বাইরে আটকা',
        'We got locked out of the car.',
      ],
      ['not yet', 'এখনও না', 'Is lunch ready? Not yet.'],
      ['spare key', 'অতিরিক্ত চাবি', 'Dad keeps a spare key.'],
    ],
  ],
  [
    'Two Dozen',
    'Mom asked me to pick up a dozen eggs. At the store, I saw a sign that said, “Buy one, get one free.” I came home with two cartons. My brother came in behind me with two more. Mom looked at us and smiled. “How about pancakes for dinner?”',
    [
      ['pick up', 'পথে কিনে আনা', 'Please pick up some rice.'],
      ['a dozen', 'বারোটি', 'We need a dozen rolls.'],
      ['how about', 'কেমন হয় যদি', 'How about a walk after lunch?'],
    ],
  ],
  [
    'The Blue Shirt',
    '“Can I try this on?” I asked. The clerk showed me a fitting room. The blue shirt was too big. “Do you have a smaller size?” She looked at the tag and smiled. “You’re in the kids’ section, but that’s a shirt for dads.” I bought it for my father instead.',
    [
      ['try this on', 'এটি পরে দেখা', 'May I try this on before I pay?'],
      [
        'fitting room',
        'পোশাক পরে দেখার ঘর',
        'The fitting room is on the left.',
      ],
      ['instead', 'তার বদলে', 'We had soup instead.'],
    ],
  ],
  [
    'A Warm Welcome',
    'I heard a knock at the door. My new neighbor was holding a pie. “Welcome to the building! I live next door.” I invited her in. “Make yourself at home.” She looked around my empty apartment. We sat on two boxes and ate pie with our hands.',
    [
      ['next door', 'পাশের বাড়িতে বা ফ্ল্যাটে', 'My aunt lives next door.'],
      [
        'make yourself at home',
        'নিজের বাড়ির মতো স্বচ্ছন্দে থাকুন',
        'Come in and make yourself at home.',
      ],
      ['empty', 'খালি', 'The bus was empty.'],
    ],
  ],
  [
    'Five More Minutes',
    'My alarm went off at seven. “Five more minutes,” I said. When I opened my eyes, it was nine. I jumped out of bed and called my boss. “I’m running late!” He sounded sleepy. “Sam, it’s Sunday.” I went back to bed, but now I was wide awake.',
    [
      ['went off', 'বেজে উঠল', 'The timer went off at noon.'],
      ['running late', 'সময়ের চেয়ে পিছিয়ে থাকা', 'I’m running late for class.'],
      ['wide awake', 'পুরোপুরি জেগে', 'The baby is wide awake.'],
    ],
  ],
  [
    'The Last Slice',
    'There was one slice of pizza left. My brother and I both wanted it. “Let’s split it,” I said. “Sounds good.” I cut it into two pieces. One was much bigger. “You cut it,” he said, “so I get to choose.” Next time, I’ll use a ruler.',
    [
      ['slice', 'পাতলা করে কাটা টুকরো', 'I had a slice of cake.'],
      ['split it', 'ভাগ করে নেওয়া', 'This sandwich is huge. Let’s split it.'],
      ['sounds good', 'বেশ ভালো প্রস্তাব', 'Friday at six sounds good.'],
    ],
  ],
  [
    'A Dollar Short',
    'I wanted a notebook at the school store. I counted my change. I was a dollar short. “Hang on,” my friend said. She bought a pack of two notebooks and handed me one. “How much do I owe you?” I asked. “Just help me with math tonight.”',
    [
      ['change', 'খুচরা টাকা', 'Do you have any change?'],
      ['a dollar short', 'এক ডলার কম', 'I’m a dollar short for the bus fare.'],
      ['hang on', 'একটু অপেক্ষা করো', 'Hang on, I need my coat.'],
    ],
  ],
  [
    'Dinner at Six',
    '“Come over around six,” Ben said. “Should I bring anything?” “Just yourself.” I still brought flowers. He opened the door in an apron, covered in flour. “Can you cook?” he asked. An hour later, we were eating takeout on the couch. The flowers looked great.',
    [
      ['come over', 'বাড়িতে বেড়াতে আসা', 'Come over after work.'],
      ['apron', 'রান্নার সময় পরার আবরণ', 'I tied my apron.'],
      ['takeout', 'রেস্তোরাঁ থেকে আনা খাবার', 'Let’s order takeout tonight.'],
    ],
  ],
  [
    'Rain Check',
    'We planned to play tennis after school. Then the sky turned gray. “Can I take a rain check?” Jo asked. I looked up. “Sure. Tomorrow?” “Actually, my shoes are still wet from yesterday.” We went to the gym and played in our socks until the coach saw us.',
    [
      [
        'take a rain check',
        'অন্য দিন করার প্রস্তাব দেওয়া',
        'Can I take a rain check on lunch?',
      ],
      ['actually', 'আসলে', 'Actually, I live nearby.'],
      ['coach', 'প্রশিক্ষক', 'Our coach arrived early.'],
    ],
  ],
  [
    'A New Haircut',
    '“Just a trim,” I told the barber. “Keep it long on top.” He nodded. Halfway through, a little boy came in with his dad. “I want his haircut!” he said, pointing at me. The barber grinned. “Mind if I finish it first?”',
    [
      ['a trim', 'চুল সামান্য ছাঁটা', 'I need a trim before the wedding.'],
      ['barber', 'নাপিত', 'My barber works on Sundays.'],
      ['mind if I', 'আমি করলে আপত্তি আছে কি', 'Mind if I open the window?'],
    ],
  ],
  [
    'Laundry Day',
    'I put my clothes in the washer and went upstairs. When I came back, someone had left a note on the lid. “Out of order.” My clothes were dry. A woman waved from the corner. “Use mine. I’m all done.” I thanked her and moved my basket.',
    [
      ['washer', 'কাপড় ধোয়ার মেশিন', 'The washer is full.'],
      ['out of order', 'নষ্ট বা অচল', 'The elevator is out of order.'],
      ['all done', 'কাজ পুরো শেষ', 'Are you all done with breakfast?'],
    ],
  ],
  [
    'The Quiet Room',
    '“Keep it down, please,” the librarian whispered. I wasn’t talking. Then I heard music coming from my backpack. My phone was playing a song. I turned it off. The librarian leaned closer. “By the way, what’s the name of that song?”',
    [
      ['keep it down', 'শব্দ কমাও', 'Please keep it down after ten.'],
      ['whispered', 'ফিসফিস করে বললেন', 'She whispered my name.'],
      ['by the way', 'কথা প্রসঙ্গে', 'By the way, how was your trip?'],
    ],
  ],
  [
    'A Lift Home',
    'My bike had a flat tire. “Need a ride?” Mrs. Lee called from her car. “Thanks, but what about my bike?” She opened the trunk. It was full of balloons. We tied the balloons to the back seat and put the bike in the trunk. I got home just in time for my surprise party.',
    [
      [
        'flat tire',
        'হাওয়া বেরিয়ে যাওয়া টায়ার',
        'We had a flat tire on the highway.',
      ],
      ['need a ride', 'গাড়িতে পৌঁছে দিতে হবে কি', 'Do you need a ride to work?'],
      ['trunk', 'গাড়ির পেছনের মাল রাখার জায়গা', 'Put the bags in the trunk.'],
    ],
  ],
  [
    'The Wrong Bag',
    'I grabbed a brown paper bag from the counter. At my desk I found a salad instead of a burger. My phone rang. “Did you get my lunch?” my coworker asked. We met halfway down the hall. “Want to trade?” she asked. I kept the salad. It was delicious.',
    [
      ['grabbed', 'দ্রুত তুলে নিলাম', 'I grabbed my keys and ran.'],
      ['coworker', 'সহকর্মী', 'My coworker lives nearby.'],
      ['trade', 'অদলবদল করা', 'Can we trade seats?'],
    ],
  ],
  [
    'A Little Lost',
    '“Excuse me, how far is the post office?” I asked a woman with a stroller. “Two blocks. Take a left at the light.” I thanked her. Five minutes later, I saw her again. “I said left,” she said gently. This time she walked with me.',
    [
      ['stroller', 'শিশুকে বসিয়ে ঠেলার গাড়ি', 'We folded the stroller.'],
      [
        'blocks',
        'দুই মোড়ের মাঝের রাস্তার অংশগুলো',
        'The park is three blocks away.',
      ],
      ['take a left', 'বাঁ দিকে মোড় নাও', 'Take a left after the bridge.'],
    ],
  ],
  [
    'Free Samples',
    'At the farmers market, a man offered me a free sample of cheese. “Give it a try.” It was soft and salty. “How much is it?” I asked. “Eight dollars a pound.” I bought half a pound. On the way home, I ate half of that.',
    [
      ['free sample', 'বিনামূল্যে দেওয়া নমুনা', 'May I have a free sample?'],
      [
        'give it a try',
        'একবার চেষ্টা করে দেখো',
        'It looks hard, but give it a try.',
      ],
      ['on the way home', 'বাড়ি ফেরার পথে', 'I saw Ben on the way home.'],
    ],
  ],
  [
    'Movie Night',
    'We couldn’t agree on a movie. Dad wanted action, Mom wanted a comedy, and I wanted a mystery. “Let’s flip a coin,” Dad said. “There are three of us,” I pointed out. While we argued, my little sister found the remote. We watched cartoons.',
    [
      [
        'agree on',
        'এক বিষয়ে একমত হওয়া',
        'We agreed to meet but couldn’t agree on a time.',
      ],
      [
        'flip a coin',
        'কয়েন ছুড়ে সিদ্ধান্ত নেওয়া',
        'Let’s flip a coin for the last seat.',
      ],
      ['remote', 'রিমোট কন্ট্রোল', 'The remote is under the sofa.'],
    ],
  ],
  [
    'The Missing Package',
    'My phone said my package was delivered. The front porch was empty. I checked the photo. The door in it was red. Mine was green. Across the street, a man with a red door was holding my box. “Looking for this?” he called. I was holding his.',
    [
      [
        'delivered',
        'পৌঁছে দেওয়া হয়েছে',
        'Your desk will be delivered tomorrow.',
      ],
      ['front porch', 'বাড়ির সামনের বারান্দা', 'We had tea on the front porch.'],
      [
        'across the street',
        'রাস্তার ওপারে',
        'A bakery opened across the street.',
      ],
    ],
  ],
  [
    'Hold the Onions',
    '“One cheeseburger. Hold the onions, please.” The server repeated my order. When my plate arrived, it had a mountain of onion rings on the side. I started to explain. My friend slid his fries over to me. “I’ll take care of those,” he said.',
    [
      [
        'hold the onions',
        'পেঁয়াজ বাদ দিন',
        'I’ll have a taco. Hold the onions.',
      ],
      ['on the side', 'আলাদা করে পাশে', 'Can I get the sauce on the side?'],
      [
        'take care of',
        'দায়িত্ব নেওয়া বা সামলে নেওয়া',
        'I’ll take care of dinner.',
      ],
    ],
  ],
  [
    'An Early Flight',
    'We had to leave before sunrise. I set two alarms and packed the night before. At the airport, Dad checked the departure board. “Our flight’s delayed.” We found a table near the gate. Dad fell asleep before I could even ask what he wanted for breakfast.',
    [
      ['sunrise', 'সূর্যোদয়', 'We watched the sunrise together.'],
      [
        'departure board',
        'যাত্রা শুরুর সময়সূচির বোর্ড',
        'Check the departure board for our gate.',
      ],
      ['delayed', 'নির্ধারিত সময়ের চেয়ে দেরি', 'The train was delayed by snow.'],
    ],
  ],
  [
    'The Dog Walker',
    'I agreed to walk my neighbor’s dog while she was away. “He knows the route,” she told me. At the first corner, he pulled me into a bakery and sat down. The baker handed him a treat. “Same time tomorrow?” she asked. The dog was already wagging his tail.',
    [
      ['route', 'যাওয়ার নির্দিষ্ট পথ', 'This route takes longer.'],
      ['treat', 'বিশেষ খাবার বা পুরস্কার', 'I gave the puppy a treat.'],
      ['wagging', 'এদিক-ওদিক নাড়ছে', 'The dog kept wagging its tail.'],
    ],
  ],
  [
    'A Phone Call',
    '“Hi, is Elena there?” a voice asked. “Sorry, wrong number.” A minute later the same woman called back. “I’m so sorry. My glasses are missing.” I read my number slowly. “Oh, I see the problem,” she said. “I’m calling my old number!”',
    [
      ['wrong number', 'ভুল ফোন নম্বর', 'I think you have the wrong number.'],
      ['called back', 'আবার ফোন করলেন', 'The office called back at noon.'],
      ['missing', 'খুঁজে পাওয়া যাচ্ছে না', 'One of my earrings is missing.'],
    ],
  ],
  [
    'A Table for Four',
    'The restaurant was packed. “Do you have a reservation?” the host asked. “Yes, under Park.” He checked twice. Nothing. Then my daughter pointed to a sign outside the window. The restaurant across the road had almost the same name. We made it there with a minute to spare.',
    [
      ['packed', 'লোকে ঠাসা', 'The train was packed.'],
      ['reservation', 'আগে থেকে বুকিং', 'I have a reservation for two.'],
      ['to spare', 'বাড়তি হাতে থাকা', 'We arrived with ten minutes to spare.'],
    ],
  ],
  [
    'A Broken Umbrella',
    'A gust of wind turned my umbrella inside out. I ducked into a bookstore to stay dry. “Rough day?” the owner asked. I nodded. He handed me a towel and pointed to a shelf labeled Travel. “Pick somewhere sunny.” I spent the next hour in Hawaii without leaving the store.',
    [
      ['gust', 'দমকা হাওয়া', 'A gust blew my hat away.'],
      ['inside out', 'ভেতরের দিক বাইরে', 'Your shirt is inside out.'],
      ['ducked into', 'তাড়াতাড়ি ঢুকে পড়লাম', 'We ducked into a café.'],
    ],
  ],
  [
    'The Yard Sale',
    'A kid at a yard sale was selling a wooden train for five dollars. “Would you take three?” I asked. He shook his head. “Four?” He thought for a moment. “Five, but I’ll throw in the bridge.” I handed him the money. The bridge was twice as big as the train.',
    [
      [
        'yard sale',
        'বাড়ির উঠানে পুরোনো জিনিস বিক্রি',
        'We found a lamp at a yard sale.',
      ],
      [
        'would you take',
        'এ দামে দিতে রাজি হবেন কি',
        'Would you take ten dollars for both?',
      ],
      ['throw in', 'সঙ্গে বিনা খরচে যোগ করা', 'I’ll throw in a free case.'],
    ],
  ],
  [
    'Borrowed Sugar',
    'We ran out of sugar halfway through making cookies. I knocked on Nina’s door. “Could I borrow a cup?” She handed me a jar. “Only if I get to taste one.” When I brought the cookies over, she poured two glasses of milk. She had been waiting.',
    [
      ['ran out of', 'ফুরিয়ে গিয়েছিল', 'We ran out of milk.'],
      ['halfway through', 'মাঝপথে', 'It rained halfway through the game.'],
      ['borrow', 'ধার নেওয়া', 'Can I borrow your pen?'],
    ],
  ],
  [
    'The First Snow',
    'I woke up to a white street and a message from school. “Snow day!” I pulled on my boots and rushed outside. Mr. Hall was trying to clear his driveway. I grabbed a shovel. An hour later, he brought out hot chocolate. We used the snow to build a tiny version of his house.',
    [
      ['snow day', 'তুষারপাতের কারণে ছুটির দিন', 'We stayed home on a snow day.'],
      ['driveway', 'বাড়িতে গাড়ি ঢোকানোর পথ', 'Park in the driveway.'],
      ['shovel', 'বেলচা', 'Use a shovel to move the dirt.'],
    ],
  ],
  [
    'A Favor at Work',
    '“Can you cover my shift on Friday?” Noah asked. “My daughter’s in a school play.” I checked my calendar. “Sure, if you can work Saturday.” He agreed right away. On Saturday morning, I sat down in a crowded school theater. My son was in the same play, just in a different cast.',
    [
      [
        'cover my shift',
        'আমার পালায় কাজ করা',
        'Could you cover my shift tonight?',
      ],
      ['right away', 'সঙ্গে সঙ্গে', 'I’ll call right away.'],
      ['cast', 'নাটকের অভিনয়শিল্পীদের দল', 'The cast took a bow.'],
    ],
  ],
  [
    'A Dead Battery',
    'My car wouldn’t start after work. I called my roommate. “I think the battery’s dead.” “Sit tight. I’m on my way.” She showed up on a bicycle with a small black box. I laughed until she connected it to the battery. Ten seconds later, the engine started.',
    [
      ['roommate', 'একই বাসায় থাকা সঙ্গী', 'My roommate pays half the rent.'],
      [
        'sit tight',
        'যেখানে আছ সেখানেই অপেক্ষা করো',
        'Sit tight until I get there.',
      ],
      ['on my way', 'রওনা হয়েছি', 'I’m on my way to the station.'],
    ],
  ],
  [
    'The Library Card',
    'I took my little cousin to get a library card. “Can I check out ten books?” he asked. “Sure. They’re due in three weeks.” On the way out, he gave me half the stack. “These are yours. You read the first five, and I’ll tell you what happens in the others.”',
    [
      [
        'check out',
        'লাইব্রেরি থেকে ধার নেওয়া',
        'Can I check out this magazine?',
      ],
      ['due', 'ফেরত দেওয়ার নির্ধারিত সময়', 'My books are due tomorrow.'],
      ['stack', 'একটার ওপর আরেকটা রাখা স্তূপ', 'A stack of plates fell.'],
    ],
  ],
  [
    'Dinner for One',
    'I tried a new recipe for soup. It called for two cloves of garlic. I used two whole heads. My roommate came home and stopped in the doorway. “That smells strong.” I tasted a spoonful. “How do you feel about pizza?” I asked. She was already dialing.',
    [
      [
        'called for',
        'রেসিপিতে প্রয়োজন ছিল',
        'The recipe called for fresh basil.',
      ],
      ['cloves', 'রসুনের কোয়া', 'Chop three cloves of garlic.'],
      ['spoonful', 'এক চামচ পরিমাণ', 'Try a spoonful of honey.'],
    ],
  ],
  [
    'The Gym Buddy',
    'I signed up for a free class at the gym. Everyone seemed to know the steps except me. “Just follow my lead,” said the woman beside me. We turned left when everyone else turned right. “First time?” I asked. “Second,” she said. We both came back the next week.',
    [
      ['signed up', 'নাম লিখিয়েছিলাম', 'I signed up for Spanish.'],
      ['except', 'ছাড়া', 'Everyone came except Luis.'],
      [
        'follow my lead',
        'আমাকে দেখে একইভাবে করো',
        'Watch my feet and follow my lead.',
      ],
    ],
  ],
  [
    'The Good Mug',
    'I accidentally broke my dad’s favorite mug. I searched online for a replacement, but the design was out of stock. Finally, I told him. “That old thing? I only used it because you gave it to me.” We went to a pottery studio and made two new ones together.',
    [
      [
        'accidentally',
        'অনিচ্ছায় বা ভুল করে',
        'I accidentally deleted the photo.',
      ],
      ['replacement', 'বদলি জিনিস', 'We need a replacement for this wheel.'],
      ['out of stock', 'মজুত শেষ', 'The blue model is out of stock.'],
    ],
  ],
  [
    'The Shortcut',
    '“I know a shortcut,” Luis said. We took a narrow path behind the school and ended up at a locked gate. We had to turn around. By the time we reached the field, the game was over. On the way back, Luis opened his mouth. “Don’t,” I said.',
    [
      ['shortcut', 'ছোট রাস্তা', 'This shortcut saves ten minutes.'],
      ['ended up', 'শেষ পর্যন্ত গিয়ে পৌঁছালাম', 'We ended up at the beach.'],
      ['turn around', 'উল্টো দিকে ঘোরা', 'Turn around at the next light.'],
    ],
  ],
  [
    'The Birthday Text',
    'I sent “Happy birthday!” to the wrong group chat. A man from my old building replied, “Thanks! How did you know?” I had no idea it was his birthday. Before I could explain, six more neighbors sent him good wishes. I put my phone away and let him enjoy it.',
    [
      [
        'group chat',
        'একসঙ্গে অনেকের বার্তা বিনিময়ের জায়গা',
        'Share the address in our group chat.',
      ],
      ['replied', 'উত্তর দিলেন', 'She replied with a smile.'],
      ['had no idea', 'একেবারেই জানতাম না', 'I had no idea you could sing.'],
    ],
  ],
  [
    'A Better View',
    'Our concert tickets were cheap, but a huge pole blocked the stage. I asked an usher if we could move. “Let me check.” She came back with two tickets for the front row. We could see everything. Unfortunately, the singer could also see us trying to remember the words.',
    [
      ['blocked', 'আড়াল করেছিল', 'A truck blocked the sign.'],
      ['usher', 'দর্শককে আসন দেখান যিনি', 'The usher checked my ticket.'],
      ['front row', 'সামনের সারি', 'We sat in the front row.'],
    ],
  ],
  [
    'The Lost Wallet',
    'I found a wallet near the grocery carts. There was no ID inside, just cash and a receipt for dog food. I turned it in at the service desk. A worried man hurried over. “Did anyone find a wallet?” The clerk asked what was inside. “Enough money for dinner and proof my dog eats better than I do.”',
    [
      ['receipt', 'কেনাকাটার রসিদ', 'Keep your receipt for returns.'],
      [
        'turned it in',
        'কর্তৃপক্ষের কাছে জমা দিলাম',
        'I found a phone and turned it in.',
      ],
      ['proof', 'প্রমাণ', 'Do you have proof of payment?'],
    ],
  ],
  [
    'Bad Timing',
    'I called my friend in California at nine in the morning from New York. “Did I wake you up?” I asked. “What gave it away?” he mumbled. I’d forgotten the time difference. That night, my phone rang at midnight. “Hey,” he said brightly. “Is this a good time?”',
    [
      [
        'what gave it away',
        'কী দেখে বুঝলে',
        'You knew I was nervous? What gave it away?',
      ],
      ['mumbled', 'অস্পষ্টভাবে বলল', 'He mumbled a quick apology.'],
      [
        'time difference',
        'দুই জায়গার সময়ের ব্যবধান',
        'There’s a two-hour time difference.',
      ],
    ],
  ],
  [
    'The Potluck',
    'Our office held a potluck on Friday. I brought a homemade pie, and someone set it beside another pie that looked exactly the same. At lunch, everyone asked me for the recipe. I was about to share it when I noticed mine was still untouched. The other pie came from the gas station.',
    [
      [
        'potluck',
        'যে ভোজে সবাই খাবার নিয়ে আসেন',
        'Bring a dish to the potluck.',
      ],
      ['homemade', 'বাড়িতে বানানো', 'We sell homemade bread.'],
      ['untouched', 'কেউ ছোঁয়নি এমন', 'His lunch sat untouched.'],
    ],
  ],
  [
    'The Dentist’s Office',
    'I was filling out a form when the receptionist asked for my insurance card. I checked every pocket. “I can email you a copy,” I offered. “That works.” As I reached for my phone, the card fell out of its case. “Even better,” she said, sliding the form back.',
    [
      ['filling out', 'তথ্য লিখে পূরণ করা', 'I’m filling out an application.'],
      ['receptionist', 'অভ্যর্থনাকর্মী', 'The receptionist confirmed my visit.'],
      ['that works', 'ওটা হলেই চলবে', 'Two o’clock? That works for me.'],
    ],
  ],
  [
    'One More Stop',
    'The bus driver announced a detour. I had an interview in twenty minutes and no idea where to get off. A passenger saw me studying the map. “Stay on for one more stop. There’s a footbridge behind the bank.” I reached the office early enough to hold the door for my interviewer.',
    [
      ['detour', 'বিকল্প ঘুরপথ', 'We took a detour around the bridge.'],
      ['get off', 'যানবাহন থেকে নামা', 'We get off at City Hall.'],
      ['footbridge', 'পথচারীদের সেতু', 'Cross the footbridge by the lake.'],
    ],
  ],
  [
    'A Little Rusty',
    'I hadn’t played guitar in years. At a family picnic, my uncle handed me his old guitar. “Play something.” “I’m a little rusty,” I warned him. I missed the first few notes, but my grandmother started singing. By the second verse, nobody could hear my mistakes over the sound of everyone singing along.',
    [
      [
        'a little rusty',
        'চর্চার অভাবে কিছুটা দুর্বল',
        'My French is a little rusty.',
      ],
      ['verse', 'গানের স্তবক', 'I forgot the last verse.'],
      ['singing along', 'সঙ্গে গলা মেলানো', 'The crowd was singing along.'],
    ],
  ],
  [
    'The Refund',
    'My new headphones stopped working on the train. I went back to the store and asked for a refund. “Have you tried charging them?” the clerk asked. “All night.” She pulled a clear sticker off the charging port. A green light came on. “Can we keep this between us?” I asked.',
    [
      ['refund', 'ফেরত পাওয়া টাকা', 'They offered a full refund.'],
      [
        'charging port',
        'চার্জার লাগানোর সংযোগস্থল',
        'The charging port is loose.',
      ],
      [
        'keep this between us',
        'কথাটা নিজেদের মধ্যে রাখা',
        'Please keep this between us until Friday.',
      ],
    ],
  ],
  [
    'The Lunch Break',
    'I usually eat lunch at my desk. One afternoon a coworker convinced me to step outside. We spotted a food truck I’d never noticed, right around the corner. The owner greeted my coworker by name. “The usual?” he asked. A month later, he started asking me the same question.',
    [
      ['convinced', 'রাজি করিয়েছিল', 'My sister convinced me to stay.'],
      [
        'around the corner',
        'খুব কাছেই মোড় ঘুরে',
        'The pharmacy is around the corner.',
      ],
      ['the usual', 'বরাবর যা নেওয়া হয়', 'I’ll have the usual, please.'],
    ],
  ],
  [
    'A Friendly Reminder',
    'My landlord sent a friendly reminder about rent. I checked my bank account. The payment had gone through on Monday. I sent him a screenshot. “Sorry,” he wrote. “I meant to remind myself to send you a receipt.” Two minutes later, another message arrived. “Please remind me if I forget.”',
    [
      ['landlord', 'বাড়িওয়ালা', 'The landlord fixed the sink.'],
      ['reminder', 'মনে করিয়ে দেওয়ার বার্তা', 'Set a reminder for tomorrow.'],
      ['gone through', 'সফলভাবে সম্পন্ন হয়েছে', 'Has the transfer gone through?'],
    ],
  ],
  [
    'The Bake Sale',
    'Our class was raising money for a field trip. Everyone brought cookies except Owen, who brought a jar of pickles. “Trust me,” he said. By noon, the teachers had bought all the pickles. “After tasting twenty cookies,” our principal explained, “you’d pay almost anything for something salty.”',
    [
      [
        'raising money',
        'তহবিল সংগ্রহ করা',
        'We’re raising money for new books.',
      ],
      ['field trip', 'শিক্ষাসফর', 'Our field trip starts at eight.'],
      ['principal', 'বিদ্যালয়ের প্রধান', 'The principal greeted the students.'],
    ],
  ],
  [
    'The Surprise Guest',
    'I was about to join a video call when my cat climbed onto my keyboard. I tried to move him, but he wouldn’t budge. “You’re on mute,” my manager said. I finally found the button. Before I could speak, my cat gave a long, loud answer. Everyone voted to keep him on the team.',
    [
      ['about to', 'এখনই কিছু করতে যাচ্ছি', 'I’m about to leave.'],
      ['wouldn’t budge', 'একটুও নড়ছিল না', 'The drawer wouldn’t budge.'],
      ['on mute', 'মাইক্রোফোন বন্ধ অবস্থায়', 'I spoke for a minute on mute.'],
    ],
  ],
  [
    'A Change of Plans',
    'Our campsite flooded overnight. We packed up in the rain and drove toward town. The only motel had a vacancy, but the room had one bed for four people. We took it anyway. That evening we pitched our little tent on the dry carpet. The kids declared it the best camping trip ever.',
    [
      ['campsite', 'তাঁবু খাটানোর জায়গা', 'Our campsite overlooks the river.'],
      ['vacancy', 'খালি ঘর বা স্থান', 'Does the hotel have a vacancy?'],
      ['pitched', 'তাঁবু খাটালাম', 'We pitched a tent by the lake.'],
    ],
  ],
  [
    'Secondhand Treasure',
    'I bought a secondhand cookbook for a dollar. Tucked inside was a handwritten recipe for peach pie. At the bottom someone had written, “Call Ruth if it falls apart.” There was no phone number. I baked it anyway. It fell apart, so I served it in bowls and called it peach pudding.',
    [
      ['secondhand', 'আগে অন্যের ব্যবহৃত', 'He bought a secondhand bike.'],
      [
        'tucked inside',
        'ভেতরে গুঁজে রাখা',
        'I found a note tucked inside the bag.',
      ],
      ['falls apart', 'ভেঙে টুকরো হয়ে যায়', 'The bread falls apart when wet.'],
    ],
  ],
  [
    'The Night Shift',
    'My sister works the night shift at a hospital. When she moved in, I promised to keep the apartment quiet during the day. On Monday, the building started renovations. I bought her earplugs. She handed them back. “I slept through the drilling. It’s your habit of checking on me every hour that wakes me up.”',
    [
      ['night shift', 'রাতের কাজের পালা', 'I’m on the night shift this week.'],
      [
        'renovations',
        'মেরামত ও সংস্কারের কাজ',
        'The shop closed for renovations.',
      ],
      ['slept through', 'ঘুমের কারণে টের পাইনি', 'I slept through the storm.'],
    ],
  ],
  [
    'The Job Fair',
    'At a job fair, a recruiter asked me to describe a problem I’d solved. My mind went blank. Then his display started to tip over. I grabbed the frame and tightened a loose screw with a coin. “Can I use that?” I asked. He wrote something on my résumé and invited me to an interview.',
    [
      ['recruiter', 'কর্মী নিয়োগকারী', 'A recruiter called me yesterday.'],
      [
        'my mind went blank',
        'মাথায় কিছুই আসছিল না',
        'During the speech, my mind went blank.',
      ],
      ['tip over', 'কাত হয়ে উল্টে পড়া', 'Don’t let the vase tip over.'],
    ],
  ],
  [
    'An Honest Review',
    'A new café opened downstairs. The owner asked me for honest feedback. “The coffee is great,” I said, “but the music is a bit loud.” He turned it down. The next morning he pointed to a new sign. “Quiet hours until ten.” Every table was full of students, and nobody was wearing headphones.',
    [
      ['feedback', 'মতামত', 'Thanks for your feedback on my draft.'],
      ['a bit', 'সামান্য', 'I’m a bit tired.'],
      [
        'turned it down',
        'শব্দ কমিয়ে দিলেন',
        'The radio was loud, so I turned it down.',
      ],
    ],
  ],
  [
    'The Busker',
    'Every Friday, a musician played outside my subway station. I’d drop a quarter in his case and hurry past. One evening, my train was canceled. I stayed for an entire song, then another. When the trains started running again, I walked home humming a tune I’d been passing by for months.',
    [
      ['quarter', '২৫ সেন্টের মুদ্রা', 'I need a quarter for the cart.'],
      ['canceled', 'বাতিল হয়েছিল', 'Our meeting was canceled.'],
      ['humming', 'গুনগুন করা', 'I heard someone humming in the kitchen.'],
    ],
  ],
  [
    'The Moving Crew',
    'My friends volunteered to help me move. We got the sofa up three flights of stairs before realizing it wouldn’t fit through the door. I was ready to give up. Then my quietest friend asked, “Do the legs come off?” They did. We carried it straight in and spent an hour looking for the screws.',
    [
      [
        'volunteered',
        'স্বেচ্ছায় এগিয়ে এসেছিল',
        'Two parents volunteered to drive.',
      ],
      [
        'flights of stairs',
        'সিঁড়ির একাধিক ধাপসমষ্টি',
        'I climbed two flights of stairs.',
      ],
      ['come off', 'খুলে আলাদা হওয়া', 'Does the cover come off?'],
    ],
  ],
  [
    'The Wrong Exit',
    'I missed an exit on the freeway. The next one was twelve miles away. My niece spotted a roadside stand selling strawberries and asked if we could pull over. We bought a basket and ate them beside a lake. On the way home, she asked me to miss the same exit again.',
    [
      ['freeway', 'দ্রুতগতির বড় সড়ক', 'The freeway was busy.'],
      [
        'roadside stand',
        'রাস্তার ধারের ছোট দোকান',
        'A roadside stand sells corn here.',
      ],
      ['pull over', 'গাড়ি পাশে নিয়ে থামানো', 'Please pull over near the sign.'],
    ],
  ],
  [
    'The Spare Ticket',
    'My friend came down with a cold on the day of the baseball game. I offered his ticket to my neighbor, who’d never seen a game. By the fifth inning, she was explaining the rules to me. She’d spent the entire bus ride reading up on baseball so I wouldn’t have to miss a play.',
    [
      ['came down with', 'অসুস্থ হয়ে পড়ল', 'I came down with the flu.'],
      ['inning', 'বেসবল খেলার একটি পর্ব', 'The first inning ended quickly.'],
      [
        'reading up on',
        'জানতে বিস্তারিত পড়া',
        'I’m reading up on local history.',
      ],
    ],
  ],
  [
    'A Small Mix-Up',
    'At the dry cleaner’s, I picked up a suit that looked just like mine. At home, I found a wedding speech in the pocket. I rushed back. A nervous man was waiting in my suit, holding my grocery list. “I was starting to think,” he said, “that I’d written the world’s shortest toast.”',
    [
      [
        'dry cleaner’s',
        'ড্রাই ক্লিন করার দোকান',
        'My coat is at the dry cleaner’s.',
      ],
      ['grocery list', 'মুদিবাজারের তালিকা', 'Add eggs to the grocery list.'],
      [
        'toast',
        'কারও সম্মানে সংক্ষিপ্ত শুভেচ্ছা বক্তব্য',
        'My brother gave a toast at dinner.',
      ],
    ],
  ],
  [
    'An Extra Mile',
    'Our delivery driver noticed the front steps were icy. Instead of leaving the groceries outside, she called and waited by the garage. “I didn’t want you taking a chance,” she said. I sent a message to her supervisor about how she’d gone the extra mile. Next week, she arrived with a promotion and a trainee.',
    [
      ['taking a chance', 'ঝুঁকি নেওয়া', 'I’m not taking a chance on icy roads.'],
      [
        'gone the extra mile',
        'প্রত্যাশার চেয়েও বেশি সাহায্য করেছেন',
        'Our guide has gone the extra mile.',
      ],
      ['trainee', 'প্রশিক্ষণার্থী', 'The trainee watched carefully.'],
    ],
  ],
  [
    'A Tight Deadline',
    'We had a tight deadline and three pages left to edit. “Can you take a look at the introduction?” I asked Mira. She crossed out the entire first paragraph. “You already said this on page two.” I nearly objected. Then I read the shorter version aloud. For once, I finished a speech ahead of schedule.',
    [
      [
        'tight deadline',
        'কাজ শেষ করার খুব কম সময়',
        'We’re working against a tight deadline.',
      ],
      ['crossed out', 'দাগ টেনে বাদ দিয়েছিল', 'I crossed out the old address.'],
      [
        'ahead of schedule',
        'নির্ধারিত সময়ের আগে',
        'The repairs finished ahead of schedule.',
      ],
    ],
  ],
  [
    'The Open House',
    'At an open house, the agent described a bedroom as cozy. My husband stretched out both arms and touched opposite walls. “It’s a little cramped,” he whispered. I was ready to leave when our daughter stepped inside. “My very own room?” We measured her bed that night. It fit, with room for a bookshelf.',
    [
      [
        'open house',
        'সম্ভাব্য ক্রেতাদের জন্য বাড়ি দেখার আয়োজন',
        'We toured an open house on Sunday.',
      ],
      ['cozy', 'ছোট ও আরামদায়ক', 'This corner feels cozy.'],
      ['cramped', 'নড়াচড়ার জায়গা কম', 'The back seat felt cramped.'],
    ],
  ],
  [
    'The Volunteer List',
    'When the community center needed tutors, I put my name down for math. At my first session, the coordinator handed me a guitar. Someone had shifted the names one row down in a spreadsheet. My student looked disappointed when I explained. Then she asked whether fractions could help her count beats. We found a way to do both.',
    [
      [
        'put my name down',
        'নাম লিখিয়েছিলাম',
        'I put my name down for Tuesday.',
      ],
      ['coordinator', 'সমন্বয়কারী', 'Ask the coordinator for a schedule.'],
      ['fractions', 'ভগ্নাংশ', 'We practiced fractions with pizza slices.'],
    ],
  ],
  [
    'The Unsent Email',
    'I was annoyed by a customer’s complaint and wrote a long reply. Before hitting send, I decided to sleep on it. The next morning I reread the original message. The customer was defending us against someone else’s criticism. I deleted my draft and wrote two words instead. “Thank you.”',
    [
      ['annoyed', 'বিরক্ত', 'She sounded annoyed on the phone.'],
      [
        'sleep on it',
        'রাত পেরিয়ে ভেবে সিদ্ধান্ত নেওয়া',
        'Let me sleep on it before I decide.',
      ],
      ['draft', 'খসড়া', 'Please review my first draft.'],
    ],
  ],
  [
    'The Front Desk',
    'A guest reported a leak in her hotel room. I offered to switch her to another floor, but she was reluctant to move. “My mother’s next door, and she needs me nearby.” We found two rooms across from each other downstairs. When I brought the keys, her mother asked if they could be a little farther apart.',
    [
      ['leak', 'পানি চুইয়ে পড়া', 'There’s a leak under the sink.'],
      ['switch', 'বদলে দেওয়া', 'Can we switch tables?'],
      ['reluctant', 'অনিচ্ছুক', 'He was reluctant to speak first.'],
    ],
  ],
  [
    'A Fair Trade',
    'My neighbor offered to fix my bike in exchange for a cooking lesson. I taught him how to make lentil soup while he adjusted the brakes. A week later he knocked on my door with a bowl. “Is it supposed to be this thick?” I handed him my helmet. “Are the brakes supposed to squeak?”',
    [
      [
        'in exchange for',
        'বিনিময়ে',
        'She offered lunch in exchange for a ride.',
      ],
      ['adjusted', 'ঠিকমতো বসিয়েছিলেন', 'I adjusted the mirror.'],
      ['squeak', 'চিঁ চিঁ শব্দ করা', 'My new shoes squeak on tile.'],
    ],
  ],
  [
    'The Reunion',
    'At our high school reunion, I recognized nearly everyone except the man who greeted me by name. He asked about my parents, my dog, even my old skateboard. Finally, I admitted I couldn’t place him. “That’s fair,” he said. “You usually saw me in the rearview mirror.” He’d driven our school bus for six years.',
    [
      ['reunion', 'পুনর্মিলনী', 'Our family reunion is in June.'],
      [
        'couldn’t place him',
        'তাঁকে কোথায় দেখেছি মনে করতে পারিনি',
        'His voice was familiar, but I couldn’t place him.',
      ],
      [
        'rearview mirror',
        'গাড়ির পেছন দেখার আয়না',
        'Check the rearview mirror before slowing down.',
      ],
    ],
  ],
  [
    'An Awkward Pause',
    'I asked a new colleague where she was from. “Portland,” she said. I spent five minutes talking about my favorite places in Oregon. After an awkward pause, she smiled. “I meant Portland, Maine.” The following day she brought a map of her hometown. I brought coffee and a much shorter list of questions.',
    [
      ['colleague', 'সহকর্মী', 'A colleague recommended this book.'],
      [
        'awkward pause',
        'অস্বস্তিকর নীরবতা',
        'An awkward pause followed my joke.',
      ],
      ['hometown', 'নিজের শহর', 'I miss my hometown in the winter.'],
    ],
  ],
  [
    'The Early Bird',
    'Our bakery advertised fresh bread starting at seven. One regular customer always showed up at six thirty. I assumed he was impatient until I arrived early one morning. He was outside reading to his granddaughter over a video call. “She lives overseas,” he explained. “She likes watching the sun come up behind your sign.”',
    [
      ['regular customer', 'নিয়মিত ক্রেতা', 'A regular customer left a note.'],
      [
        'assumed',
        'যাচাই না করে ধরে নিয়েছিলাম',
        'I assumed the store was open.',
      ],
      ['overseas', 'বিদেশে', 'My cousins live overseas.'],
    ],
  ],
  [
    'A Second Opinion',
    'A mechanic quoted me eight hundred dollars to fix a rattle in my car. I decided to get a second opinion. The next mechanic asked me to take everything out of the trunk before we went for a drive. The noise stopped. A loose wrench had been rolling around under the spare tire.',
    [
      ['quoted me', 'আমাকে আনুমানিক দাম জানালেন', 'The painter quoted me $200.'],
      [
        'second opinion',
        'আরেক বিশেষজ্ঞের মতামত',
        'We asked for a second opinion on the estimate.',
      ],
      ['wrench', 'নাট-বল্টু ঘোরানোর হাতিয়ার', 'Hand me that wrench, please.'],
    ],
  ],
  [
    'The Donation Box',
    'We were sorting donations when I found a winter coat with a note sewn into the lining. “If this fits, please keep it.” Underneath was a phone number. I called to make sure the owner hadn’t made a mistake. She laughed. “Check the other pocket.” Inside were matching gloves and a bus pass.',
    [
      ['donations', 'দান করা জিনিসপত্র', 'We collect donations on Fridays.'],
      ['lining', 'পোশাকের ভেতরের আস্তরণ', 'The jacket has a soft lining.'],
      ['bus pass', 'বারবার বাসে চড়ার কার্ড', 'I renewed my bus pass.'],
    ],
  ],
  [
    'The Double Booking',
    'I’d accidentally scheduled two clients for the same hour. I owned up to the mistake and offered to meet one of them later at a discount. They exchanged a glance. “We’re opening a store together,” one said. “We just wanted to compare notes before hiring anyone.” I’d managed to arrange their first joint meeting.',
    [
      ['owned up to', 'নিজের ভুল স্বীকার করলাম', 'He owned up to the delay.'],
      ['at a discount', 'কম দামে', 'I bought the tickets at a discount.'],
      [
        'compare notes',
        'অভিজ্ঞতা বা তথ্য মিলিয়ে দেখা',
        'Let’s compare notes after class.',
      ],
    ],
  ],
  [
    'A Seat at the Table',
    'Our team was deciding where to put the new bike racks. Someone suggested the back entrance, and everyone nodded. A quiet intern raised her hand. “Have any of you tried carrying a bike up those stairs?” We hadn’t. She led us outside and showed us a level spot by the main door. The vote was unanimous.',
    [
      ['bike racks', 'সাইকেল রাখার স্ট্যান্ডগুলো', 'The bike racks are full.'],
      ['intern', 'শিক্ষানবিশ কর্মী', 'Our intern designed the flyer.'],
      ['unanimous', 'সর্বসম্মত', 'The decision was unanimous.'],
    ],
  ],
  [
    'The Neighborhood Watch',
    'A neighbor posted a blurry photo of someone taking boxes off a porch. People immediately jumped to conclusions. Before anyone called the police, the homeowner replied. “That’s my brother. I asked him to pick them up.” The next morning he came back in a bright orange shirt that said, “Yes, I have permission.”',
    [
      ['blurry', 'ঝাপসা', 'The picture looks blurry.'],
      [
        'jumped to conclusions',
        'যাচাই না করেই সিদ্ধান্ত নিয়েছিল',
        'I jumped to conclusions about the missing money.',
      ],
      ['permission', 'অনুমতি', 'Ask for permission before filming.'],
    ],
  ],
  [
    'The Free Trial',
    'I signed up for a free trial of a meal service and set a reminder to cancel it. When the reminder popped up, I was halfway through the best dinner I’d cooked in months. I decided to keep the subscription. Then I checked the recipe card. Every ingredient was already in my kitchen. I canceled and kept the card.',
    [
      [
        'free trial',
        'বিনামূল্যে পরীক্ষামূলক ব্যবহারের সুযোগ',
        'The app offers a free trial.',
      ],
      ['popped up', 'হঠাৎ ভেসে উঠল', 'A message popped up on my screen.'],
      [
        'subscription',
        'নিয়মিত ফি দিয়ে নেওয়া সেবা',
        'My subscription ends in May.',
      ],
    ],
  ],
  [
    'A New Tradition',
    'Our family used to argue over who would host Thanksgiving. This year, Grandma suggested a compromise. Each household would handle one course, and we’d walk from house to house. We loved the idea until dessert. My uncle, who’d promised apple pie, lived three miles away. He met us halfway with a wagon and six forks.',
    [
      [
        'compromise',
        'দুই পক্ষের ছাড়ে সমাধান',
        'We finally reached a compromise.',
      ],
      [
        'household',
        'এক বাড়িতে থাকা পরিবার',
        'Each household gets one parking permit.',
      ],
      ['course', 'বহুপদের খাবারের একটি পর্যায়', 'Soup was the first course.'],
    ],
  ],
  [
    'The Reference',
    'A former employee asked me to be a reference. I remembered how often she’d questioned my instructions and wondered what to say. Then the caller asked, “Can she spot a problem before it gets expensive?” I told him about the time she caught a decimal error in an order for five thousand chairs. We’d needed fifty.',
    [
      ['former', 'সাবেক', 'I met my former boss.'],
      [
        'reference',
        'চাকরিপ্রার্থীর যোগ্যতা সম্পর্কে বলতে পারেন যিনি',
        'May I list you as a reference?',
      ],
      ['spot a problem', 'সমস্যা শনাক্ত করা', 'Call me if you spot a problem.'],
    ],
  ],
  [
    'The Flat-Pack Desk',
    'The instructions said assembly would take twenty minutes. An hour later, I had two extra screws and a drawer that opened toward the wall. My daughter suggested starting over. I insisted we were almost there. She turned the diagram upside down and held it next to the desk. For the first time all afternoon, everything lined up.',
    [
      ['assembly', 'যন্ত্রাংশ জোড়া লাগানো', 'The price includes assembly.'],
      ['drawer', 'টানা যায় এমন খোপ', 'My passport is in the top drawer.'],
      [
        'lined up',
        'একটির সঙ্গে আরেকটি মিলে গেল',
        'The holes lined up perfectly.',
      ],
    ],
  ],
  [
    'The Overnight Guest',
    'A storm left my friend stranded at the airport, so I offered her our guest room. “I don’t want to put you out,” she said. I insisted. Around midnight we lost power. She pulled a flashlight, snacks and a portable charger from her carry-on. By morning I was wondering which one of us had rescued the other.',
    [
      ['stranded', 'যেতে না পেরে আটকে পড়া', 'Snow left us stranded downtown.'],
      ['put you out', 'তোমাকে অসুবিধায় ফেলা', 'I hope this won’t put you out.'],
      [
        'carry-on',
        'বিমানে সঙ্গে নেওয়া ছোট ব্যাগ',
        'My laptop is in my carry-on.',
      ],
    ],
  ],
  [
    'The Counteroffer',
    'A small bookstore offered me a job I loved at a salary I couldn’t quite live on. I asked whether there was any wiggle room. The owner was upfront about her budget. I made a counteroffer. Could I work four longer days and keep my Friday tutoring clients? She agreed. Fridays had always been her favorite day behind the register.',
    [
      [
        'wiggle room',
        'দরকষাকষির কিছুটা সুযোগ',
        'Is there any wiggle room on the price?',
      ],
      ['upfront', 'খোলাখুলি', 'Be upfront about the cost.'],
      ['counteroffer', 'পাল্টা প্রস্তাব', 'We sent a counteroffer this morning.'],
    ],
  ],
  [
    'The Public Hearing',
    'At a public hearing, I spoke in favor of turning a vacant lot into a park. A shop owner worried about losing parking spaces. I was tempted to dismiss his concern until he explained how his customers picked up heavy orders. We drew a loading zone onto the plan together. He stayed late to help me collect signatures.',
    [
      ['vacant lot', 'খালি জমি', 'Kids played in the vacant lot.'],
      [
        'dismiss',
        'গুরুত্ব না দিয়ে উড়িয়ে দেওয়া',
        'Don’t dismiss her suggestion too quickly.',
      ],
      [
        'loading zone',
        'মাল ওঠানো-নামানোর নির্দিষ্ট জায়গা',
        'The truck stopped in the loading zone.',
      ],
    ],
  ],
  [
    'The Apology',
    'I’d interrupted Ana twice during a meeting. Later, I stopped by her desk to apologize. “I was just trying to clarify,” I began. She waited. I realized I was about to spend another minute talking over her. “I’m sorry,” I said. “What were you going to suggest?” Her idea saved us a week of work.',
    [
      ['clarify', 'স্পষ্ট করা', 'Could you clarify the last point?'],
      [
        'talking over',
        'অন্যের কথা শেষ না হতেই নিজে বলা',
        'They kept talking over each other.',
      ],
      ['suggest', 'প্রস্তাব দেওয়া', 'What do you suggest we try first?'],
    ],
  ],
  [
    'The Budget Cut',
    'When our school cut the art budget, we considered dropping the annual exhibition. Instead, the students proposed a pop-up gallery in empty storefronts. Getting permission took longer than making the art. On opening night, three shop owners asked whether the paintings were for sale. The students had already printed price tags on the backs of their invitations.',
    [
      ['annual', 'বার্ষিক', 'Our annual picnic is in July.'],
      ['pop-up', 'অল্প সময়ের জন্য আয়োজিত', 'A pop-up market opened downtown.'],
      [
        'storefronts',
        'দোকানের সামনের প্রদর্শনী অংশগুলো',
        'Holiday lights decorated the storefronts.',
      ],
    ],
  ],
  [
    'The Last-Minute Guest',
    'Our podcast guest backed out an hour before recording. The producer suggested interviewing the person who repaired our microphones. “What would we ask him?” I said. She shrugged. “Start with the strangest thing he’s ever heard.” Forty minutes into his story about a radio station in a lighthouse, I realized we’d need a second episode.',
    [
      [
        'backed out',
        'শেষ মুহূর্তে সরে দাঁড়ালেন',
        'Two volunteers backed out yesterday.',
      ],
      ['shrugged', 'কাঁধ ঝাঁকালেন', 'He shrugged when I asked why.'],
      ['lighthouse', 'বাতিঘর', 'We climbed the old lighthouse.'],
    ],
  ],
  [
    'The Pilot Program',
    'Our manager ran a pilot program letting employees choose their hours. A month later, attendance was up, but customers complained that nobody answered the phone after four. Rather than scrap the idea, we introduced a rotating late shift. The first volunteer was a new dad who’d been hoping to spend his mornings at home.',
    [
      [
        'pilot program',
        'পরীক্ষামূলক প্রকল্প',
        'The pilot program runs for six weeks.',
      ],
      ['scrap', 'বাতিল করে দেওয়া', 'We may scrap the original plan.'],
      [
        'rotating',
        'পালাক্রমে বদলায় এমন',
        'The team follows a rotating schedule.',
      ],
    ],
  ],
  [
    'The Wedding Speech',
    'I’d rehearsed my wedding speech until I could deliver it without looking at my notes. Then my sister walked into the room wearing our mother’s earrings. I lost my train of thought. After a long silence, I told everyone how we used to borrow those earrings and blame each other. It was the only part of the speech my sister wanted a copy of.',
    [
      ['rehearsed', 'মহড়া দিয়েছিলাম', 'We rehearsed the scene twice.'],
      [
        'lost my train of thought',
        'কী বলছিলাম ভুলে গেলাম',
        'The phone rang and I lost my train of thought.',
      ],
      ['blame', 'দোষ দেওয়া', 'Please don’t blame yourself.'],
    ],
  ],
  [
    'The Waiting List',
    'The community garden had a two-year waiting list. I asked if anyone needed help in the meantime. A retired teacher offered to share her plot on one condition. I had to take home every zucchini I grew. By August, I’d learned three new recipes and understood why she’d been so generous with the space.',
    [
      [
        'waiting list',
        'অপেক্ষমাণদের তালিকা',
        'Please add me to the waiting list.',
      ],
      [
        'in the meantime',
        'এর মধ্যবর্তী সময়ে',
        'Lunch will be ready soon. In the meantime, wash up.',
      ],
      ['plot', 'চাষের ছোট জমি', 'We planted beans in our plot.'],
    ],
  ],
  [
    'An Unexpected Endorsement',
    'My cousin asked me to review her new cleaning service online. I told her I couldn’t vouch for a business I hadn’t used. She offered to clean my apartment at her regular rate. When she finished, I wrote an honest review. The strongest endorsement came from my landlord, who asked if I’d replaced the kitchen floor.',
    [
      [
        'vouch for',
        'নিজের অভিজ্ঞতা থেকে নিশ্চয়তা দেওয়া',
        'I can vouch for his work.',
      ],
      [
        'regular rate',
        'সাধারণত নেওয়া মূল্য',
        'What’s your regular rate per hour?',
      ],
      [
        'endorsement',
        'প্রকাশ্য সমর্থন বা সুপারিশ',
        'The team welcomed her endorsement.',
      ],
    ],
  ],
  [
    'The Interview Question',
    '“Tell me about a time you changed your mind,” the interviewer said. I described a project I’d pushed for despite my team’s objections. Halfway through my answer, I realized the story ended with everyone else changing their minds. “Can I start over?” I asked. She smiled. “That’s a promising start.”',
    [
      ['pushed for', 'জোর দিয়ে চেয়েছিলাম', 'We pushed for a safer crossing.'],
      ['objections', 'আপত্তিগুলো', 'Does anyone have any objections?'],
      ['promising', 'আশাব্যঞ্জক', 'The early results look promising.'],
    ],
  ],
  [
    'The Ground Rules',
    'My brother and I inherited a tiny cabin. We agreed to set some ground rules before inviting guests. I wanted a strict limit of four people. He wanted room for his entire family. We went back and forth until our aunt reminded us that the cabin had one bathroom and a water heater that lasted exactly seven minutes. Four suddenly sounded generous.',
    [
      ['inherited', 'উত্তরাধিকার সূত্রে পেলাম', 'She inherited a farm.'],
      [
        'ground rules',
        'শুরুর মৌলিক নিয়ম',
        'Let’s set some ground rules for the debate.',
      ],
      [
        'back and forth',
        'পাল্টাপাল্টি আলোচনা',
        'We went back and forth about the date.',
      ],
    ],
  ],
  [
    'The Fine Print',
    'A rental company advertised a car for nineteen dollars a day. At the counter, the total came to nearly twice that. I asked the agent to walk me through the charges. Most were optional extras I’d selected without reading the fine print. I kept the extra driver, skipped the GPS and handed my brother a paper map as a joke.',
    [
      [
        'walk me through',
        'ধাপে ধাপে বুঝিয়ে দিন',
        'Could you walk me through the process?',
      ],
      ['optional', 'ইচ্ছাধীন', 'The evening session is optional.'],
      [
        'fine print',
        'ছোট অক্ষরে লেখা বিস্তারিত শর্ত',
        'Read the fine print before signing.',
      ],
    ],
  ],
  [
    'The Wrong Metric',
    'Our support team got a bonus for keeping calls short. Within weeks, average call time dropped sharply. So did customer satisfaction. One caller had spoken to five agents about the same problem. At our next meeting, we agreed to track how often a single call actually resolved an issue. The calls got longer. The line of people waiting got shorter.',
    [
      ['bonus', 'অতিরিক্ত পারিশ্রমিক', 'She earned a holiday bonus.'],
      ['track', 'নিয়মিত হিসাব রাখা', 'We track our monthly expenses.'],
      ['resolved', 'সমাধান করেছে', 'The technician resolved the issue.'],
    ],
  ],
  [
    'The Family Recipe',
    'My grandmother’s handwritten recipe called for “enough flour.” I asked her to be more specific. She poured flour into a bowl while I weighed every handful. The next weekend, my dough came out stiff. “Was it raining?” she asked. It was. She showed me how the dough should feel, and I added one more instruction to the recipe. “Call Grandma.”',
    [
      ['specific', 'সুনির্দিষ্ট', 'Can you give a specific example?'],
      ['handful', 'এক মুঠো', 'Add a handful of nuts.'],
      ['stiff', 'শক্ত বা অনমনীয়', 'The brush felt stiff.'],
    ],
  ],
  [
    'The Block Party',
    'Our block party committee spent three meetings debating the music. Someone finally suggested asking the neighbors who’d complained last year. They didn’t mind the volume. They just wanted to know when it would end so they could plan around it. We printed a schedule, stuck to it and received our first thank-you note from the couple across the street.',
    [
      ['committee', 'আয়োজক দল বা কমিটি', 'The committee meets on Monday.'],
      [
        'plan around it',
        'সেটি মাথায় রেখে অন্য কাজ সাজানো',
        'Give me the date so I can plan around it.',
      ],
      ['stuck to it', 'সিদ্ধান্ত মেনে চললাম', 'We set a budget and stuck to it.'],
    ],
  ],
  [
    'The Quiet Candidate',
    'We nearly passed over a candidate because she barely spoke during the group interview. Then we read the notes she’d submitted afterward. She’d identified two conflicting assumptions in our proposal and suggested a way to test each one. We invited her back for a one-on-one conversation. This time we sent the questions in advance, a practice we now use with everyone.',
    [
      [
        'passed over',
        'বিবেচনা থেকে বাদ দিয়েছিলাম',
        'They passed over my application.',
      ],
      ['conflicting', 'পরস্পরবিরোধী', 'I received conflicting instructions.'],
      ['in advance', 'আগেভাগে', 'Please book your seat in advance.'],
    ],
  ],
  [
    'The Rainy Forecast',
    'A forecast of heavy rain put our outdoor fundraiser in jeopardy. Moving indoors meant giving up half the seats. Canceling meant losing our deposit. While we weighed the options, a student suggested holding two shorter shows. We sold out both. The rain never came, but the musicians asked us to keep the smaller format next year.',
    [
      [
        'fundraiser',
        'তহবিল সংগ্রহের অনুষ্ঠান',
        'We held a fundraiser for the library.',
      ],
      ['in jeopardy', 'ঝুঁকির মুখে', 'The storm put our plans in jeopardy.'],
      ['deposit', 'অগ্রিম জমা টাকা', 'We paid a deposit for the room.'],
    ],
  ],
  [
    'The Correction',
    'After my article appeared in the local paper, a reader pointed out that I’d credited the wrong person with starting the neighborhood pantry. I checked my notes and published a correction. The woman I’d left out called the next day. “While you’re at it,” she said, “there are twelve more people you should mention.” We gave them the entire back page.',
    [
      ['credited', 'কৃতিত্ব দিয়েছিলাম', 'She credited the team for the win.'],
      ['correction', 'ভুল সংশোধনের বিজ্ঞপ্তি', 'The editor issued a correction.'],
      [
        'while you’re at it',
        'যখন কাজটি করছ তখন সঙ্গে সঙ্গে',
        'Clean the desk and, while you’re at it, empty the bin.',
      ],
    ],
  ],
  [
    'The Long Way Home',
    'The city proposed cutting a bus route with low ridership. At the hearing, a nurse explained that the last bus carried only six passengers because their shift ended after midnight. Without it, each would spend nearly an hour’s pay on a ride home. The city postponed the vote and asked the hospital to help fund the route. Six passengers had finally been heard.',
    [
      [
        'ridership',
        'গণপরিবহন ব্যবহারকারী যাত্রীর সংখ্যা',
        'Weekend ridership has increased.',
      ],
      ['postponed', 'পিছিয়ে দিয়েছে', 'They postponed the match until Sunday.'],
      ['fund', 'অর্থ জোগানো', 'Local businesses fund the program.'],
    ],
  ],
  [
    'Coffee for Someone Else',
    'A year after I moved to Chicago, I stopped by the coffee shop where a stranger had paid for my first cup. A young man at the counter was searching his pockets. I recognized the look on his face. “I’ve got this one,” I said. He asked how he could pay me back. “Just pass it on.” As I turned to leave, the cashier pointed to a woman in line. “Looks like somebody already did.” She raised her cup. It was the woman from my first morning.',
    [
      [
        'stopped by',
        'অল্প সময়ের জন্য গিয়েছিলাম',
        'I stopped by the office after lunch.',
      ],
      ['pay me back', 'আমার টাকা ফেরত দেওয়া', 'You can pay me back next week.'],
      [
        'pass it on',
        'অন্য কাউকে একইভাবে সাহায্য করা',
        'Someone helped me once, so I try to pass it on.',
      ],
    ],
  ],
]
