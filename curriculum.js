// Original practice material; extend by stable IDs so saved progress survives updates.
const EXTRA_MODULES=[
  {
    "id": "questions",
    "title": "Questions & negatives",
    "priority": "Stage 3 · flexible conversation",
    "rule": "Use question words kithe (where), kadon (when), kihde naal (with whom), kinne (how many), kyun (why), ki (what), and kiddan (how). Nahi normally comes before the main verb or auxiliary. Say each question aloud, then answer it with your own details."
  },
  {
    "id": "ability",
    "title": "Ability, requests & obligation",
    "priority": "Stage 3 · flexible conversation",
    "rule": "Use sakda/sakdi for ability, chahida for advice or need, and paina for obligation. Polite requests often use tusi and imperative forms such as dasso, karo or aao. Learn the pattern in context, not as isolated endings."
  },
  {
    "id": "time",
    "title": "Time, frequency & sequencing",
    "priority": "Stage 4 · connected speech",
    "rule": "Use pehlan/fer for sequence, ton/ tak for from/until, hun/aje for now/yet, and phrases like agle hafte. Tell stories with time markers and completed actions rather than translating isolated words."
  },
  {
    "id": "description",
    "title": "Descriptions & comparisons",
    "priority": "Stage 4 · connected speech",
    "rule": "Adjectives ending in -a often change to -i/-e/-ian according to the noun; others, such as khush or udaas, remain unchanged. Use ton for comparisons, and bahut/thoda for degree."
  },
  {
    "id": "conditions",
    "title": "Reasons, conditions & uncertainty",
    "priority": "Stage 5 · richer conversation",
    "rule": "Combine complete thoughts using je (if), jadon (when), kyunki (because), par (but), taan (then), shayad (maybe) and mainu lagda aa (I think). Practise real decisions, not only translations."
  },
  {
    "id": "social",
    "title": "Everyday social language",
    "priority": "Stage 5 · richer conversation",
    "rule": "Use these patterns to keep a conversation going: ask for clarification, invite a response, show interest, and repair misunderstandings. Use ji and tusi where respect is appropriate."
  }
];
const EXTRA_CARDS=[
  {
    "id": "questions-0",
    "module": "questions",
    "en": "Where do you live? (informal)",
    "rom": "Tu kithe rehnda aa?",
    "gur": "ਤੂੰ ਕਿੱਥੇ ਰਹਿੰਦਾ ਆਂ?",
    "note": "Kithe = where. Masculine addressee."
  },
  {
    "id": "questions-1",
    "module": "questions",
    "en": "Why are you laughing? (to a woman)",
    "rom": "Tu kyun hass rehi aa?",
    "gur": "ਤੂੰ ਕਿਉਂ ਹੱਸ ਰਹੀ ਆਂ?",
    "note": "Continuous agrees with the subject."
  },
  {
    "id": "questions-2",
    "module": "questions",
    "en": "Who are you going with? (to a man)",
    "rom": "Tu kihde naal ja reha aa?",
    "gur": "ਤੂੰ ਕਿਹਦੇ ਨਾਲ ਜਾ ਰਿਹਾ ਆਂ?",
    "note": "Kihde naal = with whom."
  },
  {
    "id": "questions-3",
    "module": "questions",
    "en": "How much time do you have? (informal)",
    "rom": "Tere kol kinna samaa aa?",
    "gur": "ਤੇਰੇ ਕੋਲ ਕਿੰਨਾ ਸਮਾਂ ਆ?",
    "note": "Kol expresses having something."
  },
  {
    "id": "questions-4",
    "module": "questions",
    "en": "When did you come home? (to a woman)",
    "rom": "Tu ghar kadon aayi si?",
    "gur": "ਤੂੰ ਘਰ ਕਦੋਂ ਆਈ ਸੀ?",
    "note": "Aayi agrees with the person who came."
  },
  {
    "id": "questions-5",
    "module": "questions",
    "en": "I do not drink coffee.",
    "rom": "Main coffee nahi peenda.",
    "gur": "ਮੈਂ ਕੌਫੀ ਨਹੀਂ ਪੀਂਦਾ।",
    "note": "Habitual negative; final aa may be omitted."
  },
  {
    "id": "questions-6",
    "module": "questions",
    "en": "She does not know.",
    "rom": "Ohnu nahi pata.",
    "gur": "ਉਹਨੂੰ ਨਹੀਂ ਪਤਾ।",
    "note": "Pata hona uses the experiencer with nu."
  },
  {
    "id": "questions-7",
    "module": "questions",
    "en": "I did not go to work yesterday.",
    "rom": "Main kal kamm te nahi gaya si.",
    "gur": "ਮੈਂ ਕੱਲ੍ਹ ਕੰਮ ਤੇ ਨਹੀਂ ਗਿਆ ਸੀ।",
    "note": "Gaya agrees with the male subject."
  },
  {
    "id": "questions-8",
    "module": "questions",
    "en": "Did you eat anything? (informal)",
    "rom": "Tu kujh khaadha?",
    "gur": "ਤੂੰ ਕੁਝ ਖਾਧਾ?",
    "note": "A question can be formed by intonation."
  },
  {
    "id": "questions-9",
    "module": "questions",
    "en": "How was your day? (informal)",
    "rom": "Tera din kiddan langheya?",
    "gur": "ਤੇਰਾ ਦਿਨ ਕਿੱਦਾਂ ਲੰਘਿਆ?",
    "note": "Kiddan = how; din masculine."
  },
  {
    "id": "ability-0",
    "module": "ability",
    "en": "I can speak a little Punjabi.",
    "rom": "Main thodi Punjabi bol sakda aa.",
    "gur": "ਮੈਂ ਥੋੜ੍ਹੀ ਪੰਜਾਬੀ ਬੋਲ ਸਕਦਾ ਆਂ।",
    "note": "Sakda agrees with the male speaker."
  },
  {
    "id": "ability-1",
    "module": "ability",
    "en": "She can read Punjabi.",
    "rom": "Oh Punjabi parh sakdi aa.",
    "gur": "ਉਹ ਪੰਜਾਬੀ ਪੜ੍ਹ ਸਕਦੀ ਆ।",
    "note": "Sakdi agrees with her."
  },
  {
    "id": "ability-2",
    "module": "ability",
    "en": "I cannot come today.",
    "rom": "Main ajj nahi aa sakda.",
    "gur": "ਮੈਂ ਅੱਜ ਨਹੀਂ ਆ ਸਕਦਾ।",
    "note": "Aa here is the root of auna (come)."
  },
  {
    "id": "ability-3",
    "module": "ability",
    "en": "Can you help me? (respectful)",
    "rom": "Tusi meri madad kar sakde o?",
    "gur": "ਤੁਸੀਂ ਮੇਰੀ ਮਦਦ ਕਰ ਸਕਦੇ ਓ?",
    "note": "Madad feminine; respectful sakde o."
  },
  {
    "id": "ability-4",
    "module": "ability",
    "en": "Please tell me again. (respectful)",
    "rom": "Mainu fer dasso ji.",
    "gur": "ਮੈਨੂੰ ਫੇਰ ਦੱਸੋ ਜੀ।",
    "note": "Dasso is a polite command."
  },
  {
    "id": "ability-5",
    "module": "ability",
    "en": "I need to go home.",
    "rom": "Mainu ghar jaana paina aa.",
    "gur": "ਮੈਨੂੰ ਘਰ ਜਾਣਾ ਪੈਣਾ ਆ।",
    "note": "Paina = have to."
  },
  {
    "id": "ability-6",
    "module": "ability",
    "en": "I should practise every day.",
    "rom": "Mainu har roz practice karni chahidi aa.",
    "gur": "ਮੈਨੂੰ ਹਰ ਰੋਜ਼ ਪ੍ਰੈਕਟਿਸ ਕਰਨੀ ਚਾਹੀਦੀ ਆ।",
    "note": "Chahidi agrees with feminine practice in this example."
  },
  {
    "id": "ability-7",
    "module": "ability",
    "en": "Don't worry. (informal)",
    "rom": "Fikar na kar.",
    "gur": "ਫ਼ਿਕਰ ਨਾ ਕਰ।",
    "note": "Na before an imperative makes a negative request."
  },
  {
    "id": "ability-8",
    "module": "ability",
    "en": "Wait a little. (respectful)",
    "rom": "Thoda ruk jao.",
    "gur": "ਥੋੜ੍ਹਾ ਰੁਕ ਜਾਓ।",
    "note": "Ruk jao is a polite request."
  },
  {
    "id": "ability-9",
    "module": "ability",
    "en": "I want to meet you. (informal)",
    "rom": "Main tenu milna chaunda aa.",
    "gur": "ਮੈਂ ਤੈਨੂੰ ਮਿਲਣਾ ਚਾਹੁੰਦਾ ਆਂ।",
    "note": "Chaunda agrees with the speaker."
  },
  {
    "id": "time-0",
    "module": "time",
    "en": "I woke up at seven this morning.",
    "rom": "Main ajj savere satt vaje uthya si.",
    "gur": "ਮੈਂ ਅੱਜ ਸਵੇਰੇ ਸੱਤ ਵਜੇ ਉੱਠਿਆ ਸੀ।",
    "note": "Uthya agrees with male speaker."
  },
  {
    "id": "time-1",
    "module": "time",
    "en": "I will be free after five.",
    "rom": "Main panj vaje ton baad vehla hovanga.",
    "gur": "ਮੈਂ ਪੰਜ ਵਜੇ ਤੋਂ ਬਾਅਦ ਵਿਹਲਾ ਹੋਵਾਂਗਾ।",
    "note": "Ton baad = after."
  },
  {
    "id": "time-2",
    "module": "time",
    "en": "I have been here since morning.",
    "rom": "Main savere ton ethe aa.",
    "gur": "ਮੈਂ ਸਵੇਰੇ ਤੋਂ ਇੱਥੇ ਆਂ।",
    "note": "Ton marks the starting point."
  },
  {
    "id": "time-3",
    "module": "time",
    "en": "She has not arrived yet.",
    "rom": "Oh aje nahi pahunchi.",
    "gur": "ਉਹ ਅਜੇ ਨਹੀਂ ਪਹੁੰਚੀ।",
    "note": "Aje = yet; pahunchi feminine."
  },
  {
    "id": "time-4",
    "module": "time",
    "en": "We will meet next week.",
    "rom": "Asi agle hafte milange.",
    "gur": "ਅਸੀਂ ਅਗਲੇ ਹਫ਼ਤੇ ਮਿਲਾਂਗੇ।",
    "note": "Agle hafte = next week."
  },
  {
    "id": "time-5",
    "module": "time",
    "en": "I will call in ten minutes.",
    "rom": "Main das mintan ch phone karanga.",
    "gur": "ਮੈਂ ਦਸ ਮਿੰਟਾਂ ਚ ਫ਼ੋਨ ਕਰਾਂਗਾ।",
    "note": "Mintan is oblique plural."
  },
  {
    "id": "time-6",
    "module": "time",
    "en": "I went there last year.",
    "rom": "Main pichhle saal othe gaya si.",
    "gur": "ਮੈਂ ਪਿਛਲੇ ਸਾਲ ਉੱਥੇ ਗਿਆ ਸੀ।",
    "note": "Pichhle saal = last year."
  },
  {
    "id": "time-7",
    "module": "time",
    "en": "Sometimes I walk to work.",
    "rom": "Main kade kade kamm te tur ke jaanda aa.",
    "gur": "ਮੈਂ ਕਦੇ ਕਦੇ ਕੰਮ ਤੇ ਤੁਰ ਕੇ ਜਾਂਦਾ ਆਂ।",
    "note": "Tur ke = by walking."
  },
  {
    "id": "time-8",
    "module": "time",
    "en": "First I will eat, then I will leave.",
    "rom": "Main pehlan khaavanga, fer javanga.",
    "gur": "ਮੈਂ ਪਹਿਲਾਂ ਖਾਵਾਂਗਾ, ਫੇਰ ਜਾਵਾਂਗਾ।",
    "note": "Two future actions in sequence."
  },
  {
    "id": "time-9",
    "module": "time",
    "en": "How long will it take?",
    "rom": "Kinna samaa laggega?",
    "gur": "ਕਿੰਨਾ ਸਮਾਂ ਲੱਗੇਗਾ?",
    "note": "Laggega = will take."
  },
  {
    "id": "description-0",
    "module": "description",
    "en": "This book is good.",
    "rom": "Eh kitaab changi aa.",
    "gur": "ਇਹ ਕਿਤਾਬ ਚੰਗੀ ਆ।",
    "note": "Kitaab is feminine."
  },
  {
    "id": "description-1",
    "module": "description",
    "en": "These shoes are expensive.",
    "rom": "Eh boot mehnge ne.",
    "gur": "ਇਹ ਬੂਟ ਮਹਿੰਗੇ ਨੇ।",
    "note": "Plural mehnge."
  },
  {
    "id": "description-2",
    "module": "description",
    "en": "That house is very big.",
    "rom": "Oh ghar bahut vadda aa.",
    "gur": "ਉਹ ਘਰ ਬਹੁਤ ਵੱਡਾ ਆ।",
    "note": "Ghar masculine."
  },
  {
    "id": "description-3",
    "module": "description",
    "en": "My sister is a little tired.",
    "rom": "Meri bhain thodi thakki hoi aa.",
    "gur": "ਮੇਰੀ ਭੈਣ ਥੋੜ੍ਹੀ ਥੱਕੀ ਹੋਈ ਆ।",
    "note": "Feminine agreement."
  },
  {
    "id": "description-4",
    "module": "description",
    "en": "This is better than that.",
    "rom": "Eh ohde ton changa aa.",
    "gur": "ਇਹ ਉਹਦੇ ਤੋਂ ਚੰਗਾ ਆ।",
    "note": "Ton marks the comparison."
  },
  {
    "id": "description-5",
    "module": "description",
    "en": "I like this one more.",
    "rom": "Mainu eh zyada pasand aa.",
    "gur": "ਮੈਨੂੰ ਇਹ ਜ਼ਿਆਦਾ ਪਸੰਦ ਆ।",
    "note": "Zyada = more."
  },
  {
    "id": "description-6",
    "module": "description",
    "en": "The food was very tasty.",
    "rom": "Khaana bahut swaad si.",
    "gur": "ਖਾਣਾ ਬਹੁਤ ਸਵਾਦ ਸੀ।",
    "note": "Si puts the description in the past."
  },
  {
    "id": "description-7",
    "module": "description",
    "en": "It is colder today than yesterday.",
    "rom": "Ajj kal nalon zyada thand aa.",
    "gur": "ਅੱਜ ਕੱਲ੍ਹ ਨਾਲੋਂ ਜ਼ਿਆਦਾ ਠੰਢ ਆ।",
    "note": "Nalon = compared with."
  },
  {
    "id": "description-8",
    "module": "description",
    "en": "She is very happy today.",
    "rom": "Oh ajj bahut khush aa.",
    "gur": "ਉਹ ਅੱਜ ਬਹੁਤ ਖੁਸ਼ ਆ।",
    "note": "Khush does not change for gender."
  },
  {
    "id": "description-9",
    "module": "description",
    "en": "I have two old books.",
    "rom": "Mere kol do puranian kitaaban ne.",
    "gur": "ਮੇਰੇ ਕੋਲ ਦੋ ਪੁਰਾਣੀਆਂ ਕਿਤਾਬਾਂ ਨੇ।",
    "note": "Puraniyan: feminine plural."
  },
  {
    "id": "conditions-0",
    "module": "conditions",
    "en": "If you are free, call me. (informal, to a woman)",
    "rom": "Je tu vehli aa, mainu phone kari.",
    "gur": "ਜੇ ਤੂੰ ਵਿਹਲੀ ਆਂ, ਮੈਨੂੰ ਫ਼ੋਨ ਕਰੀਂ।",
    "note": "Je introduces the condition."
  },
  {
    "id": "conditions-1",
    "module": "conditions",
    "en": "If it rains, we will stay home.",
    "rom": "Je meenh piya, asi ghar rahange.",
    "gur": "ਜੇ ਮੀਂਹ ਪਿਆ, ਅਸੀਂ ਘਰ ਰਹਾਂਗੇ।",
    "note": "The second clause is a future consequence."
  },
  {
    "id": "conditions-2",
    "module": "conditions",
    "en": "When I get home, I will message you.",
    "rom": "Jadon main ghar pahunchanga, tenu message karanga.",
    "gur": "ਜਦੋਂ ਮੈਂ ਘਰ ਪਹੁੰਚਾਂਗਾ, ਤੈਨੂੰ ਮੈਸੇਜ ਕਰਾਂਗਾ।",
    "note": "Jadon = when."
  },
  {
    "id": "conditions-3",
    "module": "conditions",
    "en": "Maybe she will come tomorrow.",
    "rom": "Shayad oh kal aavegi.",
    "gur": "ਸ਼ਾਇਦ ਉਹ ਕੱਲ੍ਹ ਆਵੇਗੀ।",
    "note": "Shayad expresses uncertainty."
  },
  {
    "id": "conditions-4",
    "module": "conditions",
    "en": "I think he is at home.",
    "rom": "Mainu lagda aa oh ghar aa.",
    "gur": "ਮੈਨੂੰ ਲੱਗਦਾ ਆ ਉਹ ਘਰ ਆ।",
    "note": "Lagda is a common opinion pattern."
  },
  {
    "id": "conditions-5",
    "module": "conditions",
    "en": "I don't know whether he will come.",
    "rom": "Mainu nahi pata oh aavega jaan nahi.",
    "gur": "ਮੈਨੂੰ ਨਹੀਂ ਪਤਾ ਉਹ ਆਵੇਗਾ ਜਾਂ ਨਹੀਂ।",
    "note": "Jaan nahi = or not."
  },
  {
    "id": "conditions-6",
    "module": "conditions",
    "en": "I was late because the train was late.",
    "rom": "Main late ho gaya si kyunki train late si.",
    "gur": "ਮੈਂ ਲੇਟ ਹੋ ਗਿਆ ਸੀ ਕਿਉਂਕਿ ਟ੍ਰੇਨ ਲੇਟ ਸੀ।",
    "note": "Kyunki connects reason."
  },
  {
    "id": "conditions-7",
    "module": "conditions",
    "en": "I wanted to go, but I had no time.",
    "rom": "Main jaana chaunda si, par mere kol samaa nahi si.",
    "gur": "ਮੈਂ ਜਾਣਾ ਚਾਹੁੰਦਾ ਸੀ, ਪਰ ਮੇਰੇ ਕੋਲ ਸਮਾਂ ਨਹੀਂ ਸੀ।",
    "note": "Past habitual desire and past possession."
  },
  {
    "id": "conditions-8",
    "module": "conditions",
    "en": "I will try even if it is difficult.",
    "rom": "Je aukha vi hoya, main koshish karanga.",
    "gur": "ਜੇ ਔਖਾ ਵੀ ਹੋਇਆ, ਮੈਂ ਕੋਸ਼ਿਸ਼ ਕਰਾਂਗਾ।",
    "note": "Vi adds even/also."
  },
  {
    "id": "conditions-9",
    "module": "conditions",
    "en": "Tell me what happened. (informal)",
    "rom": "Mainu dass ki hoya.",
    "gur": "ਮੈਨੂੰ ਦੱਸ ਕੀ ਹੋਇਆ।",
    "note": "Hoya = happened."
  },
  {
    "id": "social-0",
    "module": "social",
    "en": "What do you mean? (informal)",
    "rom": "Tera ki matlab aa?",
    "gur": "ਤੇਰਾ ਕੀ ਮਤਲਬ ਆ?",
    "note": "Matlab = meaning."
  },
  {
    "id": "social-1",
    "module": "social",
    "en": "I didn't hear you.",
    "rom": "Mainu suneya nahi.",
    "gur": "ਮੈਨੂੰ ਸੁਣਿਆ ਨਹੀਂ।",
    "note": "A common repair phrase."
  },
  {
    "id": "social-2",
    "module": "social",
    "en": "How do you say this in Punjabi?",
    "rom": "Ehnu Punjabi ch ki kehnde aa?",
    "gur": "ਇਹਨੂੰ ਪੰਜਾਬੀ ਚ ਕੀ ਕਹਿੰਦੇ ਆ?",
    "note": "Kehnde = say/call."
  },
  {
    "id": "social-3",
    "module": "social",
    "en": "Could you repeat that? (respectful)",
    "rom": "Tusi fer dass sakde o?",
    "gur": "ਤੁਸੀਂ ਫੇਰ ਦੱਸ ਸਕਦੇ ਓ?",
    "note": "Use a polite ability question."
  },
  {
    "id": "social-4",
    "module": "social",
    "en": "I agree with you. (informal)",
    "rom": "Main tere naal sehmat aa.",
    "gur": "ਮੈਂ ਤੇਰੇ ਨਾਲ ਸਹਿਮਤ ਆਂ।",
    "note": "Sehmat = in agreement."
  },
  {
    "id": "social-5",
    "module": "social",
    "en": "Really? What happened next?",
    "rom": "Sach? Fer ki hoya?",
    "gur": "ਸੱਚ? ਫੇਰ ਕੀ ਹੋਇਆ?",
    "note": "Useful follow-up in stories."
  },
  {
    "id": "social-6",
    "module": "social",
    "en": "What do you think? (respectful)",
    "rom": "Tuhanu ki lagda aa?",
    "gur": "ਤੁਹਾਨੂੰ ਕੀ ਲੱਗਦਾ ਆ?",
    "note": "Invites an opinion."
  },
  {
    "id": "social-7",
    "module": "social",
    "en": "Have you eaten? (respectful)",
    "rom": "Tusi khaana khaadha?",
    "gur": "ਤੁਸੀਂ ਖਾਣਾ ਖਾਧਾ?",
    "note": "Completed form agrees with khaana."
  },
  {
    "id": "social-8",
    "module": "social",
    "en": "Come and sit with us. (respectful)",
    "rom": "Aao, saade naal baitho.",
    "gur": "ਆਓ, ਸਾਡੇ ਨਾਲ ਬੈਠੋ।",
    "note": "Polite invitation."
  },
  {
    "id": "social-9",
    "module": "social",
    "en": "It was nice talking to you. (respectful)",
    "rom": "Tuhade naal gall karke changa laggeya.",
    "gur": "ਤੁਹਾਡੇ ਨਾਲ ਗੱਲ ਕਰਕੇ ਚੰਗਾ ਲੱਗਿਆ।",
    "note": "Karke connects the action to the feeling."
  },
  {
    "id": "mix-0",
    "module": "past",
    "en": "She drank tea every morning when she lived here.",
    "rom": "Oh jadon ethe rehndi si, har savere chaah peendi si.",
    "gur": "ਉਹ ਜਦੋਂ ਇੱਥੇ ਰਹਿੰਦੀ ਸੀ, ਹਰ ਸਵੇਰੇ ਚਾਹ ਪੀਂਦੀ ਸੀ।",
    "note": "Past habitual, not completed."
  },
  {
    "id": "mix-1",
    "module": "past",
    "en": "He read two books yesterday.",
    "rom": "Ohne kal do kitaaban parhian si.",
    "gur": "ਉਹਨੇ ਕੱਲ੍ਹ ਦੋ ਕਿਤਾਬਾਂ ਪੜ੍ਹੀਆਂ ਸੀ।",
    "note": "Object feminine plural."
  },
  {
    "id": "mix-2",
    "module": "past",
    "en": "I drank water yesterday.",
    "rom": "Main kal paani peeta si.",
    "gur": "ਮੈਂ ਕੱਲ੍ਹ ਪਾਣੀ ਪੀਤਾ ਸੀ।",
    "note": "Paani masculine."
  },
  {
    "id": "mix-3",
    "module": "past",
    "en": "She ate a roti yesterday.",
    "rom": "Ohne kal ik roti khaadhi si.",
    "gur": "ਉਹਨੇ ਕੱਲ੍ਹ ਇੱਕ ਰੋਟੀ ਖਾਧੀ ਸੀ।",
    "note": "Roti controls agreement."
  },
  {
    "id": "mix-4",
    "module": "past",
    "en": "She drinks tea every morning, but yesterday she drank coffee.",
    "rom": "Oh har savere chaah peendi aa, par ohne kal coffee peeti si.",
    "gur": "ਉਹ ਹਰ ਸਵੇਰੇ ਚਾਹ ਪੀਂਦੀ ਆ, ਪਰ ਉਹਨੇ ਕੱਲ੍ਹ ਕੌਫੀ ਪੀਤੀ ਸੀ।",
    "note": "Switch subject agreement to completed object agreement."
  },
  {
    "id": "mix-5",
    "module": "past",
    "en": "We went home yesterday.",
    "rom": "Asi kal ghar gaye si.",
    "gur": "ਅਸੀਂ ਕੱਲ੍ਹ ਘਰ ਗਏ ਸੀ।",
    "note": "Mixed group → gaye."
  },
  {
    "id": "mix-6",
    "module": "habit",
    "en": "She speaks Punjabi with me every day.",
    "rom": "Oh har roz mere naal Punjabi boldi aa.",
    "gur": "ਉਹ ਹਰ ਰੋਜ਼ ਮੇਰੇ ਨਾਲ ਪੰਜਾਬੀ ਬੋਲਦੀ ਆ।",
    "note": "Mere naal and feminine boldi."
  },
  {
    "id": "mix-7",
    "module": "habit",
    "en": "I ask her a question every morning.",
    "rom": "Main har savere ohnu ik sawaal puchhda aa.",
    "gur": "ਮੈਂ ਹਰ ਸਵੇਰੇ ਉਹਨੂੰ ਇੱਕ ਸਵਾਲ ਪੁੱਛਦਾ ਆਂ।",
    "note": "Ask = puchhna."
  },
  {
    "id": "mix-8",
    "module": "habit",
    "en": "My sister works in London, but I work in Birmingham.",
    "rom": "Meri bhain London ch kamm kardi aa, par main Birmingham ch kamm karda aa.",
    "gur": "ਮੇਰੀ ਭੈਣ ਲੰਡਨ ਚ ਕੰਮ ਕਰਦੀ ਆ, ਪਰ ਮੈਂ ਬਰਮਿੰਘਮ ਚ ਕੰਮ ਕਰਦਾ ਆਂ।",
    "note": "Both gender forms in one sentence."
  },
  {
    "id": "mix-9",
    "module": "possess",
    "en": "With my brother.",
    "rom": "Mere bhra naal.",
    "gur": "ਮੇਰੇ ਭਰਾ ਨਾਲ।",
    "note": "Masculine possessive becomes mere."
  },
  {
    "id": "mix-10",
    "module": "possess",
    "en": "With my own sisters.",
    "rom": "Apnian bhainan naal.",
    "gur": "ਆਪਣੀਆਂ ਭੈਣਾਂ ਨਾਲ।",
    "note": "Feminine plural."
  },
  {
    "id": "mix-11",
    "module": "possess",
    "en": "He speaks Punjabi with his own friends every day.",
    "rom": "Oh har roz apne dostan naal Punjabi bolda aa.",
    "gur": "ਉਹ ਹਰ ਰੋਜ਼ ਆਪਣੇ ਦੋਸਤਾਂ ਨਾਲ ਪੰਜਾਬੀ ਬੋਲਦਾ ਆ।",
    "note": "Apne + dostan + naal."
  },
  {
    "id": "mix-12",
    "module": "continuous",
    "en": "She is drinking water.",
    "rom": "Oh paani pee rehi aa.",
    "gur": "ਉਹ ਪਾਣੀ ਪੀ ਰਹੀ ਆ।",
    "note": "Root + rehi."
  },
  {
    "id": "mix-13",
    "module": "continuous",
    "en": "What is she doing?",
    "rom": "Oh ki kar rehi aa?",
    "gur": "ਉਹ ਕੀ ਕਰ ਰਹੀ ਆ?",
    "note": "Female subject."
  },
  {
    "id": "mix-14",
    "module": "future",
    "en": "I will watch the football match this evening.",
    "rom": "Main ajj shaam football match dekhanga.",
    "gur": "ਮੈਂ ਅੱਜ ਸ਼ਾਮ ਫੁੱਟਬਾਲ ਮੈਚ ਦੇਖਾਂਗਾ।",
    "note": "Main → dekhanga; no aa."
  },
  {
    "id": "mix-15",
    "module": "future",
    "en": "She will call me tomorrow.",
    "rom": "Oh kal mainu phone karegi.",
    "gur": "ਉਹ ਕੱਲ੍ਹ ਮੈਨੂੰ ਫ਼ੋਨ ਕਰੇਗੀ।",
    "note": "Oh female → karegi."
  },
  {
    "id": "mix-16",
    "module": "future",
    "en": "We will speak Punjabi tomorrow.",
    "rom": "Asi kal Punjabi bolange.",
    "gur": "ਅਸੀਂ ਕੱਲ੍ਹ ਪੰਜਾਬੀ ਬੋਲਾਂਗੇ।",
    "note": "Asi → bolange."
  },
  {
    "id": "mix-17",
    "module": "vocab",
    "en": "To read",
    "rom": "Parhna",
    "gur": "ਪੜ੍ਹਨਾ",
    "note": "Read."
  },
  {
    "id": "mix-18",
    "module": "vocab",
    "en": "To write",
    "rom": "Likhna",
    "gur": "ਲਿਖਣਾ",
    "note": "Write."
  },
  {
    "id": "mix-19",
    "module": "vocab",
    "en": "To open",
    "rom": "Kholhna",
    "gur": "ਖੋਲ੍ਹਣਾ",
    "note": "Open."
  },
  {
    "id": "mix-20",
    "module": "vocab",
    "en": "To come out",
    "rom": "Nikalna",
    "gur": "ਨਿਕਲਣਾ",
    "note": "Come out."
  },
  {
    "id": "mix-21",
    "module": "vocab",
    "en": "To see / watch",
    "rom": "Dekhna",
    "gur": "ਦੇਖਣਾ",
    "note": "See or watch."
  }
];
const ANSWER_VARIANTS={
  "habit-0": [
    "Oh Punjabi har roz boldi aa.",
    "Oh har roz Punjabi boldi hai."
  ],
  "habit-1": [
    "Oh har savere chaah peenda.",
    "Oh savere har roz chaah peenda aa."
  ],
  "habit-2": [
    "Oh har savere paani peendi."
  ],
  "past-0": [
    "Ohne kal paani peeta.",
    "Ohne paani kal peeta si."
  ],
  "past-1": [
    "Ohne kal chaah peeti."
  ],
  "past-7": [
    "Main kal London gaya.",
    "Main London kal gaya si."
  ],
  "past-12": [
    "Ohne kal coffee peeti."
  ],
  "past-13": [
    "Main kal London apne dostan naal gaya si.",
    "Main kal apne dostan naal London gaya."
  ],
  "possess-8": [
    "Oh apni mummy naal Punjabi boldi aa.",
    "Oh apni mata naal Punjabi boldi aa.",
    "Oh apni maan naal Punjabi boldi aa."
  ],
  "possess-9": [
    "Main har roz Punjabi apne dostan naal bolda aa.",
    "Main apne dostan naal har roz Punjabi bolda aa.",
    "Main har roz Punjabi bolda aa apne dostan naal."
  ],
  "continuous-0": [
    "Main London ja reha haan."
  ],
  "future-0": [
    "Main ajj shaam match dekhna aa.",
    "Main ajj shaam match dekhanga."
  ],
  "future-1": [
    "Asi match dekhna aa."
  ],
  "future-6": [
    "Main kal ghar jaavanga.",
    "Main kal ghar jaana aa."
  ],
  "future-7": [
    "Asi baad ch khaavange."
  ],
  "needs-11": [
    "Mainu pata nahi."
  ],
  "mix-6": [
    "Oh mere naal har roz Punjabi boldi aa."
  ],
  "mix-11": [
    "Oh har roz Punjabi bolda aa apne dostan naal."
  ],
  "mix-14": [
    "Main ajj shaam football match dekhna aa."
  ],
  "questions-5": [
    "Main coffee nahi peenda aa."
  ],
  "questions-7": [
    "Main kal kamm te nahi gaya."
  ],
  "social-5": [
    "Sach? Agge ki hoya?"
  ]
};
