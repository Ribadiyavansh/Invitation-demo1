/* Edit this file per couple, then run: node build-single.js
   The names in `first`, `amp` and `second` are what the dots on the cloth spell.
   All names, times and places below are DEMO details. */
export const CONFIG = {
  defaultLang: "gu",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Mirzapar Road, Bhuj, Kutch, Gujarat"),
  // replies go to this WhatsApp number, with country code and no + (e.g. "919800000000"). Empty = the guest picks the chat.
  whatsapp: "",
  // the line of photos. Put 1.jpg, 2.jpg ... in photos/ and run: python make-photos.py && node build-single.js
  // Until a photo exists, a small dyed cloth with this drawing hangs in its place.
  photos: [
    { art: "chai", dye: "#BE2A1B" },
    { art: "rann", dye: "#56204A" },
    { art: "kite", dye: "#E4511F" },
    { art: "swing", dye: "#DE930F" },
    { art: "rings", dye: "#BE2A1B" }
  ],
  // three photos printed on the last cloth: two on top, one wide below. photo = its number in photos/,
  // x and y (0 to 1) choose which part shows. Leave the list empty for a plain cloth.
  clothPhotos: [{ photo: 1, y: .85 }, { photo: 3, y: .75 }, { photo: 4, y: .72 }],
  // start / end in India time, used by "Add to calendar"
  events: {
    haldi: { start: "20280211T093000", end: "20280211T120000" },
    garba: { start: "20280211T200000", end: "20280211T233000" },
    wedding: { start: "20280212T104500", end: "20280212T140000" }
  },
  text: {
    en: {
      title: "Ruhi & Mihir · Bhuj · 12 February 2028",
      first: "Ruhi", amp: "&", second: "Mihir", dotFont: '"Bricolage Grotesque", sans-serif', dotWeight: 600, dotBold: 0,
      greet: "You are invited", forGuest: "For {g}", pull: "Pull the thread",
      names: "Ruhi & Mihir", line: "are tying the knot", date: "Saturday, 12 February 2028", place: "Bhuj, Kutch", more: "See the details",
      famTitle: "Our families",
      brideName: "Ruhi", brideOf: "daughter of", brideParents: "Smt. Hemali & Shri Kaushik Buch",
      groomName: "Mihir", groomOf: "son of", groomParents: "Smt. Trupti & Shri Devang Vasavada",
      famLine: "We ask for your blessings and your company.",
      galTitle: "A few of our days", galHint: "Swipe along the line. Tap one to see it large.", close: "Close",
      captions: ["The first chai", "Full moon at the Rann", "Uttarayan on the roof", "Ba's old swing", "The day we said yes"],
      haldi: "Haldi", haldiWhen: "Friday, 11 February, 9:30 am", haldiWhere: "Rann Aangan, the courtyard", haldiNote: "Wear something that can turn yellow",
      garba: "Raas Garba", garbaWhen: "Friday, 11 February, 8:00 pm", garbaWhere: "Rann Aangan, the open ground", garbaNote: "Bring your dandiya. We have spares",
      wedding: "The Wedding", weddingWhen: "Saturday, 12 February, 10:45 am", weddingWhere: "Rann Aangan, the main lawn", weddingNote: "Lunch follows the ceremony",
      cal: "Add to calendar",
      venTitle: "Rann Aangan", venAddr: "Mirzapar Road, Bhuj, Kutch 370001", map: "Open in Google Maps",
      endTitle: "See you in Bhuj", endLine: "With love, the Buch and Vasavada families", reply: "Reply on WhatsApp", replyText: "We are coming to Ruhi & Mihir's wedding in Bhuj, 12 February 2028.", fold: "Fold the cloth", unfold: "Open it again"
    },
    gu: {
      title: "રૂહી અને મિહિર · ભુજ · ૧૨ ફેબ્રુઆરી ૨૦૨૮",
      first: "રૂહી", amp: "ને", second: "મિહિર", dotFont: '"Hind Vadodara", sans-serif', dotWeight: 600, dotBold: .035,
      greet: "આપને સ્નેહભર્યું આમંત્રણ", forGuest: "{g} માટે", pull: "દોરો ખેંચો",
      names: "રૂહી અને મિહિર", line: "લગ્નની ગાંઠે બંધાય છે", date: "શનિવાર, ૧૨ ફેબ્રુઆરી ૨૦૨૮", place: "ભુજ, કચ્છ", more: "આગળ જુઓ",
      famTitle: "અમારો પરિવાર",
      brideName: "રૂહી", brideOf: "સુપુત્રી", brideParents: "શ્રીમતી હેમાલી અને શ્રી કૌશિક બુચ",
      groomName: "મિહિર", groomOf: "સુપુત્ર", groomParents: "શ્રીમતી તૃપ્તિ અને શ્રી દેવાંગ વસાવડા",
      famLine: "આપના આશીર્વાદ અને હાજરીની રાહ જોઈએ છીએ.",
      galTitle: "અમારા થોડા દિવસો", galHint: "દોરી પર આંગળી ફેરવો. મોટું જોવા અડો.", close: "બંધ કરો",
      captions: ["પહેલી ચા", "રણમાં પૂનમની રાત", "ધાબે ઉત્તરાયણ", "બાનો જૂનો હીંચકો", "હા પાડી એ દિવસ"],
      haldi: "પીઠી", haldiWhen: "શુક્રવાર, ૧૧ ફેબ્રુઆરી, સવારે ૯:૩૦", haldiWhere: "રણ આંગણ, ચોક", haldiNote: "પીળાં થાય તો ચાલે એવાં કપડાં પહેરજો",
      garba: "રાસ ગરબા", garbaWhen: "શુક્રવાર, ૧૧ ફેબ્રુઆરી, રાત્રે ૮:૦૦", garbaWhere: "રણ આંગણ, ખુલ્લું મેદાન", garbaNote: "દાંડિયા લાવજો, વધારાના અમારી પાસે છે",
      wedding: "લગ્ન", weddingWhen: "શનિવાર, ૧૨ ફેબ્રુઆરી, સવારે ૧૦:૪૫", weddingWhere: "રણ આંગણ, મુખ્ય લૉન", weddingNote: "વિધિ પછી સાથે જમીશું",
      cal: "કૅલેન્ડરમાં ઉમેરો",
      venTitle: "રણ આંગણ", venAddr: "મિરઝાપર રોડ, ભુજ, કચ્છ ૩૭૦૦૦૧", map: "Google Maps માં ખોલો",
      endTitle: "ભુજમાં મળીએ", endLine: "સ્નેહ સાથે, બુચ અને વસાવડા પરિવાર", reply: "WhatsApp પર જવાબ આપો", replyText: "૧૨ ફેબ્રુઆરી ૨૦૨૮ના રોજ ભુજમાં રૂહી અને મિહિરના લગ્નમાં અમે આવીશું.", fold: "કાપડની ઘડી વાળો", unfold: "ફરી ખોલો"
    },
    hi: {
      title: "रूही और मिहिर · भुज · 12 फ़रवरी 2028",
      first: "रूही", amp: "व", second: "मिहिर", dotFont: '"Noto Sans Devanagari", sans-serif', dotWeight: 600, dotBold: 0,
      greet: "आपको सस्नेह निमंत्रण", forGuest: "{g} के लिए", pull: "धागा खींचिए",
      names: "रूही और मिहिर", line: "विवाह की गाँठ में बँध रहे हैं", date: "शनिवार, 12 फ़रवरी 2028", place: "भुज, कच्छ", more: "आगे देखिए",
      famTitle: "हमारा परिवार",
      brideName: "रूही", brideOf: "सुपुत्री", brideParents: "श्रीमती हेमाली एवं श्री कौशिक बुच",
      groomName: "मिहिर", groomOf: "सुपुत्र", groomParents: "श्रीमती तृप्ति एवं श्री देवांग वसावडा",
      famLine: "आपके आशीर्वाद और साथ की प्रतीक्षा है।",
      galTitle: "हमारे कुछ दिन", galHint: "डोरी पर उँगली फेरिए। बड़ा देखने के लिए छुइए।", close: "बंद कीजिए",
      captions: ["पहली चाय", "रण में पूनम की रात", "छत पर उत्तरायण", "बा का पुराना झूला", "जिस दिन हाँ कहा"],
      haldi: "हल्दी", haldiWhen: "शुक्रवार, 11 फ़रवरी, सुबह 9:30", haldiWhere: "रण आँगन, चौक", haldiNote: "ऐसे कपड़े पहनिए जो पीले हो सकें",
      garba: "रास गरबा", garbaWhen: "शुक्रवार, 11 फ़रवरी, रात 8:00", garbaWhere: "रण आँगन, खुला मैदान", garbaNote: "डांडिया लाइए, कुछ हमारे पास भी हैं",
      wedding: "विवाह", weddingWhen: "शनिवार, 12 फ़रवरी, सुबह 10:45", weddingWhere: "रण आँगन, मुख्य लॉन", weddingNote: "विधि के बाद साथ भोजन करेंगे",
      cal: "कैलेंडर में जोड़ें",
      venTitle: "रण आँगन", venAddr: "मिरज़ापर रोड, भुज, कच्छ 370001", map: "Google Maps में खोलें",
      endTitle: "भुज में मिलते हैं", endLine: "सस्नेह, बुच और वसावडा परिवार", reply: "WhatsApp पर जवाब दीजिए", replyText: "12 फ़रवरी 2028 को भुज में रूही और मिहिर के विवाह में हम आएँगे।", fold: "कपड़ा तह कीजिए", unfold: "फिर खोलिए"
    }
  }
};
