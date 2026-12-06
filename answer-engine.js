function normalize(s){
  const aliases={
    me:"main",mai:"main",mein:"main",menu:"mainu",mainoo:"mainu",tenoo:"tenu",tuhana:"tuhanu",tuhanoo:"tuhanu",sanu:"saanu",saanoo:"saanu",onu:"ohnu",ohnu:"ohnu",usnu:"ohnu",uhnu:"ohnu",o:"o",
    oh:"oh",uh:"oh",ohne:"ohne",usne:"ohne",uhne:"ohne",aapna:"apna",aapne:"apne",aapni:"apni",aapniyan:"apnian",apniyan:"apnian",aapnian:"apnian",
    bhen:"bhain",bain:"bhain",bra:"bhra",bhraa:"bhra",bhua:"bhua",cha:"chaah",chaa:"chaah",chai:"chaah",pani:"paani",savere:"savere",severe:"savere",svere:"savere",
    vich:"ch",wich:"ch",ich:"ch",kam:"kamm",punjabi:"punjabi",punjabi:"punjabi",rahi:"rehi",raha:"reha",rahe:"rehe",rehiyaan:"rehian",rahiyan:"rehian",rehiyan:"rehian",
    parda:"parhda",pardi:"parhdi",pardhi:"parhdi",parhna:"parhna",parna:"parhna",pari:"parhi",
    rotiyan:"rotian",kitaabaan:"kitaaban",kitaban:"kitaaban",kahaniyan:"kahanian",chitthiyan:"chitthian",dassiyan:"dassian",likhiyan:"likhian",parhiyan:"parhian",khaadhiyan:"khaadhian",khaadiyan:"khaadhian",khadiyan:"khaadhian",
    khaada:"khaadha",khadha:"khaadha",khaadi:"khaadhi",khadi:"khaadhi",khaade:"khaadhe",khadhe:"khaadhe",khanda:"khaanda",khandi:"khaandi",peenda:"peenda",pinda:"peenda",pindi:"peendi",
    gayaa:"gaya",geya:"gaya",gai:"gayi",gyee:"gayi",kitta:"kita",kitti:"kiti",pita:"peeta",piti:"peeti",kivein:"kiven",kiddan:"kiddan",saval:"sawaal",savaal:"sawaal",puchda:"puchhda",puchdi:"puchhdi",puchna:"puchhna",dasna:"dassna",dasda:"dassda",dasdi:"dassdi",dasi:"dassi",kyunke:"kyunki",kiyuke:"kyunki",kyuki:"kyunki",kujh:"kujh",kosh:"kujh",kuch:"kujh",hauli:"hauli",holi:"hauli",nhi:"nahi",nai:"nahi",ni:"nahi",a:"aa",aan:"aa",haan:"aa",hai:"aa",han:"aa",ho:"o",kadon:"kadon",kado:"kadon",fer:"fer",phir:"fer",pehla:"pehlan",pehlan:"pehlan",ik:"ik",ikk:"ik",ek:"ik",sare:"saare",saraa:"saara",naal:"naal",nal:"naal",layee:"layi",lai:"layi",ton:"ton",toh:"ton",naa:"naa",dostaan:"dostan",mundian:"mundeyan",mundeyaan:"mundeyan",dekhanga:"dekhanga",dekhage:"dekhange",javanga:"javanga",jawanga:"javanga",jaa:"ja",khaana:"khaana",khana:"khaana",pahuchanga:"pahunchanga",pahunchanga:"pahunchanga",sikhda:"sikhda",sikhdha:"sikhda",sikhdi:"sikhdi"
  };
  return String(s||"").toLowerCase().normalize("NFC").replace(/['’]/g,"").replace(/[.,!?;:।॥\-–—]/g," ").replace(/\s+/g," ").trim().split(" ").map(w=>aliases[w]||w).join(" ").replace(/\b(oh|uh|us) ne\b/g,"ohne").replace(/\bmain nu\b/g,"mainu").replace(/\bsaade nu\b/g,"saade nu");
}
function assess(card,input){
  const n=normalize(input),targets=[card.rom,card.gur,...(card.alt||[])].map(normalize);
  if(!n)return {status:"empty",message:"Say the answer aloud, or type it to check."};
  if(targets.includes(n))return {status:"match",message:"Recognised correct answer. If you needed a hint, choose hesitant."};
  if(/[\u0a00-\u0a7f]/.test(n))return {status:"unknown",message:"This Gurmukhi answer is not an exact recognised variant. It may still be valid; compare the model."};
  const expected=normalize(card.rom).split(" "),actual=n.split(" ");
  const rules=[
    [/^(peeta|peeti|peete|peetian)$/,/^(peenda|peendi|peeni|peena|peende|peeta|peeti|peete|peetian)$/,"Completed drinking uses peeta/peeti/peete/peetian, agreeing with the unmarked object, not the drinker."],
    [/^(khaadha|khaadhi|khaadhe|khaadhian)$/,/^(khaanda|khaandi|khaane|khaadha|khaadhi|khaadhe|khaadhian|khaana)$/,"Use the completed form of khaana, with the object's gender and number."],
    [/^(gaya|gayi|gaye|gaian)$/,/^(ja|jaanda|jaandi|gaya|gayi|gaye|gaian)$/,"Completed jaana is irregular (gaya/gayi/gaye), agreeing with the person who went."],
    [/^(apne|mere|tere|tuhade|saade)$/,/^(apna|apni|mera|meri|tera|teri|tuhada|tuhadi|saada|saadi|apne|mere|tere|tuhade|saade)$/,"Check the possessed noun and the postposition: masculine -a usually becomes -e before naal/ton/layi."],
    [/^(apni|meri|teri|tuhadi|saadi)$/,/^(apna|apne|mera|mere|tera|tere|apni|meri|teri|tuhadi|saadi)$/,"A feminine singular possessed noun takes -i: apni/meri/teri."],
    [/^(apnian|merian|terian)$/,/^(apna|apne|apni|mera|mere|meri|tera|tere|teri|apnian|merian|terian)$/,"Feminine plural possessions take -ian (apnian/merian/terian)."],
    [/^(dostan|mundeyan|bhravan)$/,/^(dost|munde|munda|bhra|dostan|mundeyan|bhravan)$/,"Plural nouns before a postposition often take an oblique ending: dostan naal."],
    [/^(mainu|tenu|saanu|tuhanu|ohnu)$/,/^(main|me|mere|tu|tere|asi|saade|tusi|tuhade|oh|mainu|tenu|saanu|tuhanu|ohnu)$/,"Check who receives the action: mainu/tenu/saanu/tuhanu/ohnu. With someone uses the oblique + naal instead."],
    [/^(reha|rehi|rehe|rehian)$/,/^(reha|rehi|rehe|rehian)$/,"Continuous agreement follows the subject: reha (male), rehi (female), rehe (plural)."],
    [/^(dassi|dasse|dasseya|dassian)$/,/^(dassda|dassdi|dassna|dassi|dasse|dasseya|dassian|bolni|bolna)$/,"Dassna means tell; use the completed form matching the unmarked object."],
    [/^(parhi|parheya|parhian|likhi|likheya|likhian)$/,/^(parhda|parhdi|parhna|parhi|parheya|parhian|likhda|likhdi|likhna|likhi|likheya|likhian)$/,"This is a completed action, not a habitual one. Check the unmarked object's ending."],
    [/^(dekhanga|dekhange|karanga|pahunchanga|javanga)$/,/^(dekhda|dekhde|dekhna|dekhanga|dekhange|karanga|pahunchda|pahunchanga|javanga)$/,"Future endings agree with the subject: main -anga, asi -ange. Do not add aa to the finite future."],
  ];
  // Only make specific diagnoses for a single aligned substitution.
  if(expected.length===actual.length){
    const diffs=expected.map((w,i)=>w===actual[i]?null:[w,actual[i]]).filter(Boolean);
    if(diffs.length===1){
      const [e,a]=diffs[0];
      if(e==="ohne"&&a==="oh")return {status:"review",message:"For this completed third-person transitive action, use ohne/us ne."};
      if(e==="oh"&&a==="ohne")return {status:"review",message:"Here the verb is intransitive or habitual, so use oh rather than ohne."};
      for(const [x,y,msg] of rules)if(x.test(e)&&y.test(a))return {status:"review",message:msg};
      if(/(da|di|de|dian)$/.test(e)&&e.replace(/(da|di|de|dian)$/,"")===a.replace(/(da|di|de|dian)$/,""))return {status:"review",message:"Habitual endings agree with the subject: -da (male), -di (female), -de (plural)."};
      if(e==="dassdi"&&a==="puchhdi"||e==="dassda"&&a==="puchhda")return {status:"review",message:"Dassna means tell; puchhna means ask."};
    }
  }
  return {status:"unknown",message:"Not a recognised answer. It may be a valid alternative or different word order; compare meaning and grammar. Do not count it wrong automatically."};
}
