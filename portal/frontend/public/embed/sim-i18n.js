/* Georgian overlay for the Settlement Simulator (owner direction 2026-11-22).
 * Active when the portal's `ast.locale` cookie is `ka` (or ?lang=ka). Rewrites
 * rendered text in place from an English→Georgian dictionary, so the
 * simulator code stays untouched. Scenario names, panel titles and brand
 * names are deliberately not in the dictionary and stay English.
 * shortcut: fragment substitution for text the code glues to values reads
 * less natural than a real i18n layer; upgrade if the simulator is rewritten. */
(function () {
  var on = /(?:^|; )ast\.locale=ka(?:;|$)/.test(document.cookie) || /[?&]lang=ka(?:&|$)/.test(location.search);
  if (!on) return;
  document.documentElement.lang = 'ka';

  var KA = {
    // navigation and controls
    'Choose another topic →': 'სხვა თემის არჩევა →',
    'Continue →': 'გაგრძელება →',
    'Next →': 'შემდეგი →',
    'Next': 'შემდეგი',
    'Next: how it runs today →': 'შემდეგ: როგორ მუშაობს დღეს →',
    'Show result →': 'შედეგის ჩვენება →',
    'Watch →': 'ყურება →',
    '← All topics': '← ყველა თემა',
    '← Edit my details': '← ჩემი მონაცემების რედაქტირება',
    '✓ Watched': '✓ ნანახია',
    'Watched:': 'ნანახია:',
    'Watched: Today': 'ნანახია: დღეს',
    'What do you want to watch?': 'რისი ნახვა გსურთ?',
    'Choose what to watch': 'აირჩიეთ, რას უყურებთ',
    'Pause': 'პაუზა',
    'Play': 'დაკვრა',
    'Replay': 'თავიდან ჩვენება',
    'Restart': 'თავიდან დაწყება',
    'Speed': 'სიჩქარე',
    'Legend': 'ლეგენდა',
    'Scenarios': 'სცენარები',
    'Your details': 'თქვენი მონაცემები',
    'Your details:': 'თქვენი მონაცემები:',
    'Names and amounts you enter appear in the animation.': 'თქვენ მიერ შეყვანილი სახელები და თანხები ანიმაციაში გამოჩნდება.',
    'Each topic is one institutional process. You enter your own details, then watch it run today and with AFC.':
      'ყოველი თემა ერთი ინსტიტუციური პროცესია. შეიყვანეთ თქვენი მონაცემები და ნახეთ, როგორ მიმდინარეობს ის დღეს და AFC-ით.',
    'Pick a topic, enter your own data, then watch the same process run today and with AFC.':
      'აირჩიეთ თემა, შეიყვანეთ თქვენი მონაცემები და ნახეთ ერთი და იგივე პროცესი დღეს და AFC-ით.',
    'How it runs now: every hand-off, hold and repeated check.': 'როგორ მუშაობს ახლა: ყოველი გადაცემა, დაბლოკვა და განმეორებითი შემოწმება.',
    'The same institutions connected through the AFC protocol layer.': 'იგივე ინსტიტუციები, დაკავშირებული AFC პროტოკოლის ფენით.',

    // groups and tags
    'All': 'ყველა',
    'Commercial': 'კომერციული',
    'Government': 'სახელმწიფო',
    'Capital markets': 'კაპიტალის ბაზრები',
    'Digital assets': 'ციფრული აქტივები',
    'Bank treasury': 'ბანკის ხაზინა',
    'Central bank money': 'ცენტრალური ბანკის ფული',
    'Today': 'დღეს',
    'With AFC': 'AFC-ით',
    'With AST': 'AST-ით',
    'Seconds to minutes': 'წამებიდან წუთებამდე',
    'Event sequence': 'მოვლენების თანმიმდევრობა',

    // scenario subtitles, form labels
    'SWIFT correspondent chain vs AFC': 'SWIFT კორესპონდენტული ჯაჭვი და AFC',
    'Paper title transfer vs AST': 'საკუთრების ქაღალდით გადაცემა და AST',
    'Bank-approved fiat payment to a crypto wallet': 'ბანკის მიერ დამტკიცებული ფიატ-გადახდა კრიპტოსაფულეზე',
    'GEL → KZT through the AFC process': 'GEL → KZT AFC პროცესით',
    'Amount': 'თანხა',
    'Valuation': 'შეფასება',
    'Valuation currency': 'შეფასების ვალუტა',
    'Your bank (sender)': 'თქვენი ბანკი (გამგზავნი)',
    'Beneficiary’s bank': 'ბენეფიციარის ბანკი',
    'Send in': 'გაგზავნის ვალუტა',
    'Paid out in': 'გაცემის ვალუტა',
    'paid out in': 'გაცემის ვალუტა',
    'Sending bank': 'გამგზავნი ბანკი',
    'Recipient wallet': 'მიმღების საფულე',
    'Sender': 'გამგზავნი',
    'Beneficiary': 'ბენეფიციარი',
    'Bank A': 'ბანკი A',
    'Bank B': 'ბანკი B',

    // metrics
    'Holds active': 'აქტიური დაბლოკვები',
    'Amount on hold now': 'ამჟამად დაბლოკილი თანხა',
    'Time on hold': 'დაბლოკვის დრო',
    'Messages': 'შეტყობინებები',
    'Paper documents': 'ქაღალდის დოკუმენტები',
    'API calls · PoT records': 'API გამოძახებები · PoT ჩანაწერები',
    'API calls': 'API გამოძახებები',
    'PoT records': 'PoT ჩანაწერები',
    'Fees & FX spread': 'საკომისიოები და კურსთაშორისი სხვაობა',
    'Elapsed (illustrative)': 'გასული დრო (საილუსტრაციო)',
    'Elapsed time and costs': 'გასული დრო და ხარჯები',
    'Cost and duration': 'ღირებულება და ხანგრძლივობა',
    'Peak amount on hold': 'მაქსიმალური დაბლოკილი თანხა',
    'Time with funds on hold': 'სახსრების დაბლოკვის დრო',
    'Messages & paper documents': 'შეტყობინებები და ქაღალდის დოკუმენტები',
    'Not estimated': 'არ არის შეფასებული',
    'Not measured': 'არ არის გაზომილი',
    'Outcome': 'შედეგი',
    'Stage': 'ეტაპი',
    'Stages': 'ეტაპები',
    'Stage sequence': 'ეტაპების თანმიმდევრობა',
    'Step': 'ნაბიჯი',
    'Steps': 'ნაბიჯები',
    'Current event': 'მიმდინარე მოვლენა',
    'Institutions in sequence': 'ინსტიტუციები თანმიმდევრობით',
    'Settlement route': 'ანგარიშსწორების მარშრუტი',
    '+ protocol fee': '+ პროტოკოლის საკომისიო',
    'protocol fee · tariff TBD': 'პროტოკოლის საკომისიო · ტარიფი დასაზუსტებელია',
    'set % of amount': 'თანხის დადგენილი %',
    'Done': 'დასრულდა',
    'Confirmed': 'დადასტურებულია',

    // diagram roles and stage labels
    'AFC PROTOCOL LAYER · LOGICAL API · NO ASSETS · NO CUSTODY': 'AFC პროტოკოლის ფენა · ლოგიკური API · აქტივების გარეშე · მეურვეობის გარეშე',
    'AFC · ARCHITECTURE VIEW': 'AFC · არქიტექტურის ხედი',
    'AFC · one pass': 'AFC · ერთი გავლა',
    'AFC routing': 'AFC მარშრუტიზაცია',
    'API GATEWAY': 'API კარიბჭე',
    'APP / API': 'აპი / API',
    'AST event': 'AST მოვლენა',
    'AST fee (ArosCoin)': 'AST საკომისიო (ArosCoin)',
    'AST issuance': 'AST გამოშვება',
    'AST · POT RECORD': 'AST · POT ჩანაწერი',
    'Accounts & liquidity': 'ანგარიშები და ლიკვიდობა',
    'Accounts / records check': 'ანგარიშების / ჩანაწერების შემოწმება',
    'Allocation': 'განაწილება',
    'Anchor': 'ანკერი',
    'Anchor · beneficiary': 'ანკერი · ბენეფიციარი',
    'Anchor · originator': 'ანკერი · ინიციატორი',
    'Approval': 'დამტკიცება',
    'Approved invoice': 'დამტკიცებული ინვოისი',
    'ArosCoin (PoT fee)': 'ArosCoin (PoT საკომისიო)',
    'Arrival': 'მიღება',
    'Asset owner': 'აქტივის მესაკუთრე',
    'Asset receipt': 'აქტივის მიღება',
    'Authority': 'უფლებამოსილი ორგანო',
    'Availability': 'ხელმისაწვდომობა',
    'Balances': 'ნაშთები',
    'Bank credit': 'საბანკო ჩარიცხვა',
    'Beneficiary verified': 'ბენეფიციარი გადამოწმებულია',
    'Beyond the wholesale CBDC perimeter': 'საბითუმო CBDC-ის პერიმეტრის მიღმა',
    'Blockchain': 'ბლოკჩეინი',
    'Bond position confirmed by custodian': 'ობლიგაციის პოზიცია დადასტურებულია მეურვის მიერ',
    'Book entries': 'საბუღალტრო ჩანაწერები',
    'Booking': 'გატარება',
    'Buyer of a share': 'წილის მყიდველი',
    'Buys crypto': 'ყიდულობს კრიპტოს',
    'CHF delivery': 'CHF-ის მიწოდება',
    'CHF deposit at the beneficiary bank': 'CHF დეპოზიტი ბენეფიციარის ბანკში',
    'CRYPTO EXCHANGE · BACKEND': 'კრიპტობირჟა · ბექენდი',
    'Card & bank rails': 'ბარათი/ბანკი',
    'Cash delivery': 'ნაღდი ფულის მიწოდება',
    'Checks passed.': 'შემოწმებები გავლილია.',
    'Checks run': 'შემოწმებები მიმდინარეობს',
    'Clearing initiated': 'კლირინგი დაიწყო',
    'Client': 'კლიენტი',
    'Completion evidence': 'დასრულების მტკიცებულება',
    'Completion signal': 'დასრულების სიგნალი',
    'Compliance check': 'შესაბამისობის შემოწმება',
    'Confirmed asset': 'დადასტურებული აქტივი',
    'Confirmed by participants': 'დადასტურებულია მონაწილეების მიერ',
    'Contract terms': 'ხელშეკრულების პირობები',
    'Conversion': 'კონვერტაცია',
    'Conversion wallet': 'საკონვერტაციო საფულე',
    'Correspondent': 'კორესპონდენტი',
    'Correspondent 1': 'კორესპონდენტი 1',
    'Correspondent 2': 'კორესპონდენტი 2',
    'Coupon': 'კუპონი',
    'Credit': 'ჩარიცხვა',
    'Credit ready': 'ჩარიცხვა მზადაა',
    'Crypto': 'კრიპტო',
    'Crypto anchor': 'კრიპტოანკერი',
    'Crypto asset': 'კრიპტოაქტივი',
    'Currency exchange': 'ვალუტის გაცვლა',
    'Custody': 'მეურვეობა',
    'Custody ledger': 'რეესტრი',
    'Deed & escrow': 'აქტი და ესქროუ',
    'Deed drafted': 'აქტი შედგენილია',
    'Delivery': 'მიწოდება',
    'Digital packages': 'ციფრული პაკეტები',
    'Eligibility': 'უფლებამოსილება',
    'Evidence': 'მტკიცებულება',
    'Exchange': 'ბირჟა',
    'Execution': 'შესრულება',
    'Executor': 'შემსრულებელი',
    'FX booking': 'სავალუტო გატარება',
    'FX executor': 'სავალუტო შემსრულებელი',
    'Fiat account': 'ფიატ-ანგარიში',
    'Fiat anchor': 'ფიატ-ანკერი',
    'Fiat leg': 'ფიატ-ნაწილი',
    'Funding': 'დაფინანსება',
    'GEL proceeds credited': 'GEL შემოსავალი ჩაირიცხა',
    'Identity': 'იდენტობა',
    'Institution': 'ინსტიტუცია',
    'Institutional client': 'ინსტიტუციური კლიენტი',
    'Instruction': 'ინსტრუქცია',
    'Intermediary': 'შუამავალი',
    'Intermediary · FX': 'შუამავალი · FX',
    'Investor': 'ინვესტორი',
    'Issuance': 'გამოშვება',
    'JPY available before the cutoff if timely': 'JPY ხელმისაწვდომია ბოლო ვადამდე, თუ დროულად მოხდა',
    'KYC & limits': 'KYC/ლიმიტი',
    'KYC/AML passed': 'KYC/AML გავლილია',
    'Liquidity': 'ლიკვიდობა',
    'Liquidity confirmed': 'ლიკვიდობა დადასტურებულია',
    'Local credit': 'ადგილობრივი ჩარიცხვა',
    'Local payment': 'ადგილობრივი გადახდა',
    'Loro rebalanced': 'Loro დაბალანსდა',
    'Mandate': 'მანდატი',
    'Marked: tokenized': 'მონიშნულია: ტოკენიზებული',
    'Match': 'დამთხვევა',
    'New owner registered': 'ახალი მესაკუთრე დარეგისტრირდა',
    'Nostro rebalanced': 'Nostro დაბალანსდა',
    'Notary': 'ნოტარიუსი',
    'Notice to': 'შეტყობინება:',
    'OUSG credited to the investor': 'OUSG ჩაერიცხა ინვესტორს',
    'On-chain': 'ჯაჭვზე',
    'Order': 'შეკვეთა',
    'Originator': 'ინიციატორი',
    'Other currencies': 'სხვა ვალუტები',
    'Paper document': 'ქაღალდის დოკუმენტი',
    'Parties identified': 'მხარეები იდენტიფიცირებულია',
    'Payment': 'გადახდა',
    'Payment mandate': 'საგადახდო მანდატი',
    'Payments': 'გადახდები',
    'Payout': 'გაცემა',
    'Proceeds': 'შემოსავალი',
    'Proof of transaction': 'ტრანზაქციის დადასტურება',
    'Public network': 'საჯარო ქსელი',
    'Public registry': 'საჯარო რეესტრი',
    'QES PACKAGE': 'QES პაკეტი',
    'QES verified': 'QES გადამოწმებულია',
    'Receipt': 'მიღება',
    'Reconciliation': 'შეჯერება',
    'Recorded in NodeChain': 'აღრიცხულია NodeChain-ში',
    'Redemption': 'გამოსყიდვა',
    'Request': 'მოთხოვნა',
    'SGD credit': 'SGD ჩარიცხვა',
    'SGD credited at the third bank': 'SGD ჩაირიცხა მესამე ბანკში',
    'SWIFT message': 'SWIFT შეტყობინება',
    'Sale': 'გაყიდვა',
    'Sale evidence': 'გაყიდვის მტკიცებულება',
    'Sanctions clear': 'სანქციური შემოწმება გავლილია',
    'Sender\'s bank': 'გამგზავნის ბანკი',
    'Settled on own books': 'გასწორდა საკუთარ ბალანსზე',
    'Settlement': 'ანგარიშსწორება',
    'Signal': 'სიგნალი',
    'Subscription': 'გამოწერა',
    'Supplier account credited': 'მომწოდებლის ანგარიშზე ჩაირიცხა',
    'TITLE PACK': 'საკუთრების პაკეტი',
    'Title history clear': 'საკუთრების ისტორია სუფთაა',
    'Title registry': 'საკუთრების რეესტრი',
    'Token before proof': 'ტოკენი დადასტურებამდე',
    'Tokenisation': 'ტოკენიზაცია',
    'Transfer': 'გადაცემა',
    'Treasury account credited': 'ხაზინის ანგარიშზე ჩაირიცხა',
    'USD credit on the bank statement': 'USD ჩარიცხვა საბანკო ამონაწერში',
    'USD settlement': 'USD ანგარიშსწორება',
    'USD transfer': 'USD გადარიცხვა',
    'Withdrawals': 'გატანა',

    // narration
    'A bank sends a fiat amount to one crypto wallet, delivered in the asset the request names. The baseline illustrates one exchange-funded withdrawal. With AFC, one process delivers it.':
      'ბანკი ფიატ-თანხას ერთ კრიპტოსაფულეზე აგზავნის და ის მოთხოვნაში მითითებული აქტივით მიეწოდება. საბაზისო მარშრუტი ბირჟის მიერ დაფინანსებულ ერთ გატანას აჩვენებს. AFC-ით მას ერთი პროცესი აწვდის.',
    'A batch is checked only when it reaches each beneficiary bank, after the money has left. A closed account turns into a return days later.':
      'პაკეტი მხოლოდ მაშინ მოწმდება, როცა ყოველ ბენეფიციარ ბანკს მიაღწევს — ფულის გასვლის შემდეგ. დახურული ანგარიში დღეების შემდეგ დაბრუნებად იქცევა.',
    'A corporate treasury funds its own SGD account at a third bank in Singapore from a US dollar account in the US.':
      'კორპორაციული ხაზინა საკუთარ SGD ანგარიშს სინგაპურის მესამე ბანკში აშშ-ში არსებული დოლარის ანგარიშიდან აფინანსებს.',
    'A foreign institution buys a CHF digital bond through an eligible settlement participant using funds held in another currency.':
      'უცხოური ინსტიტუცია CHF ციფრულ ობლიგაციას უფლებამოსილი ანგარიშსწორების მონაწილის მეშვეობით, სხვა ვალუტაში არსებული სახსრებით ყიდულობს.',
    'A funding authority approves a tranche after the programme authority verifies its conditions. Treasury needs confirmation of the credited amount.':
      'დამფინანსებელი ორგანო ტრანშს ამტკიცებს მას შემდეგ, რაც პროგრამის ორგანო მის პირობებს გადაამოწმებს. ხაზინას ჩარიცხული თანხის დადასტურება სჭირდება.',
    'A public buyer has approved an invoice for imported equipment. Compare delivery of the same EUR payment to the same supplier. Both tracks begin after acceptance of the goods. The USD funding amount depends on the executing institution’s quote.':
      'საჯარო შემსყიდველმა იმპორტირებული აღჭურვილობის ინვოისი დაამტკიცა. შეადარეთ ერთი და იმავე EUR გადახდის მიწოდება ერთსა და იმავე მომწოდებელზე. ორივე მარშრუტი საქონლის მიღების შემდეგ იწყება. USD დაფინანსების თანხა შემსრულებელი ინსტიტუციის კოტირებაზეა დამოკიდებული.',
    'A registry extract goes back to the notary.': 'რეესტრის ამონაწერი ნოტარიუსს უბრუნდება.',
    'A treasury holds native USDC on one network. Its chosen cash-out facility accepts the USDC on another. The mandate ends in USD at its own bank.':
      'ხაზინა ერთ ქსელზე ფლობს ნატიურ USDC-ს. მის მიერ არჩეული განაღდების სერვისი USDC-ს სხვა ქსელზე იღებს. მანდატი USD-ით სრულდება მისსავე ბანკში.',
    'AFC checks the arrived funds against the request.': 'AFC მიღებულ სახსრებს მოთხოვნასთან ადარებს.',
    'AFC coordinates one pass: each counterparty confirms its own account and liquidity at the same time.':
      'AFC ერთ გავლას კოორდინაციას უწევს: ყოველი კონტრაგენტი ერთდროულად ადასტურებს საკუთარ ანგარიშსა და ლიკვიდობას.',
    'AFC coordinates one pass: each counterparty confirms its own account, liquidity and FX quote at the same time.':
      'AFC ერთ გავლას კოორდინაციას უწევს: ყოველი კონტრაგენტი ერთდროულად ადასტურებს საკუთარ ანგარიშს, ლიკვიდობასა და სავალუტო კოტირებას.',
    'AFC processes the request and routes it to the': 'AFC ამუშავებს მოთხოვნას და მიმართავს მას:',
    'AFC routes the payout to the': 'AFC გაცემას მიმართავს:',
    'AFC routes the request to the fiat anchor.': 'AFC მოთხოვნას ფიატ-ანკერს მიმართავს.',
    'AFC routes the request to the fiat anchor. Once the USD funds are credited to its account, the confirmation returns to AFC.':
      'AFC მოთხოვნას ფიატ-ანკერს მიმართავს. როგორც კი USD სახსრები მის ანგარიშზე ჩაირიცხება, დადასტურება AFC-ს უბრუნდება.',
    'AFC sends the instruction to the crypto anchor.': 'AFC ინსტრუქციას კრიპტოანკერს უგზავნის.',
    'AFC starts AST on the confirmed amount and terms. Following completion it instructs the agreed SGD payout.':
      'AFC იწყებს AST-ს დადასტურებული თანხითა და პირობებით. დასრულების შემდეგ ის შეთანხმებულ SGD გაცემას ავალებს.',
    'AFC starts AST with the confirmed amount, data and conditions. AST records proof and issues ArosCoin under those terms.':
      'AFC იწყებს AST-ს დადასტურებული თანხით, მონაცემებითა და პირობებით. AST აღრიცხავს დადასტურებას და ამ პირობებით გამოსცემს ArosCoin-ს.',
    'AST records proof in NodeChain and issues ArosCoin under those terms.': 'AST დადასტურებას NodeChain-ში აღრიცხავს და ამ პირობებით გამოსცემს ArosCoin-ს.',
    'AST records the confirmed asset in NodeChain and issues ArosCoin according to the agreed equivalent. The tokenised position refers to this bond.':
      'AST დადასტურებულ აქტივს NodeChain-ში აღრიცხავს და შეთანხმებული ეკვივალენტით გამოსცემს ArosCoin-ს. ტოკენიზებული პოზიცია ამ ობლიგაციას ეხება.',
    'AST services the asset and records the confirmed change in the holder’s position, preserving the link to the underlying bond.':
      'AST აქტივს ემსახურება და მფლობელის პოზიციაში დადასტურებულ ცვლილებას აღრიცხავს, საფუძვლად არსებულ ობლიგაციასთან კავშირის შენარჩუნებით.',
    'AST signals completion to AFC.': 'AST AFC-ს დასრულების სიგნალს უგზავნის.',
    'AST signals completion to AFC. AFC routes the instruction for the EUR payment. This fiat route assumes an authorised EUR settlement arrangement.':
      'AST AFC-ს დასრულების სიგნალს უგზავნის. AFC EUR გადახდის ინსტრუქციას მიმართავს. ეს ფიატ-მარშრუტი EUR ანგარიშსწორების ავტორიზებულ შეთანხმებას გულისხმობს.',
    'AST verifies the signature and the documents (violet) and runs Proof of Transaction criteria P1–P4 (blue).':
      'AST ამოწმებს ხელმოწერასა და დოკუმენტებს (იისფერი) და ასრულებს Proof of Transaction-ის კრიტერიუმებს P1–P4 (ლურჯი).',
    'Acknowledgement goes back down the chain.': 'დადასტურება ჯაჭვით უკან ბრუნდება.',
    'After AST completion AFC coordinates CHF delivery to the eligible participant. Funding is distinct from bond delivery.':
      'AST-ის დასრულების შემდეგ AFC უფლებამოსილ მონაწილეზე CHF-ის მიწოდებას კოორდინაციას უწევს. დაფინანსება ობლიგაციის მიწოდებისგან განსხვავდება.',
    'After a settled transfer, the register updates the holders’ positions.': 'გასწორებული გადაცემის შემდეგ რეესტრი მფლობელების პოზიციებს აახლებს.',
    'After confirmed repayment at maturity, AST records the terminal event and ends servicing for the redeemed asset.':
      'დაფარვის ვადაზე დადასტურებული დაფარვის შემდეგ AST საბოლოო მოვლენას აღრიცხავს და გამოსყიდული აქტივის მომსახურებას ასრულებს.',
    'An eligible bank holds wholesale digital CHF in the Helvetia pilot and needs conventional CHF for a beneficiary outside the platform.':
      'უფლებამოსილი ბანკი Helvetia-ს პილოტში საბითუმო ციფრულ CHF-ს ფლობს და პლატფორმის გარეთ მყოფი ბენეფიციარისთვის ჩვეულებრივი CHF სჭირდება.',
    'An eligible investor redeems a position in a tokenised Treasury fund and needs the proceeds in a Georgian lari account.':
      'უფლებამოსილი ინვესტორი ტოკენიზებულ სახაზინო ფონდში პოზიციას გამოისყიდის და შემოსავალი ლარის ანგარიშზე სჭირდება.',
    'An eligible manager exchanges a BUIDL position on Ethereum for an OUSG position on Solana. Both tracks assume approved addresses and subscriptions.':
      'უფლებამოსილი მენეჯერი BUIDL პოზიციას Ethereum-ზე OUSG პოზიციაში ცვლის Solana-ზე. ორივე მარშრუტი დამტკიცებულ მისამართებსა და გამოწერებს გულისხმობს.',
    'An equipment importer instructs a cross-border supplier payment. Measure from bank approval to supplier account credit.':
      'აღჭურვილობის იმპორტიორი მომწოდებელზე ტრანსსასაზღვრო გადახდას ავალებს. იზომება ბანკის დამტკიცებიდან მომწოდებლის ანგარიშზე ჩარიცხვამდე.',
    'An institution sells a share of a real asset. Today the rights move on paper through a notary and a registry. With AST, a signed valuation passes Proof of Transaction and the rights live in NodeChain.':
      'ინსტიტუცია რეალური აქტივის წილს ყიდის. დღეს უფლებები ქაღალდზე, ნოტარიუსისა და რეესტრის გავლით გადადის. AST-ით ხელმოწერილი შეფასება Proof of Transaction-ს გადის და უფლებები NodeChain-ში ცოცხლობს.',
    'Anchors settle on their own books through the executor.': 'ანკერები საკუთარ ბალანსზე, შემსრულებლის მეშვეობით ასწორებენ ანგარიშს.',
    'Anchors settle on their own books. The executor converts': 'ანკერები საკუთარ ბალანსზე ასწორებენ ანგარიშს. შემსრულებელი აკონვერტირებს:',
    'ArosCoin moves to the': 'ArosCoin გადადის:',
    'ArosCoin reaches the designated conversion wallet and is exchanged for': 'ArosCoin დანიშნულ საკონვერტაციო საფულეს აღწევს და იცვლება:',
    'Asset tokens are minted strictly at the institutional price of': 'აქტივის ტოკენები მკაცრად ინსტიტუციური ფასით იმინტება:',
    'Assumes a supported CCIP lane, eligible redemption account and an agreed reverse AFC route.':
      'გულისხმობს მხარდაჭერილ CCIP არხს, გამოსყიდვის უფლებამოსილ ანგარიშსა და შეთანხმებულ საპირისპირო AFC მარშრუტს.',
    'BIS Figure 19 illustrates matched needs at one correspondent. An AFC route requires available JPY liquidity and an agreed quote. Margin payment is a later transaction.':
      'BIS-ის ფიგურა 19 ერთ კორესპონდენტთან შეთავსებულ საჭიროებებს ასახავს. AFC მარშრუტს ხელმისაწვდომი JPY ლიკვიდობა და შეთანხმებული კოტირება სჭირდება. მარჟის გადახდა მოგვიანებითი ტრანზაქციაა.',
    'CCIP delivers USDC. The crypto anchor confirms actual receipt for this mandate to AFC.':
      'CCIP აწვდის USDC-ს. კრიპტოანკერი AFC-ს ამ მანდატისთვის ფაქტობრივ მიღებას უდასტურებს.',
    'Confirmations build up. The transfer is treated as final only after several of them.':
      'დადასტურებები გროვდება. გადაცემა საბოლოოდ მხოლოდ რამდენიმე დადასტურების შემდეგ ითვლება.',
    'Confirmed GBP credit at the fiat anchor permits AFC to start AST and, on completion, direct the JPY payout.':
      'ფიატ-ანკერთან დადასტურებული GBP ჩარიცხვა AFC-ს AST-ის დაწყების ნებას აძლევს, დასრულებისას კი JPY გაცემის მიმართვისას.',
    'Confirmed fiat funding triggers AFC\'s request to AST. After AST completion AFC directs the agreed treasury payout.':
      'დადასტურებული ფიატ-დაფინანსება AFC-ის მოთხოვნას AST-ისადმი იწვევს. AST-ის დასრულების შემდეგ AFC შეთანხმებულ სახაზინო გაცემას მიმართავს.',
    'Correspondent 1 reserves liquidity against the payment. Two institutions now hold the same amount.':
      'კორესპონდენტი 1 გადახდისთვის ლიკვიდობას ბლოკავს. ახლა ერთსა და იმავე თანხას ორი ინსტიტუცია ფლობს.',
    'Correspondent 1 screens sanctions and fraud under its own rules and rebalances Nostro/Loro accounts.':
      'კორესპონდენტი 1 საკუთარი წესებით ამოწმებს სანქციებსა და თაღლითობას და Nostro/Loro ანგარიშებს აბალანსებს.',
    'Correspondent 2 checks compliance in its jurisdiction, rebalances Loro accounts and confirms liquidity.':
      'კორესპონდენტი 2 თავის იურისდიქციაში შესაბამისობას ამოწმებს, Loro ანგარიშებს აბალანსებს და ლიკვიდობას ადასტურებს.',
    'Correspondent 2 checks compliance in its jurisdiction, rebalances Loro accounts and quotes FX':
      'კორესპონდენტი 2 თავის იურისდიქციაში შესაბამისობას ამოწმებს, Loro ანგარიშებს აბალანსებს და სავალუტო კურსს აკოტირებს',
    'Correspondent 2 converts': 'კორესპონდენტი 2 აკონვერტირებს:',
    'Correspondent 2 reserves liquidity too. Three institutions now hold the same payment.':
      'კორესპონდენტი 2-იც ბლოკავს ლიკვიდობას. ახლა ერთსა და იმავე გადახდას სამი ინსტიტუცია ფლობს.',
    'Correspondent 2 takes its fee.': 'კორესპონდენტი 2 თავის საკომისიოს იღებს.',
    'DBS documents the bilateral USD leg. The FX and third-bank leg are model assumptions, as is AFC participation.':
      'DBS ორმხრივ USD ნაწილს ადოკუმენტირებს. სავალუტო და მესამე ბანკის ნაწილი, ისევე როგორც AFC-ის მონაწილეობა, მოდელის დაშვებებია.',
    'Delivered. The sender had to be checked by the bank, onboarded at the exchange, pass tiers, buy through the exchange’s own inventory, and withdraw with a travel-rule check before the crypto reached the wallet.':
      'მიწოდებულია. სანამ კრიპტო საფულეს მიაღწევდა, გამგზავნი ბანკს უნდა შეემოწმებინა, ბირჟაზე უნდა დარეგისტრირებულიყო, დონეები გაევლო, ბირჟის საკუთარი მარაგიდან ეყიდა და travel-rule შემოწმებით გაეტანა.',
    'Destination execution establishes delivery to the designated address on that chain.':
      'დანიშნულების ქსელში შესრულება ამ ჯაჭვზე დანიშნულ მისამართზე მიწოდებას ადასტურებს.',
    'Done. One signed package, one PoT verdict, tokens minted at the institutional price and a transfer recorded in NodeChain. No escrow held by AST.':
      'დასრულდა. ერთი ხელმოწერილი პაკეტი, ერთი PoT ვერდიქტი, ინსტიტუციური ფასით მინტილი ტოკენები და NodeChain-ში აღრიცხული გადაცემა. AST ესქროუს არ ფლობს.',
    'Done. Rights moved on paper through a notary and a registry, with the money in escrow the whole time. A resale starts the route again.':
      'დასრულდა. უფლებები ქაღალდზე, ნოტარიუსისა და რეესტრის გავლით გადავიდა, ფული კი მთელი ამ დროის განმავლობაში ესქროუში იყო. ხელახალი გაყიდვა მარშრუტს თავიდან იწყებს.',
    'Done. The funds were accepted on the fiat reserve, the transaction was confirmed, and only then ArosCoin was issued and paid out in the other currency.':
      'დასრულდა. სახსრები ფიატ-რეზერვზე მიიღეს, ტრანზაქცია დადასტურდა და მხოლოდ ამის შემდეგ გამოიცა ArosCoin და გაიცა სხვა ვალუტით.',
    'Each beneficiary bank confirms its own account before anything moves, so a bad account is caught up front and the employer sees it at once. Banks still credit their customers on their own books.':
      'ყოველი ბენეფიციარი ბანკი საკუთარ ანგარიშს მანამდე ადასტურებს, სანამ რამე გადაადგილდება, ამიტომ არასწორი ანგარიში წინასწარ ვლინდება და დამსაქმებელი მას მაშინვე ხედავს. ბანკები კლიენტებს კვლავ საკუთარ ბალანსზე ურიცხავენ.',
    'Each institution works from its own records and passes the case on by paper or message. Every hand-off adds a wait, a repeated check and a chance of error.':
      'ყოველი ინსტიტუცია საკუთარი ჩანაწერებით მუშაობს და საქმეს ქაღალდით ან შეტყობინებით გადასცემს. ყოველი გადაცემა ლოდინს, განმეორებით შემოწმებასა და შეცდომის შანსს ამატებს.',
    'Eligible holder sells BUIDL shares to Circle for USDC. The transfer changes ownership of the shares.':
      'უფლებამოსილი მფლობელი BUIDL წილებს Circle-ს USDC-ზე ყიდის. გადაცემა წილების საკუთრებას ცვლის.',
    'Fiat credit at the relevant anchor is confirmed to AFC before AST starts.': 'შესაბამის ანკერთან ფიატ-ჩარიცხვა AFC-ს AST-ის დაწყებამდე უდასტურდება.',
    'Follow one government bond from confirmed issuance through transfer, coupon and redemption. Both tracks end at maturity.':
      'მიჰყევით ერთ სახელმწიფო ობლიგაციას დადასტურებული გამოშვებიდან გადაცემის, კუპონისა და გამოსყიდვის გავლით. ორივე მარშრუტი დაფარვის ვადაზე სრულდება.',
    'Following AST completion AFC directs the agreed payout in the invoice currency.': 'AST-ის დასრულების შემდეგ AFC შეთანხმებულ გაცემას ინვოისის ვალუტით მიმართავს.',
    'Following fiat anchor account credit, the anchor signals AFC. The approved request alone cannot trigger issuance.':
      'ფიატ-ანკერის ანგარიშზე ჩარიცხვის შემდეგ ანკერი AFC-ს სიგნალს უგზავნის. მხოლოდ დამტკიცებული მოთხოვნა გამოშვებას ვერ იწყებს.',
    'Funds move down the chain.': 'სახსრები ჯაჭვით მოძრაობს.',
    'Funds move down the chain. Correspondent 1 takes its fee.': 'სახსრები ჯაჭვით მოძრაობს. კორესპონდენტი 1 თავის საკომისიოს იღებს.',
    'Funds travel hop by hop. Each intermediary holds them, screens the payment again and adds a fee, and the sender learns the outcome only when an acknowledgement travels all the way back.':
      'სახსრები ერთი რგოლიდან მეორეზე გადადის. ყოველი შუამავალი მათ ბლოკავს, გადახდას ხელახლა ამოწმებს და საკომისიოს ამატებს, გამგზავნი კი შედეგს მხოლოდ მაშინ იგებს, როცა დადასტურება მთელ გზას უკან გაივლის.',
    'Helvetia is a pilot. Exit to a conventional balance and the onward bank payment are modelled subject to the operator\'s rules. No AFC access to wholesale CBDC is assumed.':
      'Helvetia პილოტია. ჩვეულებრივ ნაშთზე გასვლა და შემდგომი საბანკო გადახდა ოპერატორის წესების გათვალისწინებითაა მოდელირებული. AFC-ის წვდომა საბითუმო CBDC-ზე არ იგულისხმება.',
    'In this proposed reverse route AFC requests AST issuance against the confirmed asset and receives the completion signal.':
      'ამ შემოთავაზებულ საპირისპირო მარშრუტში AFC დადასტურებული აქტივის საფუძველზე AST-ისგან გამოშვებას ითხოვს და დასრულების სიგნალს იღებს.',
    'KYC tier 1: full name, date of birth and a photo of the ID document, matched to a selfie.':
      'KYC დონე 1: სრული სახელი, დაბადების თარიღი და პირადობის დოკუმენტის ფოტო, სელფისთან შედარებით.',
    'On that confirmation, AFC starts AST with the transaction amount, data and terms.': 'ამ დადასტურებით AFC იწყებს AST-ს ტრანზაქციის თანხით, მონაცემებითა და პირობებით.',
    'Ondo confirms the OUSG allocation. Until then the portfolio change is incomplete, even if the cash arrived.':
      'Ondo OUSG-ის განაწილებას ადასტურებს. მანამდე პორტფელის ცვლილება დაუსრულებელია, თუნდაც ფული მოსული იყოს.',
    'Ondo documented a specific USD redemption to Singapore. The extension to GEL and the AFC arrangements are modelled.':
      'Ondo-მ სინგაპურში კონკრეტული USD გამოსყიდვა დაადოკუმენტა. GEL-ზე გავრცელება და AFC-ის შეთანხმებები მოდელირებულია.',
    'Ondo receives funds and applies its subscription terms. A failed subscription leaves a cash position.':
      'Ondo სახსრებს იღებს და გამოწერის პირობებს იყენებს. წარუმატებელი გამოწერა ფულად პოზიციას ტოვებს.',
    'One bank requests JPY against surplus GBP. A second bank requests GBP against JPY.':
      'ერთი ბანკი ჭარბი GBP-ის სანაცვლოდ JPY-ს ითხოვს. მეორე ბანკი JPY-ის სანაცვლოდ GBP-ს ითხოვს.',
    'One combined confirmation: contract terms, accounts, liquidity and FX quote, each attested by its owner.':
      'ერთი გაერთიანებული დადასტურება: ხელშეკრულების პირობები, ანგარიშები, ლიკვიდობა და სავალუტო კოტირება — თითოეული მისი მფლობელის მიერ დადასტურებული.',
    'One payment, two routes. First the correspondent chain banks use today, then the same institutions connected through the AFC protocol layer.':
      'ერთი გადახდა, ორი მარშრუტი. ჯერ კორესპონდენტული ჯაჭვი, რომელსაც ბანკები დღეს იყენებენ, შემდეგ იგივე ინსტიტუციები, დაკავშირებული AFC პროტოკოლის ფენით.',
    'Only credited fiat funding confirmed to AFC starts AST. After AST completion AFC instructs the agreed payout.':
      'AST-ს მხოლოდ AFC-სთვის დადასტურებული ჩარიცხული ფიატ-დაფინანსება იწყებს. AST-ის დასრულების შემდეგ AFC შეთანხმებულ გაცემას ავალებს.',
    'Paper documents go to a notary: valuation report, title deeds, corporate approvals.':
      'ქაღალდის დოკუმენტები ნოტარიუსთან მიდის: შეფასების ანგარიში, საკუთრების დოკუმენტები, კორპორაციული თანხმობები.',
    'PoT confirms the valuation was provided. NodeChain records the creation of the asset token.':
      'PoT ადასტურებს, რომ შეფასება წარდგენილია. NodeChain აქტივის ტოკენის შექმნას აღრიცხავს.',
    'Principal is repaid at maturity. The register records redemption and closes the position.':
      'ძირითადი თანხა დაფარვის ვადაზე იფარება. რეესტრი გამოსყიდვას აღრიცხავს და პოზიციას ხურავს.',
    'Proof of Transaction: NodeChain (AST) records the verified execution. The AST fee is settled post-factum under the Canon.':
      'Proof of Transaction: NodeChain (AST) გადამოწმებულ შესრულებას აღრიცხავს. AST-ის საკომისიო კანონის მიხედვით, post-factum სწორდება.',
    'Proof of transaction goes to NodeChain (AST). No token exists before this point.': 'ტრანზაქციის დადასტურება NodeChain-ში (AST) მიდის. ამ მომენტამდე ტოკენი არ არსებობს.',
    'Proof of transaction reaches NodeChain (AST).': 'ტრანზაქციის დადასტურება NodeChain-ს (AST) აღწევს.',
    'Public buyer verifies the signed acceptance, supplier and EUR invoice amount.': 'საჯარო შემსყიდველი ამოწმებს ხელმოწერილ მიღებას, მომწოდებელსა და EUR ინვოისის თანხას.',
    'Reference: Hong Kong’s HKD 800 million tokenised government green bond. HKMA documents issuance, settlement, coupon and redemption. The AST route is an illustrative design and assumes authorised access to issuer and registry confirmations.':
      'მითითება: ჰონგ-კონგის 800 მილიონი HKD-ის ტოკენიზებული სახელმწიფო მწვანე ობლიგაცია. HKMA ადოკუმენტირებს გამოშვებას, ანგარიშსწორებას, კუპონსა და გამოსყიდვას. AST მარშრუტი საილუსტრაციო დიზაინია და ემიტენტისა და რეესტრის დადასტურებებზე ავტორიზებულ წვდომას გულისხმობს.',
    'Registration: e-mail, phone, password and a two-factor code. The account exists but cannot buy yet.':
      'რეგისტრაცია: ელფოსტა, ტელეფონი, პაროლი და ორფაქტორიანი კოდი. ანგარიში არსებობს, მაგრამ ყიდვა ჯერ არ შეუძლია.',
    'Sanctions and PEP screening of the sender. Each check is run again at every new tier.':
      'გამგზავნის სანქციური და PEP შემოწმება. ყოველი შემოწმება ყოველ ახალ დონეზე თავიდან სრულდება.',
    'Settled. No intermediary holds and no acknowledgement wave. Each institution checked once, at the same time, and NodeChain holds the proof.':
      'გასწორდა. არც შუამავლების დაბლოკვები და არც დადასტურებების ტალღა. ყოველმა ინსტიტუციამ ერთხელ, ერთდროულად შეამოწმა, დადასტურებას კი NodeChain ინახავს.',
    'Settled. The payment waited on each institution in turn, and every hop added a message and a hold.':
      'გასწორდა. გადახდა რიგრიგობით ელოდა ყოველ ინსტიტუციას, ყოველმა რგოლმა კი შეტყობინება და დაბლოკვა დაამატა.',
    'Settled. Three institutions held the same funds for most of the route, and every hop added a message, a check and a fee.':
      'გასწორდა. მარშრუტის უდიდეს ნაწილში ერთსა და იმავე სახსრებს სამი ინსტიტუცია ფლობდა, ყოველმა რგოლმა კი შეტყობინება, შემოწმება და საკომისიო დაამატა.',
    'Settlement is scheduled. The card amount reaches the exchange’s bank later, often a day or more.':
      'ანგარიშსწორება დაგეგმილია. ბარათის თანხა ბირჟის ბანკს მოგვიანებით აღწევს, ხშირად დღის ან მეტის შემდეგ.',
    'Swift reports network-wide distributions. The sequence illustrates a corridor and assumes an authorised payout arrangement.':
      'Swift მთელი ქსელის განაწილებებს აქვეყნებს. თანმიმდევრობა ერთ დერეფანს ასახავს და გაცემის ავტორიზებულ შეთანხმებას გულისხმობს.',
    'The AST fee is charged in ArosCoin under the Canon formula (amount × fee rate).': 'AST-ის საკომისიო ArosCoin-ით, კანონის ფორმულით (თანხა × საკომისიოს განაკვეთი) ირიცხება.',
    'The Circle exit is a secondary sale. Ondo decides eligibility and issuance. The combined route is illustrative.':
      'Circle-ით გასვლა მეორადი გაყიდვაა. უფლებამოსილებასა და გამოშვებას Ondo წყვეტს. გაერთიანებული მარშრუტი საილუსტრაციოა.',
    'The EU facility illustrates conditional approval. The payment corridor and receiving currency are illustrative.':
      'ევროკავშირის მექანიზმი პირობით დამტკიცებას ასახავს. საგადახდო დერეფანი და მიმღები ვალუტა საილუსტრაციოა.',
    'The IBRD digital CHF issue is documented. Foreign funding, participant access and AFC settlement arrangements are illustrative.':
      'IBRD-ის ციფრული CHF გამოშვება დოკუმენტირებულია. უცხოური დაფინანსება, მონაწილეთა წვდომა და AFC-ის ანგარიშსწორების შეთანხმებები საილუსტრაციოა.',
    'The World Bank Disbursement Handbook documents direct payments to contractors at a borrower’s request. This fictional currency corridor illustrates that purchasing need. Participation, permissions, rates and costs require actual agreements.':
      'მსოფლიო ბანკის გადარიცხვების სახელმძღვანელო მსესხებლის მოთხოვნით კონტრაქტორებზე პირდაპირ გადახდებს აღწერს. ეს გამოგონილი სავალუტო დერეფანი ამ შესყიდვის საჭიროებას ასახავს. მონაწილეობას, ნებართვებს, კურსებსა და ხარჯებს რეალური შეთანხმებები სჭირდება.',
    'The account bank books the incoming dollars. A wire reference alone does not complete this mandate.':
      'ანგარიშის ბანკი შემოსულ დოლარებს ატარებს. მხოლოდ გადარიცხვის რეფერენსი ამ მანდატს ვერ ასრულებს.',
    'The account bank confirms the GEL credit and the investor reconciles it to the redemption.':
      'ანგარიშის ბანკი GEL ჩარიცხვას ადასტურებს, ინვესტორი კი მას გამოსყიდვასთან აჯერებს.',
    'The account credit is confirmed to AFC.': 'ანგარიშზე ჩარიცხვა AFC-ს უდასტურდება.',
    'The acknowledgement reaches Correspondent 1. Its hold is released.': 'დადასტურება კორესპონდენტ 1-ს აღწევს. მისი დაბლოკვა იხსნება.',
    'The authorised bank confirms the GEL deposit. The fund retains control over its share register.':
      'ავტორიზებული ბანკი GEL დეპოზიტს ადასტურებს. ფონდი წილების რეესტრზე კონტროლს ინარჩუნებს.',
    'The authorised fiat payout is executed and the account bank confirms USD credit. Participants receive their own results.':
      'ავტორიზებული ფიატ-გაცემა სრულდება და ანგარიშის ბანკი USD ჩარიცხვას ადასტურებს. მონაწილეები საკუთარ შედეგებს იღებენ.',
    'The authorised holder requests redemption. The fund applies its terms and confirms the proceeds.':
      'ავტორიზებული მფლობელი გამოსყიდვას ითხოვს. ფონდი თავის პირობებს იყენებს და შემოსავალს ადასტურებს.',
    'The authorised institution approves a CHF funding mandate to AFC. Fiat account credit is confirmed before AST issuance.':
      'ავტორიზებული ინსტიტუცია AFC-სთვის CHF დაფინანსების მანდატს ამტკიცებს. ფიატ-ანგარიშზე ჩარიცხვა AST-ის გამოშვებამდე დასტურდება.',
    'The authorised institution verifies amount and beneficiary and submits its approved mandate to AFC.':
      'ავტორიზებული ინსტიტუცია ამოწმებს თანხასა და ბენეფიციარს და დამტკიცებულ მანდატს AFC-ს წარუდგენს.',
    'The authorised institution verifies the supplier’s bank instructions and approves payment.':
      'ავტორიზებული ინსტიტუცია მომწოდებლის საბანკო ინსტრუქციებს ამოწმებს და გადახდას ამტკიცებს.',
    'The authorised issuer records the resulting OUSG position at the approved address.': 'ავტორიზებული ემიტენტი მიღებულ OUSG პოზიციას დამტკიცებულ მისამართზე აღრიცხავს.',
    'The authorised register records the institutional holder’s position.': 'ავტორიზებული რეესტრი ინსტიტუციური მფლობელის პოზიციას აღრიცხავს.',
    'The authorised sale facility executes the sale. Its receipt establishes the available proceeds.':
      'ავტორიზებული გაყიდვის სერვისი გაყიდვას ასრულებს. მისი ქვითარი ხელმისაწვდომ შემოსავალს ადგენს.',
    'The bank approves a request for the required JPY balance and specifies its settlement deadline to AFC.':
      'ბანკი საჭირო JPY ნაშთის მოთხოვნას ამტკიცებს და AFC-ს ანგარიშსწორების ბოლო ვადას უთითებს.',
    'The bank approves delivery of conventional CHF and sends the payment request to AFC.': 'ბანკი ჩვეულებრივი CHF-ის მიწოდებას ამტკიცებს და საგადახდო მოთხოვნას AFC-ს უგზავნის.',
    'The bank approves its client\'s withdrawal mandate and sends it only to AFC.': 'ბანკი კლიენტის გატანის მანდატს ამტკიცებს და მხოლოდ AFC-ს უგზავნის.',
    'The bank checks the card: one-time code (3-D Secure), available balance and fraud score.':
      'ბანკი ბარათს ამოწმებს: ერთჯერადი კოდი (3-D Secure), ხელმისაწვდომი ნაშთი და თაღლითობის რისკის ქულა.',
    'The bank checks the customer: identity, login, one-time code, daily limit, sanctions and AML screening.':
      'ბანკი კლიენტს ამოწმებს: იდენტობა, შესვლა, ერთჯერადი კოდი, დღიური ლიმიტი, სანქციური და AML შემოწმება.',
    'The bank compares the JPY posting time with the deadline. Capital saved and timing advantage are unmeasured.':
      'ბანკი JPY-ის გატარების დროს ბოლო ვადას ადარებს. დაზოგილი კაპიტალი და დროითი უპირატესობა გაზომილი არ არის.',
    'The bank initiates the onward CHF payment using its conventional payment arrangements.': 'ბანკი შემდგომ CHF გადახდას ჩვეულებრივი საგადახდო შეთანხმებებით იწყებს.',
    'The bank performs the same checks and submits the approved mandate to AFC.': 'ბანკი იგივე შემოწმებებს ასრულებს და დამტკიცებულ მანდატს AFC-ს წარუდგენს.',
    'The bank verifies available JPY against the local deadline. The margin payment is still outstanding.':
      'ბანკი ხელმისაწვდომ JPY-ს ადგილობრივ ბოლო ვადასთან ამოწმებს. მარჟის გადახდა ჯერ კიდევ შესასრულებელია.',
    'The beneficiary bank confirms the CHF deposit. Whether AFC adds value on this corridor requires measurement.':
      'ბენეფიციარის ბანკი CHF დეპოზიტს ადასტურებს. მატებს თუ არა AFC ამ დერეფანში ღირებულებას, გაზომვას საჭიროებს.',
    'The buyer matches the bank confirmation against the invoice and contract milestone.': 'შემსყიდველი საბანკო დადასტურებას ინვოისსა და ხელშეკრულების ეტაპს ადარებს.',
    'The card settles with the exchange’s bank, one or more days after the authorisation.': 'ბარათი ბირჟის ბანკთან ავტორიზაციიდან ერთი ან მეტი დღის შემდეგ სწორდება.',
    'The cash settlement provider delivers USD using the agreed banking instructions.': 'ფულადი ანგარიშსწორების პროვაიდერი USD-ს შეთანხმებული საბანკო ინსტრუქციებით აწვდის.',
    'The client’s funds are released.': 'კლიენტის სახსრები განიბლოკა.',
    'The common correspondent checks both balances, the FX exposure and remaining time.': 'საერთო კორესპონდენტი ამოწმებს ორივე ნაშთს, სავალუტო რისკსა და დარჩენილ დროს.',
    'The correspondent releases its hold.': 'კორესპონდენტი დაბლოკვას ხსნის.',
    'The correspondent reserves liquidity. Two institutions now hold the same amount.': 'კორესპონდენტი ლიკვიდობას ბლოკავს. ახლა ერთსა და იმავე თანხას ორი ინსტიტუცია ფლობს.',
    'The correspondent screens the payment and rebalances its own accounts.': 'კორესპონდენტი გადახდას ამოწმებს და საკუთარ ანგარიშებს აბალანსებს.',
    'The custodian confirms the investor\'s position after securities settlement.': 'მეურვე ფასიანი ქაღალდების ანგარიშსწორების შემდეგ ინვესტორის პოზიციას ადასტურებს.',
    'The eligible client moves USD between supported Kinexys and DBS accounts.': 'უფლებამოსილი კლიენტი USD-ს მხარდაჭერილ Kinexys-ისა და DBS-ის ანგარიშებს შორის გადაადგილებს.',
    'The eligible institution redeems USDC with its provider and requests a USD wire to its linked account.':
      'უფლებამოსილი ინსტიტუცია USDC-ს თავის პროვაიდერთან გამოისყიდის და დაკავშირებულ ანგარიშზე USD გადარიცხვას ითხოვს.',
    'The eligible participant handles the same pilot conversion under the operator\'s rules.': 'უფლებამოსილი მონაწილე იმავე საპილოტე კონვერტაციას ოპერატორის წესებით ასრულებს.',
    'The eligible participant settles the bond purchase under the venue rules.': 'უფლებამოსილი მონაწილე ობლიგაციის შესყიდვას სავაჭრო პლატფორმის წესებით ასწორებს.',
    'The eligible participant uses the permitted central-bank procedure and reconciles the conventional CHF balance.':
      'უფლებამოსილი მონაწილე ცენტრალური ბანკის ნებადართულ პროცედურას იყენებს და ჩვეულებრივ CHF ნაშთს აჯერებს.',
    'The exchange signs the transfer from its own hot wallet and broadcasts it.': 'ბირჟა გადაცემას საკუთარი ცხელი საფულიდან ხელს აწერს და ქსელში აგზავნის.',
    'The executing bank quotes the USD funding required to deliver the invoiced EUR amount.': 'შემსრულებელი ბანკი ინვოისის EUR თანხის მისაწოდებლად საჭირო USD დაფინანსებას აკოტირებს.',
    'The executing institution releases funds by the agreed banking route.': 'შემსრულებელი ინსტიტუცია სახსრებს შეთანხმებული საბანკო მარშრუტით გასცემს.',
    'The fiat anchor confirms actual funding to AFC. AST completes on those terms before AFC directs the GEL payout.':
      'ფიატ-ანკერი AFC-ს ფაქტობრივ დაფინანსებას უდასტურებს. AST ამ პირობებით სრულდება, სანამ AFC GEL გაცემას მიმართავს.',
    'The fiat credit triggers AST through AFC. AST completion returns to AFC before the crypto anchor is instructed.':
      'ფიატ-ჩარიცხვა AFC-ის მეშვეობით AST-ს იწყებს. AST-ის დასრულება AFC-ს უბრუნდება, სანამ კრიპტოანკერი ინსტრუქციას მიიღებს.',
    'The fiat credit was confirmed to AFC. AST completed issuance and signalled AFC. Following the crypto-anchor instruction and wallet conversion':
      'ფიატ-ჩარიცხვა AFC-ს დაუდასტურდა. AST-მა გამოშვება დაასრულა და AFC-ს სიგნალი გაუგზავნა. კრიპტოანკერის ინსტრუქციისა და საფულის კონვერტაციის შემდეგ',
    'The fund processes the redemption through its own interface and determines the payable proceeds.':
      'ფონდი გამოსყიდვას საკუთარი ინტერფეისით ამუშავებს და გასაცემ შემოსავალს ადგენს.',
    'The funding authority authorises that tranche and provides the receiving treasury account details.':
      'დამფინანსებელი ორგანო ამ ტრანშს ავტორიზებას უკეთებს და მიმღები ხაზინის ანგარიშის რეკვიზიტებს აწვდის.',
    'The gateway delivers the request to AFC, first.': 'კარიბჭე მოთხოვნას პირველ რიგში AFC-ს აწვდის.',
    'The guarantee is real, but the proof is paper. Documents are couriered and examined twice, so the importer’s funds stay blocked for as long as the paper takes.':
      'გარანტია რეალურია, მაგრამ დადასტურება ქაღალდია. დოკუმენტები კურიერით იგზავნება და ორჯერ მოწმდება, ამიტომ იმპორტიორის სახსრები იმდენ ხანს რჩება დაბლოკილი, რამდენ ხანსაც ქაღალდს სჭირდება.',
    'The institution submits one digital package with a qualified electronic signature (QES).': 'ინსტიტუცია ერთ ციფრულ პაკეტს კვალიფიციური ელექტრონული ხელმოწერით (QES) წარადგენს.',
    'The investor appears and pays into the notary’s escrow account.': 'ინვესტორი ჩნდება და ნოტარიუსის ესქროუ ანგარიშზე იხდის.',
    'The investor pays into the notary’s escrow account.': 'ინვესტორი ნოტარიუსის ესქროუ ანგარიშზე იხდის.',
    'The investor receives a paper certificate. Every later transfer repeats this route.': 'ინვესტორი ქაღალდის სერტიფიკატს იღებს. ყოველი შემდგომი გადაცემა ამ მარშრუტს იმეორებს.',
    'The investor receives an allocation and settlement instructions from the authorised participants.': 'ინვესტორი ავტორიზებული მონაწილეებისგან განაწილებასა და ანგარიშსწორების ინსტრუქციებს იღებს.',
    'The investor\'s bank converts available USD at the agreed USD/GEL quote.': 'ინვესტორის ბანკი ხელმისაწვდომ USD-ს შეთანხმებული USD/GEL კოტირებით აკონვერტირებს.',
    'The investor\'s bank converts available currency to CHF and funds the designated participant account.':
      'ინვესტორის ბანკი ხელმისაწვდომ ვალუტას CHF-ში აკონვერტირებს და დანიშნული მონაწილის ანგარიშს აფინანსებს.',
    'The issuer establishes the bond terms, nominal amount and maturity.': 'ემიტენტი ადგენს ობლიგაციის პირობებს, ნომინალურ თანხასა და დაფარვის ვადას.',
    'The issuer provides evidence of the institutional bond, its terms, valuation and authoritative record.':
      'ემიტენტი წარადგენს ინსტიტუციური ობლიგაციის, მისი პირობების, შეფასებისა და ოფიციალური ჩანაწერის მტკიცებულებას.',
    'The ledger credits the sender’s account with': 'რეესტრი გამგზავნის ანგარიშზე რიცხავს:',
    'The liquidity provider quotes its price for the order at this moment. The exchange accepts the quote.':
      'ლიკვიდობის პროვაიდერი შეკვეთისთვის ამ მომენტის ფასს აკოტირებს. ბირჟა კოტირებას იღებს.',
    'The manager approves exit and subscription terms and submits the combined mandate to AFC.': 'მენეჯერი გასვლისა და გამოწერის პირობებს ამტკიცებს და გაერთიანებულ მანდატს AFC-ს წარუდგენს.',
    'The manager identifies the received USDC and arranges delivery on the subscription network.': 'მენეჯერი მიღებულ USDC-ს იდენტიფიცირებს და გამოწერის ქსელზე მიწოდებას აწყობს.',
    'The manager verifies redemption eligibility and approves delivery of the proceeds into the specified GEL account.':
      'მენეჯერი გამოსყიდვის უფლებამოსილებას ამოწმებს და შემოსავლის მითითებულ GEL ანგარიშზე მიწოდებას ამტკიცებს.',
    'The message, now carrying two stamps, moves on to Correspondent 2.': 'შეტყობინება, უკვე ორი შტამპით, კორესპონდენტ 2-თან გადადის.',
    'The money sits in escrow until the registry confirms the new title.': 'ფული ესქროუში რჩება, სანამ რეესტრი ახალ საკუთრებას არ დაადასტურებს.',
    'The network fee and the exchange’s withdrawal fee come out of the balance.': 'ქსელის საკომისიო და ბირჟის გატანის საკომისიო ნაშთიდან იქვითება.',
    'The notary drafts the deed of transfer.': 'ნოტარიუსი გადაცემის აქტს ადგენს.',
    'The notary files the deed with the title registry.': 'ნოტარიუსი აქტს საკუთრების რეესტრში წარადგენს.',
    'The notary verifies identities and authority (violet) and checks the documents against each other (blue).':
      'ნოტარიუსი ამოწმებს იდენტობებსა და უფლებამოსილებას (იისფერი) და დოკუმენტებს ერთმანეთს ადარებს (ლურჯი).',
    'The originating bank approves the request for SGD delivery and submits it to AFC.': 'ინიციატორი ბანკი SGD მიწოდების მოთხოვნას ამტკიცებს და AFC-ს წარუდგენს.',
    'The owner receives the purchase price.': 'მესაკუთრე ნასყიდობის ფასს იღებს.',
    'The paid order goes to the liquidity desk: buy crypto for the sender.': 'გადახდილი შეკვეთა ლიკვიდობის დესკზე მიდის: გამგზავნისთვის კრიპტოს ყიდვა.',
    'The participant verifies eligibility and obtains instructions for converting its pilot balance to conventional funds.':
      'მონაწილე უფლებამოსილებას ამოწმებს და საპილოტე ნაშთის ჩვეულებრივ სახსრებად კონვერტაციის ინსტრუქციებს იღებს.',
    'The paying agent confirms the coupon event. AST links that event to the serviced asset and the relevant position.':
      'საგადახდო აგენტი კუპონის მოვლენას ადასტურებს. AST ამ მოვლენას მომსახურე აქტივსა და შესაბამის პოზიციას უკავშირებს.',
    'The paying agent uses the applicable record date and confirms the coupon payment.': 'საგადახდო აგენტი შესაბამის აღრიცხვის თარიღს იყენებს და კუპონის გადახდას ადასტურებს.',
    'The paying bank instructs an SGD payment to the third bank using the verified account details.': 'გადამხდელი ბანკი მესამე ბანკზე SGD გადახდას გადამოწმებული რეკვიზიტებით ავალებს.',
    'The payment processor checks the merchant, the fraud rules and the currency. The purchase is authorised, not settled.':
      'საგადახდო პროცესორი ამოწმებს მერჩანტს, თაღლითობის წესებსა და ვალუტას. შესყიდვა ავტორიზებულია, მაგრამ არა გასწორებული.',
    'The payment reaches the beneficiary institution. This event establishes arrival at the bank.': 'გადახდა ბენეფიციარ ინსტიტუციას აღწევს. ეს მოვლენა ბანკში მიღებას ადასტურებს.',
    'The posting is matched to the invoice reference. Arrival time and customer credit time can now be compared.':
      'გატარება ინვოისის რეფერენსს ედარება. ახლა შეიძლება მიღებისა და კლიენტზე ჩარიცხვის დროის შედარება.',
    'The programme authority assesses the agreed milestones and documents the amount eligible for release.':
      'პროგრამის ორგანო შეთანხმებულ ეტაპებს აფასებს და გასაცემად დასაშვებ თანხას ადოკუმენტირებს.',
    'The programme authority verifies the same milestones. Its decision remains the basis of the release.':
      'პროგრამის ორგანო იმავე ეტაპებს ამოწმებს. მისი გადაწყვეტილება გაცემის საფუძვლად რჩება.',
    'The proposed route requires an authorised JPY provider, adequate liquidity and a rate acceptable to the bank.':
      'შემოთავაზებულ მარშრუტს ავტორიზებული JPY პროვაიდერი, საკმარისი ლიკვიდობა და ბანკისთვის მისაღები კურსი სჭირდება.',
    'The purchase order reaches the card and bank rails.': 'შესყიდვის შეკვეთა ბარათისა და საბანკო რელსებს აღწევს.',
    'The receiving bank completes its applicable checks and posts the supplier credit.': 'მიმღები ბანკი შესაბამის შემოწმებებს ასრულებს და მომწოდებელზე ჩარიცხვას ატარებს.',
    'The receiving bank credits the beneficiary deposit. Its liability is distinct from central bank money.':
      'მიმღები ბანკი ბენეფიციარის დეპოზიტზე რიცხავს. მისი ვალდებულება ცენტრალური ბანკის ფულისგან განსხვავდება.',
    'The recipient bank credits the approved supplier.': 'მიმღები ბანკი დამტკიცებულ მომწოდებელს ურიცხავს.',
    'The recipient details are on file. The withdrawal is accepted.': 'მიმღების მონაცემები შენახულია. გატანა მიღებულია.',
    'The registry checks title history, encumbrances and fees. Queues are measured in days or weeks.':
      'რეესტრი ამოწმებს საკუთრების ისტორიას, დატვირთვებსა და მოსაკრებლებს. რიგები დღეებით ან კვირებით იზომება.',
    'The registry records the new co-owner.': 'რეესტრი ახალ თანამესაკუთრეს აღრიცხავს.',
    'The request and the funds reach the AFC gateway together.': 'მოთხოვნა და სახსრები AFC კარიბჭეს ერთად აღწევს.',
    'The same acceptance and supplier checks are complete. The institution submits the EUR payment request only to AFC.':
      'მიღებისა და მომწოდებლის იგივე შემოწმებები დასრულებულია. ინსტიტუცია EUR საგადახდო მოთხოვნას მხოლოდ AFC-ს წარუდგენს.',
    'The same allocation and settlement instructions define how much CHF is required and by when.':
      'იგივე განაწილება და ანგარიშსწორების ინსტრუქციები განსაზღვრავს, რამდენი CHF არის საჭირო და რა ვადაში.',
    'The sender is told the transfer is complete. From here only the recipient controls the wallet.':
      'გამგზავნს ეცნობება, რომ გადაცემა დასრულდა. ამიერიდან საფულეს მხოლოდ მიმღები აკონტროლებს.',
    'The sender leaves the bank and opens the exchange app.': 'გამგზავნი ბანკს ტოვებს და ბირჟის აპს ხსნის.',
    'The sending bank approves the invoice payment and validates the beneficiary instructions.': 'გამგზავნი ბანკი ინვოისის გადახდას ამტკიცებს და ბენეფიციარის ინსტრუქციებს ამოწმებს.',
    'The supplier bank confirms the credited amount and invoice reference. This is the same end point as Today.':
      'მომწოდებლის ბანკი ჩარიცხულ თანხასა და ინვოისის რეფერენსს ადასტურებს. ეს იგივე საბოლოო წერტილია, რაც „დღეს“.',
    'The supplier receives the invoiced EUR amount. The proposed buyer-facing receipt links the credit to the invoice. Internal routing is not visible to the buyer.':
      'მომწოდებელი ინვოისის EUR თანხას იღებს. შემსყიდველისთვის შემოთავაზებული ქვითარი ჩარიცხვას ინვოისს უკავშირებს. შიდა მარშრუტიზაცია შემსყიდველისთვის არ ჩანს.',
    'The third bank confirms the local account credit. Neither a USD transfer nor an FX quote closes this request.':
      'მესამე ბანკი ადგილობრივ ანგარიშზე ჩარიცხვას ადასტურებს. ამ მოთხოვნას ვერც USD გადარიცხვა ხურავს და ვერც სავალუტო კოტირება.',
    'The third bank posts the SGD credit to the treasury account.': 'მესამე ბანკი SGD ჩარიცხვას ხაზინის ანგარიშზე ატარებს.',
    'The title registry receives a mark that the asset is tokenized. From now on, changes pass through AST.':
      'საკუთრების რეესტრი იღებს აღნიშვნას, რომ აქტივი ტოკენიზებულია. ამიერიდან ცვლილებები AST-ის გავლით ხდება.',
    'The treasury agrees a USD/SGD quote with its executing bank and approves the conversion.': 'ხაზინა შემსრულებელ ბანკთან USD/SGD კოტირებას ათანხმებს და კონვერტაციას ამტკიცებს.',
    'The treasury instructs a supported USDC transfer to the destination network through CCIP.': 'ხაზინა მხარდაჭერილ USDC გადაცემას დანიშნულების ქსელზე CCIP-ის მეშვეობით ავალებს.',
    'The treasury matches actual credit to the authorised tranche. Subsequent spending requires separate evidence.':
      'ხაზინა ფაქტობრივ ჩარიცხვას ავტორიზებულ ტრანშს ადარებს. შემდგომ ხარჯვას ცალკე მტკიცებულება სჭირდება.',
    'The treasury reconciles its account credit against the tranche authorisation.': 'ხაზინა ანგარიშზე ჩარიცხვას ტრანშის ავტორიზაციასთან აჯერებს.',
    'The venue settles the purchase and the custodian confirms the same bond position. The issuer controls the issue.':
      'სავაჭრო პლატფორმა შესყიდვას ასწორებს, მეურვე კი იმავე ობლიგაციის პოზიციას ადასტურებს. გამოშვებას ემიტენტი აკონტროლებს.',
    'The withdrawal request reaches the withdrawal service.': 'გატანის მოთხოვნა გატანის სერვისს აღწევს.',
    'Tier 1 is approved, with a low purchase limit. The purchase is above it.': 'დონე 1 დამტკიცებულია დაბალი შესყიდვის ლიმიტით. შესყიდვა მას აღემატება.',
    'Tier 2 is approved. The purchase limit now covers': 'დონე 2 დამტკიცებულია. შესყიდვის ლიმიტი ახლა ფარავს:',
    'Tier 2 review: proof of address and source of funds are read. This can take hours or days.':
      'დონე 2-ის განხილვა: მოწმდება მისამართისა და სახსრების წყაროს დადასტურება. ამას შეიძლება საათები ან დღეები დასჭირდეს.',
    'Travel rule: the exchange needs the recipient’s name and address. If the sender does not know them, the withdrawal stops here.':
      'Travel rule: ბირჟას მიმღების სახელი და მისამართი სჭირდება. თუ გამგზავნმა ისინი არ იცის, გატანა აქ ჩერდება.',
    'Treasury needs JPY in Tokyo against available GBP in London before its margin payment deadline.':
      'ხაზინას ტოკიოში JPY სჭირდება ლონდონში ხელმისაწვდომი GBP-ის სანაცვლოდ, მარჟის გადახდის ბოლო ვადამდე.',
    'Two different currencies, no dollar on the route. Today the payment passes through correspondents. With AFC, one process settles it in seconds.':
      'ორი სხვადასხვა ვალუტა, მარშრუტზე დოლარის გარეშე. დღეს გადახდა კორესპონდენტების გავლით მიდის. AFC-ით მას ერთი პროცესი წამებში ასწორებს.',
    'Two-factor code and an e-mail confirmation for the new address. A cooling-off period may apply.':
      'ორფაქტორიანი კოდი და ელფოსტით დადასტურება ახალი მისამართისთვის. შეიძლება მოქმედებდეს მოფიქრების პერიოდი.',
    'USD pays the liquidity provider from the exchange’s inventory.': 'USD ლიკვიდობის პროვაიდერს ბირჟის მარაგიდან უხდის.',
    'Under the proposed arrangement AFC coordinates delivery of the confirmed proceeds using an authorised network route.':
      'შემოთავაზებული შეთანხმებით AFC დადასტურებული შემოსავლის მიწოდებას ავტორიზებული ქსელური მარშრუტით კოორდინაციას უწევს.',
    'Validators add the transfer to a block and check it against the ledger.': 'ვალიდატორები გადაცემას ბლოკში ამატებენ და რეესტრთან ამოწმებენ.',
    'With the extract in hand, the notary releases the escrow.': 'ამონაწერის მიღების შემდეგ ნოტარიუსი ესქროუს ათავისუფლებს.',

    // fragments glued to names and amounts by the code
    'The acknowledgement reaches': 'დადასტურება აღწევს:',
    'The app shows the': 'აპი აჩვენებს:',
    'The card rails ask': 'ბარათის რელსები ეკითხება:',
    'The exchange buys': 'ბირჟა ყიდულობს:',
    'The message reaches': 'შეტყობინება აღწევს:',
    'The owner holds a signed institutional valuation': 'მესაკუთრე ფლობს ხელმოწერილ ინსტიტუციურ შეფასებას',
    'The owner holds the same signed institutional valuation': 'მესაკუთრე ფლობს იმავე ხელმოწერილ ინსტიტუციურ შეფასებას',
    'The sender asks to withdraw': 'გამგზავნი ითხოვს გატანას:',
    'The sender wants to deliver': 'გამგზავნს სურს მიაწოდოს',
    'The sender’s balance shows': 'გამგზავნის ნაშთი აჩვენებს:',
    'The transfer reaches': 'გადაცემა აღწევს:',
    'and belong to the owner.': 'და მესაკუთრეს ეკუთვნის.',
    'approves a card payment to a crypto exchange. It cannot send crypto to the wallet.': 'ამტკიცებს ბარათით გადახდას კრიპტობირჟაზე. მას საფულეზე კრიპტოს გაგზავნა არ შეუძლია.',
    'arrives in the recipient’s wallet.': 'მიმღების საფულეში შედის.',
    'at its quoted rate.': 'მისი კოტირებული კურსით.',
    'at the applicable rate.': 'შესაბამისი კურსით.',
    'balance to the sender.': 'ნაშთს გამგზავნს.',
    'checks the beneficiary. The funds are not credited yet.': 'ბენეფიციარს ამოწმებს. სახსრები ჯერ არ ჩარიცხულა.',
    'comes back to the exchange. It is recorded in the custody ledger.': 'ბირჟას უბრუნდება. ის მეურვეობის რეესტრში აღირიცხება.',
    'completes its own KYC/AML and sanctions screening before it calls AFC. Compliance stays with the initiating institution.':
      'AFC-ის გამოძახებამდე საკუთარ KYC/AML და სანქციურ შემოწმებას ასრულებს. შესაბამისობა ინიციატორ ინსტიტუციასთან რჩება.',
    'confirms the authorisation to the card rails.': 'ბარათის რელსებს ავტორიზაციას უდასტურებს.',
    'credit is confirmed. The transaction is real.': 'ჩარიცხვა დადასტურებულია. ტრანზაქცია რეალურია.',
    'credits the beneficiary, net of its lifting fee.': 'ბენეფიციარს ურიცხავს, თავისი საკომისიოს გამოკლებით.',
    'credits the beneficiary.': 'ბენეფიციარს ურიცხავს.',
    'credits the beneficiary. AFC never held the funds.': 'ბენეფიციარს ურიცხავს. AFC სახსრებს არასოდეს ფლობდა.',
    'funds are accepted on the fiat anchor’s reserve account for AFC.': 'სახსრები AFC-სთვის ფიატ-ანკერის სარეზერვო ანგარიშზე მიიღება.',
    'holds the client’s funds. They leave circulation but have not moved.': 'კლიენტის სახსრებს ბლოკავს. ისინი ბრუნვიდან გამოდის, მაგრამ არ გადაადგილებულა.',
    'is credited to the fiat anchor’s account.': 'ფიატ-ანკერის ანგარიშზე ირიცხება.',
    'is credited to': 'ირიცხება:',
    'leg and checks its reserve.': 'ნაწილს და თავის რეზერვს ამოწმებს.',
    'on its own books.': 'საკუთარ ბალანსზე.',
    'on the card as an authorisation. No money has moved yet.': 'ბარათზე, როგორც ავტორიზაცია. ფული ჯერ არ გადაადგილებულა.',
    'puts the client’s funds on hold. They leave circulation but have not moved anywhere.': 'კლიენტის სახსრებს ბლოკავს. ისინი ბრუნვიდან გამოდის, მაგრამ არსად გადაადგილებულა.',
    'receives a payment order': 'იღებს საგადახდო დავალებას',
    'receives the order and checks the customer before it moves any money.': 'იღებს დავალებას და ფულის გადაადგილებამდე კლიენტს ამოწმებს.',
    'receives the order': 'იღებს დავალებას',
    'receives the same payment order': 'იღებს იმავე საგადახდო დავალებას',
    'releases the card hold after settlement.': 'ანგარიშსწორების შემდეგ ბარათის დაბლოკვას ხსნის.',
    'request to AFC.': 'მოთხოვნას AFC-ს.',
    'reserve covers the payout.': 'რეზერვი გაცემას ფარავს.',
    'runs two checks in parallel: KYC/AML screening (violet) and the Nostro accounting entry (blue).':
      'პარალელურად ორ შემოწმებას ასრულებს: KYC/AML (იისფერი) და Nostro-ს საბუღალტრო გატარება (ლურჯი).',
    'screens the beneficiary. The funds are still not credited.': 'ბენეფიციარს ამოწმებს. სახსრები ჯერ კიდევ არ ჩარიცხულა.',
    'sends a payment message to the correspondent.': 'კორესპონდენტს საგადახდო შეტყობინებას უგზავნის.',
    'sends an MT103 message. Correspondent 1 appears on the route.': 'MT103 შეტყობინებას აგზავნის. მარშრუტზე კორესპონდენტი 1 ჩნდება.',
    'sends an acknowledgement back down the chain. Correspondent 2 releases its hold.': 'დადასტურებას ჯაჭვით უკან აგზავნის. კორესპონდენტი 2 დაბლოკვას ხსნის.',
    'sends one request': 'ერთ მოთხოვნას აგზავნის',
    'submits the cleared order to AFC as one API call. No message chain, no holds at intermediaries.':
      'შემოწმებულ დავალებას AFC-ს ერთი API გამოძახებით წარუდგენს. შეტყობინებების ჯაჭვისა და შუამავლებთან დაბლოკვების გარეშე.',
    'takes its fee and the FX spread.': 'იღებს თავის საკომისიოს და კურსთაშორის სხვაობას.',
    'the beneficiary’s bank.': 'ბენეფიციარის ბანკი.',
    'to one wallet. A bank cannot pay a crypto wallet directly.': 'ერთ საფულეზე. ბანკს კრიპტოსაფულეზე პირდაპირ გადახდა არ შეუძლია.',
    'to the recipient’s wallet address.': 'მიმღების საფულის მისამართზე.',
    'was credited to': 'ჩაირიცხა:',
    'with its own USD inventory, at its price. The card settles later.': 'საკუთარი USD მარაგით, თავისი ფასით. ბარათი მოგვიანებით სწორდება.',

    // notes and "why" texts (contain semicolons)
    'Architecture illustration only. The requesting institution interacts only with AFC. No participant sees the full internal sequence. AFC holds no funds; the anchors hold their own reserves. The crypto anchor converts only because the request names a crypto asset. Timings are examples, not quotes.':
      'მხოლოდ არქიტექტურის ილუსტრაცია. მომთხოვნი ინსტიტუცია მხოლოდ AFC-სთან ურთიერთობს. სრულ შიდა თანმიმდევრობას არცერთი მონაწილე არ ხედავს. AFC სახსრებს არ ფლობს; ანკერები საკუთარ რეზერვებს ფლობენ. კრიპტოანკერი კონვერტაციას მხოლოდ იმიტომ ასრულებს, რომ მოთხოვნაში კრიპტოაქტივია მითითებული. ვადები მაგალითებია და არა კოტირებები.',
    'ArosCoin is issued 1 = 1 against the confirmed': 'ArosCoin გამოიცემა 1 = 1 დადასტურებულის სანაცვლოდ:',
    'Illustrative model. AFC holds no funds; each institution settles on its own books. AFC is a logical process layer.':
      'საილუსტრაციო მოდელი. AFC სახსრებს არ ფლობს; ყოველი ინსტიტუცია ანგარიშს საკუთარ ბალანსზე ასწორებს. AFC ლოგიკური პროცესის ფენაა.',
    'Illustrative model. Timings, fees and FX rates are examples, not quotes, service levels or performance claims. AFC is a logical process layer: it holds no funds, issues no money and is not a party to settlement; licensed institutions keep their roles, checks and decisions. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ვადები, საკომისიოები და სავალუტო კურსები მაგალითებია და არა კოტირებები, მომსახურების დონეები ან შესრულების მტკიცებები. AFC ლოგიკური პროცესის ფენაა: ის სახსრებს არ ფლობს, ფულს არ გამოსცემს და ანგარიშსწორების მხარე არ არის; ლიცენზირებული ინსტიტუციები თავიანთ როლებს, შემოწმებებსა და გადაწყვეტილებებს ინარჩუნებენ. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model; notarial and registry steps vary by jurisdiction and asset class. AST does not appraise assets: it accepts an already confirmed institutional valuation and mints strictly at that price (AST Canon §5.1–5.2). AST may hold only its own funds, so the investor pays the owner directly (Canon §4.4). The title registry keeps its role and receives a "tokenized" mark (Canon §5.3). Timings are examples, not quotes, service levels or performance claims; registry marking depends on the registry.':
      'საილუსტრაციო მოდელი; სანოტარო და სარეესტრო ნაბიჯები იურისდიქციისა და აქტივის კლასის მიხედვით განსხვავდება. AST აქტივებს არ აფასებს: ის იღებს უკვე დადასტურებულ ინსტიტუციურ შეფასებას და მკაცრად ამ ფასით მინტავს (AST Canon §5.1–5.2). AST-ს მხოლოდ საკუთარი სახსრების ფლობა შეუძლია, ამიტომ ინვესტორი მესაკუთრეს პირდაპირ უხდის (Canon §4.4). საკუთრების რეესტრი თავის როლს ინარჩუნებს და „ტოკენიზებულის“ აღნიშვნას იღებს (Canon §5.3). ვადები მაგალითებია და არა კოტირებები, მომსახურების დონეები ან შესრულების მტკიცებები; რეესტრში აღნიშვნა რეესტრზეა დამოკიდებული.',
    'Its London books debit and credit GBP; its Japan books debit and credit JPY between the two banks.':
      'მისი ლონდონის ბალანსი ორ ბანკს შორის GBP-ს ჩამოწერს და ჩარიცხავს; მისი იაპონიის ბალანსი — JPY-ს.',
    'NodeChain records the transfer of rights. The investor’s token is the record; a resale is one more record.':
      'NodeChain უფლებების გადაცემას აღრიცხავს. ინვესტორის ტოკენი თავად ჩანაწერია; ხელახალი გაყიდვა კიდევ ერთი ჩანაწერია.',
    'Only now AST issues ArosCoin 1 = 1 against the confirmed': 'მხოლოდ ახლა გამოსცემს AST ArosCoin-ს 1 = 1 დადასტურებულის სანაცვლოდ:',
    'PoT verified = 1': 'PoT გადამოწმებულია = 1',
    'The LC terms become one machine-readable contract. When the carrier’s evidence arrives, both banks check it against the terms in one place. Banks keep their roles and their checks; AFC holds no funds and takes no credit risk.':
      'აკრედიტივის პირობები ერთ მანქანურად წაკითხვად ხელშეკრულებად იქცევა. როცა გადამზიდავის მტკიცებულება მოდის, ორივე ბანკი მას პირობებთან ერთ ადგილას ამოწმებს. ბანკები თავიანთ როლებსა და შემოწმებებს ინარჩუნებენ; AFC სახსრებს არ ფლობს და საკრედიტო რისკს არ იღებს.',
    'The owner transfers one token to the investor, who pays the owner directly, outside AST. NodeChain records the transfer of rights; AST holds no third-party funds.':
      'მესაკუთრე ინვესტორს ერთ ტოკენს გადასცემს, ინვესტორი კი მესაკუთრეს პირდაპირ, AST-ის გარეშე უხდის. NodeChain უფლებების გადაცემას აღრიცხავს; AST მესამე პირების სახსრებს არ ფლობს.',
    'The same institutions are connected through the AFC protocol layer. Each checks its own data once, at the same time, and the evidence is recorded. Authority and funds stay with the institutions; AFC coordinates the process and decides nothing.':
      'იგივე ინსტიტუციები AFC პროტოკოლის ფენით არიან დაკავშირებული. თითოეული საკუთარ მონაცემებს ერთხელ, ერთდროულად ამოწმებს და მტკიცებულება აღირიცხება. უფლებამოსილება და სახსრები ინსტიტუციებთან რჩება; AFC პროცესს კოორდინაციას უწევს და არაფერს წყვეტს.',
    'The sender’s bank clears its own compliance checks first. Then AFC runs one pass: every institution confirms its own account and liquidity at the same time. Money still moves on the institutions’ own books; AFC never holds it.':
      'გამგზავნის ბანკი ჯერ საკუთარ შესაბამისობის შემოწმებებს ასრულებს. შემდეგ AFC ერთ გავლას ატარებს: ყოველი ინსტიტუცია ერთდროულად ადასტურებს საკუთარ ანგარიშსა და ლიკვიდობას. ფული კვლავ ინსტიტუციების საკუთარ ბალანსზე მოძრაობს; AFC მას არასოდეს ფლობს.',
    'leg, 1 = 1.': 'ნაწილი, 1 = 1.',
    // 2026-12-06 coverage pass: government topics and revised texts (captions, results, notes)
    'yes': 'დიახ',
    'Food': 'საკვები',
    'none': 'არცერთი',
    'Holds': 'დაბლოკვები',
    '2 days': '2 დღე',
    'Bank 1': 'ბანკი 1',
    'Bank 2': 'ბანკი 2',
    'Bank 3': 'ბანკი 3',
    'Donors': 'დონორები',
    'spread': 'სხვაობა',
    'Topics': 'თემები',
    'Company': 'კომპანია',
    'flagged': 'მონიშნულია',
    'Measure': 'მაჩვენებელი',
    'not yet': 'ჯერ არა',
    'Paid on': 'გადახდის თარიღი',
    'pending': 'მოლოდინში',
    'Regions': 'რეგიონები',
    'Results': 'შედეგები',
    'Clearing': 'კლირინგი',
    'Currency': 'ვალუტა',
    'Importer': 'იმპორტიორი',
    'left out': 'გამოტოვებულია',
    'Region 2': 'რეგიონი 2',
    'Region 3': 'რეგიონი 3',
    'Supplier': 'მომწოდებელი',
    'Tranches': 'ტრანშები',
    'Treasury': 'ხაზინა',
    'Verifier': 'ვერიფიკატორი',
    'Custodian': 'კასტოდიანი',
    'Direction': 'მიმართულება',
    'Duplicate': 'დუბლიკატი',
    'Duty paid': 'ბაჟი გადახდილია',
    'FX spread': 'კურსთაშორისი სხვაობა',
    'MWh saved': 'დაზოგილი MWh',
    'Utilities': 'კომუნალური გადასახადები',
    'Your bank': 'თქვენი ბანკი',
    'Bank / PSP': 'ბანკი / PSP',
    'Debit −€5M': 'დებეტი −€5M',
    'goods held': 'დაყოვნებული საქონელი',
    'Local bank': 'ადგილობრივი ბანკი',
    'Milestones': 'ეტაპები',
    'tariff TBD': 'ტარიფი ჯერ განსაზღვრული არ არის',
    'Tax amount': 'გადასახადის თანხა',
    '$4.8M · old': '$4.8M · ძველი',
    '$600K · old': '$600K · ძველი',
    'Audit trail': 'აუდიტის კვალი',
    'Back office': 'ბექ-ოფისი',
    'by evidence': 'მტკიცებულებით',
    'CBDC anchor': 'CBDC ანკერი',
    'Fee applied': 'საკომისიო დაწესებულია',
    'Full screen': 'სრულ ეკრანზე',
    'Group total': 'ჯგუფის ჯამი',
    'Issued +€5M': 'გაცემულია +€5M',
    'Paying bank': 'გადამხდელი ბანკი',
    'Refund path': 'თანხის დაბრუნების გზა',
    'Relief fund': 'დახმარების ფონდი',
    'Series open': 'სერია ღიაა',
    'Window open': 'ფანჯარა ღიაა',
    'Your agency': 'თქვენი უწყება',
    '$4.8M · idle': '$4.8M · უმოქმედო',
    '1 (one pass)': '1 (ერთი გავლა)',
    'Act accepted': 'აქტი მიღებულია',
    'Audit office': 'აუდიტის სამსახური',
    'Central bank': 'ცენტრალური ბანკი',
    'Donor or IFI': 'დონორი ან საერთაშორისო ფინანსური ინსტიტუტი',
    'First region': 'პირველი რეგიონი',
    'Grant amount': 'გრანტის თანხა',
    'Grocery shop': 'სასურსათო მაღაზია',
    'Lists merged': 'სიები გაერთიანებულია',
    'No entry yet': 'ჩანაწერი ჯერ არ არის',
    'Position age': 'პოზიციის ასაკი',
    'Protocol fee': 'პროტოკოლის საკომისიო',
    'School costs': 'სასკოლო ხარჯები',
    'Tax assessed': 'გადასახადი დარიცხულია',
    'Trade amount': 'ვაჭრობის თანხა',
    'Your holding': 'თქვენი ჰოლდინგი',
    '$600K · short': '$600K · დეფიციტი',
    'Bond currency': 'ობლიგაციის ვალუტა',
    'Duty rate (%)': 'ბაჟის განაკვეთი (%)',
    'Filter topics': 'თემების გაფილტვრა',
    'List compiled': 'სია შედგენილია',
    'Local project': 'ადგილობრივი პროექტი',
    'Order matched': 'ორდერი შეჯერებულია',
    'Orders signed': 'ორდერები ხელმოწერილია',
    'Payment proof': 'გადახდის დადასტურება',
    'Permitted use': 'დაშვებული გამოყენება',
    'Rate per unit': 'განაკვეთი ერთეულზე',
    'What happened': 'რა მოხდა',
    'Where you are': 'სად ხართ',
    'Work measured': 'სამუშაო გაზომილია',
    'Your ministry': 'თქვენი სამინისტრო',
    'Your treasury': 'თქვენი ხაზინა',
    'Bank liability': 'ბანკის ვალდებულება',
    'Batch approved': 'პარტია დამტკიცებულია',
    'Cash-out agent': 'ნაღდი ფულის გამცემი აგენტი',
    'CBDC → Deposit': 'CBDC → დეპოზიტი',
    'Choose a topic': 'აირჩიეთ თემა',
    'Company’s bank': 'კომპანიის ბანკი',
    'Contract value': 'ხელშეკრულების ღირებულება',
    'CSD / registry': 'CSD / რეესტრი',
    'Deposit → CBDC': 'დეპოზიტი → CBDC',
    'Deposit anchor': 'დეპოზიტის ანკერი',
    'Export customs': 'საექსპორტო საბაჟო',
    'Funding amount': 'დაფინანსების თანხა',
    'Funds in place': 'სახსრები ადგილზეა',
    'FX rate quoted': 'კურსი დასახელებულია',
    'Grant currency': 'გრანტის ვალუტა',
    'Impact auditor': 'გავლენის აუდიტორი',
    'Import customs': 'საიმპორტო საბაჟო',
    'Local currency': 'ადგილობრივი ვალუტა',
    'Meters checked': 'მრიცხველები შემოწმებულია',
    'Monthly budget': 'ყოველთვიური ბიუჯეტი',
    'Order allotted': 'ორდერი განაწილებულია',
    'paper, stamped': 'ქაღალდზე, დაბეჭდილი',
    'Printout filed': 'ამონაბეჭდი შენახულია',
    'Return checked': 'დეკლარაცია შემოწმებულია',
    'RTGS · Georgia': 'RTGS · საქართველო',
    'Sent to review': 'გადაგზავნილია გადასახედად',
    'Site inspector': 'ადგილზე ინსპექტორი',
    'State treasury': 'სახელმწიფო ხაზინა',
    't CO2e avoided': 'თავიდან აცილებული t CO2e',
    'Time committed': 'დაკისრებული დრო',
    '$4.8M · 2 d old': '$4.8M · 2 დღის ძველი',
    '$7.2M · 2 d old': '$7.2M · 2 დღის ძველი',
    'Affected region': 'დაზარალებული რეგიონი',
    'Approval signed': 'დამტკიცება ხელმოწერილია',
    'Between 2 and 6': '2-დან 6-მდე',
    'Budget line set': 'საბიუჯეტო მუხლი განსაზღვრულია',
    'Converting bank': 'კონვერტაციის ბანკი',
    'Credit prepared': 'კრედიტი მომზადებულია',
    'Duplicate found': 'დუბლიკატი ნაპოვნია',
    'Households paid': 'გადახდილი შინამეურნეობები',
    'Impact evidence': 'გავლენის მტკიცებულება',
    'Importer’s bank': 'იმპორტიორის ბანკი',
    'Investor’s bank': 'ინვესტორის ბანკი',
    'Local authority': 'ადგილობრივი თვითმმართველობა',
    'Matched by hand': 'ხელით შეჯერებული',
    'Milestones paid': 'გადახდილი ეტაპები',
    'open follow-ups': 'ღია შემდგომი საკითხები',
    'Prefunding rule': 'წინასწარი დაფინანსების წესი',
    'Purchase amount': 'შესყიდვის თანხა',
    'Receipt stamped': 'ქვითარი დაბეჭდილია',
    'Refund decision': 'თანხის დაბრუნების გადაწყვეტილება',
    'Released 2 of 3': 'გაცემულია 2 / 3',
    'Released 3 of 3': 'გაცემულია 3 / 3',
    'Settlement bank': 'ანგარიშსწორების ბანკი',
    'Supplier’s bank': 'მომწოდებლის ბანკი',
    'Taxpayer’s bank': 'გადასახადის გადამხდელის ბანკი',
    'Time goods held': 'საქონლის დაყოვნების დრო',
    'Transfer amount': 'გადარიცხვის თანხა',
    'Account credited': 'ანგარიშზე ჩარიცხულია',
    'Agreement signed': 'შეთანხმება ხელმოწერილია',
    'Cash before bond': 'ნაღდი ფული ობლიგაციამდე',
    'Controller signs': 'კონტროლიორი ხელს აწერს',
    'Exporter paid in': 'ექსპორტიორისთვის გადახდის ვალუტა',
    'Foreign investor': 'უცხოელი ინვესტორი',
    'Households shown': 'ნაჩვენები შინამეურნეობები',
    'Importer pays in': 'იმპორტიორის გადახდის ვალუტა',
    'Investor pays in': 'ინვესტორის გადახდის ვალუტა',
    'Invoice approved': 'ინვოისი დამტკიცებულია',
    'Journal prepared': 'ჟურნალი მომზადებულია',
    'Limit within cap': 'ლიმიტი ზედა ზღვარშია',
    'Next: With AFC →': 'შემდეგი: AFC-ით →',
    'Procuring agency': 'შემსყიდველი უწყება',
    'Readings sampled': 'ჩვენებები შერჩევითაა აღებული',
    'reference + duty': 'მითითება + ბაჟი',
    'Screening passed': 'შემოწმება გავლილია',
    'Subsidy paid per': 'სუბსიდია გაიცემა თითო ერთეულზე',
    'Taxpayer company': 'გადასახადის გადამხდელი კომპანია',
    'yes, by evidence': 'დიახ, მტკიცებულებით',
    'Your debt office': 'თქვენი ვალის მართვის ოფისი',
    'Allocations split': 'განაწილებები გაყოფილია',
    'Balance available': 'ბალანსი ხელმისაწვდომია',
    'Budget authorised': 'ბიუჯეტი ავტორიზებულია',
    'Households listed': 'შინამეურნეობები ჩამოწერილია',
    'Mandates in force': 'მოქმედი მანდატები',
    'Paid via fallback': 'გადახდილია სარეზერვო გზით',
    'part of the funds': 'სახსრების ნაწილი',
    'Playback controls': 'დაკვრის მართვა',
    'Recipient country': 'მიმღები ქვეყანა',
    'RTGS · Kazakhstan': 'RTGS · ყაზახეთი',
    'Rule sets applied': 'გამოყენებული წესების ნაკრებები',
    'Tranches released': 'გაცემული ტრანშები',
    'Untraced at audit': 'აუდიტზე ვერ მოინახა',
    'Verified quantity': 'დადასტურებული რაოდენობა',
    'Watched: With AFC': 'ნანახია: AFC-ით',
    'Benefit per person': 'შემწეობა ერთ ადამიანზე',
    'Closed for the day': 'დღისთვის დახურულია',
    'Commitments active': 'აქტიური ვალდებულებები',
    'File number opened': 'საქმის ნომერი გახსნილია',
    'linked by evidence': 'მტკიცებულებით დაკავშირებული',
    'none on this track': 'ამ ხაზზე არცერთი',
    'none: linked by ID': 'არცერთი: დაკავშირებულია ID-ით',
    'Of them without ID': 'მათგან ID-ის გარეშე',
    'Open · 08:00–18:00': 'ღიაა · 08:00–18:00',
    'Open · 09:00–17:00': 'ღიაა · 09:00–17:00',
    'PoT fee (ArosCoin)': 'PoT საკომისიო (ArosCoin)',
    'Prefunding matched': 'წინასწარი დაფინანსება შეჯერებულია',
    'Protocol fee (PoT)': 'პროტოკოლის საკომისიო (PoT)',
    'Receipts confirmed': 'ქვითრები დადასტურებულია',
    'Spreadsheet signed': 'ცხრილი ხელმოწერილია',
    'Subsidiaries (2–5)': 'შვილობილი კომპანიები (2–5)',
    'Your tax authority': 'თქვენი საგადასახადო ორგანო',
    'Application checked': 'განაცხადი შემოწმებულია',
    'Beneficiaries shown': 'ნაჩვენები ბენეფიციარები',
    'by hand, after days': 'ხელით, დღეების შემდეგ',
    'gap of 5,000 t CO2e': 'სხვაობა 5,000 t CO2e',
    'Holds on this track': 'დაბლოკვები ამ ხაზზე',
    'no, matched by hand': 'არა, ხელით შეჯერებული',
    'none, evidence only': 'არცერთი, მხოლოდ მტკიცებულება',
    'paper, carried back': 'ქაღალდზე, უკან დაბრუნებული',
    'Quantities recorded': 'რაოდენობები ჩაწერილია',
    'rebuilt years later': 'წლების შემდეგ აღდგენილი',
    'signed and recorded': 'ხელმოწერილი და ჩაწერილი',
    'Your customs office': 'თქვენი საბაჟო სამსახური',
    '6, one after another': '6, ერთმანეთის მიყოლებით',
    'Accounts held at AFC': 'AFC-ში არსებული ანგარიშები',
    'at step 5, by its ID': 'მე-5 ნაბიჯზე, თავისი ID-ით',
    'Budget committed now': 'ბიუჯეტი ახლა ვალდებულია',
    'Cash and bond linked': 'ნაღდი ფული და ობლიგაცია დაკავშირებულია',
    'Choose another topic': 'სხვა თემის არჩევა',
    'Georgia — Kazakhstan': 'საქართველო — ყაზახეთი',
    'Messages & documents': 'შეტყობინებები და დოკუმენტები',
    'Release order signed': 'გაცემის ბრძანება ხელმოწერილია',
    '1 of 1, after queries': '1 / 1, შეკითხვების შემდეგ',
    'after the bank letter': 'ბანკის წერილის შემდეგ',
    'Appropriation checked': 'ასიგნება შემოწმებულია',
    'Budget limit reserved': 'საბიუჯეტო ლიმიტი დაჯავშნულია',
    'Budget line confirmed': 'საბიუჯეტო მუხლი დადასტურებულია',
    'Commitment registered': 'ვალდებულება დარეგისტრირებულია',
    'Households without ID': 'შინამეურნეობები ID-ის გარეშე',
    'linked evidence chain': 'მტკიცებულებათა დაკავშირებული ჯაჭვი',
    'Money and bond linked': 'ფული და ობლიგაცია დაკავშირებულია',
    'Participant permitted': 'მონაწილეს ნებადართულია',
    'Results, side by side': 'შედეგები, გვერდიგვერდ',
    'Second approver signs': 'მეორე დამმტკიცებელი ხელს აწერს',
    'verified, signed data': 'დადასტურებული, ხელმოწერილი მონაცემები',
    'Workbook consolidated': 'სამუშაო წიგნი კონსოლიდირებულია',
    'Central bank liability': 'ცენტრალური ბანკის ვალდებულება',
    'Claim vs verified data': 'განაცხადი დადასტურებულ მონაცემებთან',
    'Closed · reopens 09:00': 'დახურულია · 09:00-ზე გაიხსნება',
    'Customs value of goods': 'საქონლის საბაჟო ღირებულება',
    'Eligibility signed off': 'უფლებამოსილება ხელმოწერილია',
    'lists, in this example': 'სიები, ამ მაგალითში',
    'months later, at audit': 'თვეების შემდეგ, აუდიტზე',
    'Position is 2 days old': 'პოზიცია 2 დღის ძველია',
    'Tranche 1 · in transit': 'ტრანში 1 · გზაშია',
    'Your bank (exporter’s)': 'თქვენი ბანკი (ექსპორტიორის)',
    'Idle cash while waiting': 'უმოქმედო ნაღდი ფული მოლოდინის დროს',
    'Institutions’ own steps': 'ინსტიტუციების საკუთარი ნაბიჯები',
    'No tranche released yet': 'ტრანში ჯერ არ გაცემულა',
    'paper, partly traceable': 'ქაღალდზე, ნაწილობრივ აღდგენადი',
    'Refund claim (% of tax)': 'თანხის დაბრუნების მოთხოვნა (% გადასახადიდან)',
    'set by the central bank': 'განსაზღვრულია ცენტრალური ბანკის მიერ',
    'Token before acceptance': 'ტოკენი მიღებამდე',
    'Customs sees the payment': 'საბაჟო ხედავს გადახდას',
    'Goods held at the border': 'საზღვარზე დაყოვნებული საქონელი',
    'Matching between ledgers': 'რეესტრებს შორის შეჯერება',
    'Payments matched by hand': 'ხელით შეჯერებული გადახდები',
    'Peak value of goods held': 'დაყოვნებული საქონლის პიკური ღირებულება',
    'signed at each milestone': 'ხელმოწერილია ყოველ ეტაპზე',
    '2 (invoice returned once)': '2 (ინვოისი ერთხელ დაბრუნდა)',
    '6, each on its own circle': '6, თითოეული თავის წრეში',
    'AFC time from the request': 'AFC-ის დრო მოთხოვნიდან',
    'Data shared with the bank': 'ბანკისთვის გაზიარებული მონაცემები',
    'Personal data sent abroad': 'საზღვარგარეთ გაგზავნილი პერსონალური მონაცემები',
    'ref “A-4813” · €1,200,000': 'მითითება „A-4813“ · €1,200,000',
    'Group position known after': 'ჯგუფის პოზიცია ცნობილია',
    'none: one ID on every step': 'არცერთი: ერთი ID ყოველ ნაბიჯზე',
    'paid in cash after a check': 'ნაღდი ფულით გადახდილი შემოწმების შემდეგ',
    'Paid to a duplicate record': 'დუბლიკატ ჩანაწერზე გადახდილი',
    'prefunded, €5,000,000 idle': 'წინასწარ დაფინანსებული, €5,000,000 უმოქმედოა',
    'ref “A-48213” · €1,200,000': 'მითითება „A-48213“ · €1,200,000',
    'same ID, paid on own books': 'იგივე ID, გადახდა საკუთარ ბალანსზე',
    'about 2 days (illustrative)': 'დაახლოებით 2 დღე (საილუსტრაციო)',
    'Balances confirmed by banks': 'ბანკების მიერ დადასტურებული ნაშთები',
    'only if inspected, as today': 'მხოლოდ შემოწმების შემთხვევაში, როგორც დღეს',
    'paid in a supplementary run': 'გადახდილია დამატებით პარტიაში',
    'Record with a name mismatch': 'ჩანაწერი სახელის შეუსაბამობით',
    'several days (illustrative)': 'რამდენიმე დღე (საილუსტრაციო)',
    '$96,000 · matched to D-77204': '$96,000 · შეჯერებულია D-77204-თან',
    'manual, back office by e-mail': 'ხელით, ბექ-ოფისი ელფოსტით',
    'Review rounds for milestone 1': 'განხილვის რაუნდები ეტაპი 1-ისთვის',
    'Time goods held at the border': 'საზღვარზე საქონლის დაყოვნების დრო',
    '$96,000 · reference unreadable': '$96,000 · მითითება ამოუკითხავია',
    'Cannot exceed households shown': 'ნაჩვენებ შინამეურნეობებს ვერ აღემატება',
    'Corridor (exporter — importer)': 'დერეფანი (ექსპორტიორი — იმპორტიორი)',
    'paper claim, queue, second run': 'ქაღალდზე განაცხადი, რიგი, მეორე პარტია',
    'before payment, by a caseworker': 'გადახდამდე, სოციალური მუშაკის მიერ',
    'Close and look at the animation': 'დახურეთ და იხილეთ ანიმაცია',
    'Matched by hand vs one ID trail': 'ხელით შეჯერება ერთ ID-კვალთან',
    'Personal data sent to the donor': 'დონორისთვის გაგზავნილი პერსონალური მონაცემები',
    'Two ledgers, linked by evidence': 'ორი რეესტრი, დაკავშირებული მტკიცებულებით',
    'reviewed, then paid when cleared': 'გადაიხედა, შემდეგ გადახდილია დადასტურებისას',
    'Any bank, any wallet, one request': 'ნებისმიერი ბანკი, ნებისმიერი საფულე, ერთი მოთხოვნა',
    'Tranche 1 · recorded in NodeChain': 'ტრანში 1 · ჩაწერილია NodeChain-ში',
    'beneficiary lists, in this example': 'ბენეფიციართა სიები, ამ მაგალითში',
    'Central Bank approves the request.': 'ცენტრალური ბანკი მოთხოვნას ამტკიცებს.',
    'E-mailed balances vs mandated pass': 'ელფოსტით გაგზავნილი ნაშთები მანდატირებულ გავლასთან',
    'minutes, from the banks’ own books': 'წუთები, ბანკების საკუთარი წიგნებიდან',
    'Paper lists vs pre-agreed contract': 'ქაღალდზე სიები წინასწარ შეთანხმებულ ხელშეკრულებასთან',
    'Paper proof vs linked duty payment': 'ქაღალდზე დადასტურება დაკავშირებულ ბაჟის გადახდასთან',
    'Paper reports vs signed milestones': 'ქაღალდზე ანგარიშები ხელმოწერილ ეტაპებთან',
    'Tranche 2 · application and review': 'ტრანში 2 · განაცხადი და განხილვა',
    'Tranche 3 · application and review': 'ტრანში 3 · განაცხადი და განხილვა',
    'Paper acceptance vs signed evidence': 'ქაღალდზე მიღება ხელმოწერილ მტკიცებულებასთან',
    'Paper claim vs verifier-signed data': 'ქაღალდზე განაცხადი ვერიფიკატორის მიერ ხელმოწერილ მონაცემებთან',
    'Released 1 of 3 · at the local bank': 'გაცემულია 1 / 3 · ადგილობრივ ბანკში',
    'Paper cascade vs one signed contract': 'ქაღალდზე კასკადი ერთ ხელმოწერილ ხელშეკრულებასთან',
    'Pre-funded float vs cleared payments': 'წინასწარ დაფინანსებული ნაშთი გასუფთავებულ გადახდებთან',
    'checked on signed data before payment': 'შემოწმებულია ხელმოწერილ მონაცემებზე გადახდამდე',
    'Institutions’ own steps (outside AFC)': 'ინსტიტუციების საკუთარი ნაბიჯები (AFC-ის გარეთ)',
    'Separate rulebooks vs one AFC process': 'ცალკეული წესები ერთ AFC პროცესთან',
    'Two routes by hand vs one AFC process': 'ორი ხელით ნაკადი ერთ AFC პროცესთან',
    'ref “A-48213” (corrected) · €1,200,000': 'მითითება „A-48213“ (შესწორებული) · €1,200,000',
    'Released 1 of 3 · spent by the project': 'გაცემულია 1 / 3 · დახარჯულია პროექტის მიერ',
    'Grant $10M in 3 tranches · none released': 'გრანტი $10M 3 ტრანშად · არცერთი არ გაცემულა',
    'AFC time · from the institution’s request': 'AFC-ის დრო · ინსტიტუციის მოთხოვნიდან',
    '30,000 t CO2e claimed, 25,000 t CO2e verified': 'მოთხოვნილია 30,000 t CO2e, დადასტურებულია 25,000 t CO2e',
    'The North Valley field office signs off the list.': 'North Valley-ის ადგილობრივი ოფისი სიას ამტკიცებს.',
    'The implementing bank credits the project account.':
      'განმახორციელებელი ბანკი პროექტის ანგარიშზე რიცხავს თანხას.',
    'Sending bank releases the card hold after settlement.':
      'გამგზავნი ბანკი ანგარიშსწორების შემდეგ ბარათზე დაბლოკვას ხსნის.',
    'Released 1 of 3 · on signed evidence · next: milestone 2':
      'გაცემულია 1 / 3 · ხელმოწერილ მტკიცებულებაზე · შემდეგი: ეტაპი 2',
    'The card rails ask Sending bank to authorise $1,000,000.':
      'ბარათის რელსები გამგზავნ ბანკს $1,000,000-ის ავტორიზაციას სთხოვს.',
    'Sending bank confirms the authorisation to the card rails.':
      'გამგზავნი ბანკი ბარათის რელსებს ავტორიზაციას უდასტურებს.',
    'Bank 2’s side of the payment goes into the clearing system.':
      'ბანკ 2-ის მხარე გადახდისა კლირინგულ სისტემაში შედის.',
    'The committee approves €1,000,000 for the verified quantity.':
      'კომიტეტი ადასტურებს €1,000,000-ს დადასტურებული რაოდენობისთვის.',
    'The group position is known, but it is already two days old.':
      'ჯგუფის პოზიცია ცნობილია, მაგრამ უკვე ორი დღის ძველია.',
    'The report is accepted. The donor releases the next tranche.':
      'ანგარიში მიღებულია. დონორი შემდეგ ტრანშს ათავისუფლებს.',
    'The grant is entered in the state budget. No money has moved.':
      'გრანტი სახელმწიფო ბიუჯეტში შეიტანება. ფული არ გადაადგილებულა.',
    'The slip is handed over at the branch or posted to the company.':
      'ქვითარი ფილიალში გადაეცემა ან კომპანიას ფოსტით ეგზავნება.',
    'Scroll or swipe to turn the cards. Tap the front card to open it.':
      'გადახვევით ან გადაფურცვლით დაატრიალეთ ბარათები. ახსნისთვის შეეხეთ წინა ბარათს.',
    'The client never contacts AFC. Only the institution’s system does.':
      'კლიენტი AFC-ს არასოდეს ეკონტაქტება. ეს მხოლოდ ინსტიტუციის სისტემას შეუძლია.',
    'The ministry replies by letter. Only then can Region 3 book the money.':
      'სამინისტრო წერილით პასუხობს. მხოლოდ ამის შემდეგ შეუძლია რეგიონ 3-ს ფულის ჩარიცხვა.',
    'The central bank in Kazakhstan accepts the payment under its own rules.':
      'ყაზახეთის ცენტრალური ბანკი გადახდას საკუთარი წესებით იღებს.',
    'The agency sends a paper payment order to the treasury by internal mail.':
      'უწყება ხაზინას შიდა ფოსტით უგზავნის ქაღალდზე გადახდის დავალებას.',
    '2 of 5 · Accept. The USD anchor accepts the funds on its reserve account.':
      '2 / 5 · მიღება. USD ანკერი სახსრებს თავის სარეზერვო ანგარიშზე იღებს.',
    'Customs signs the release order itself. This decision stays with customs.':
      'საბაჟო გაცემის ბრძანებას თვითონ აწერს ხელს. ეს გადაწყვეტილება საბაჟოსთან რჩება.',
    'The sender’s balance shows BTC. The sender does not control a wallet yet.':
      'გამგზავნის ბალანსზე BTC ჩანს. გამგზავნს საფულე ჯერ არ აკონტროლებს.',
    'The spreadsheet goes back to the agency by e-mail, one file per district.':
      'ცხრილი უწყებას ელფოსტით უბრუნდება, თითო ფაილი თითო რაიონზე.',
    '4 households with an ID and an account are paid, weeks after the disaster.':
      '4 შინამეურნეობას, რომელსაც აქვს ID და ანგარიში, კატასტროფიდან კვირების შემდეგ უხდიან.',
    'Debt Management Office allots the bonds to Investor Ltd in its own system.':
      'Debt Management Office ობლიგაციებს Investor Ltd-ს თავის სისტემაში გაუნაწილებს.',
    'The break is cleared by e-mail. Every line now matches in the spreadsheet.':
      'შეუსაბამობა ელფოსტით იხსნება. ახლა ცხრილში ყველა ხაზი ემთხვევა.',
    'The transfer enters the bank’s monitoring queue for next-day batch review.':
      'გადარიცხვა ბანკის მონიტორინგის რიგში შედის მომდევნო დღის პარტიული განხილვისთვის.',
    'The treasury pays the refund to the company’s bank in its next payment run.':
      'ხაზინა თანხის დაბრუნებას კომპანიის ბანკს გადაუხდის შემდეგ გადახდების პარტიაში.',
    'The hold ends. The goods can leave once the importer holds the release order.':
      'დაბლოკვა მთავრდება. საქონელი შეიძლება გავიდეს, როცა იმპორტიორს გაცემის ბრძანება ექნება.',
    'The payment order is signed and the hold on the designated account is lifted.':
      'გადახდის დავალებას ხელი ეწერება და დანიშნულ ანგარიშზე დაბლოკვა მოიხსნება.',
    'Bank A checks the request on its own books: available balance and daily limit.':
      'ბანკი A მოთხოვნას საკუთარ წიგნებზე ამოწმებს: ხელმისაწვდომ ნაშთსა და დღიურ ლიმიტს.',
    'The bank quotes its own rate. Its dealing desk sets the spread, not the donor.':
      'ბანკი თავის კურსს ასახელებს. სხვაობას მისი სადილინგო განყოფილება ადგენს, არა დონორი.',
    'The agency’s registry logs the act and the courier receipt in a paper register.':
      'უწყების რეესტრი აქტსა და კურიერის ქვითარს ქაღალდის რეესტრში აღრიცხავს.',
    'Lines that do not match are chased by e-mail and phone. Some stay open for weeks.':
      'შეუსაბამო ხაზებს ელფოსტითა და ტელეფონით ადევნებენ. ზოგი კვირების განმავლობაში ღია რჩება.',
    'Sending bank receives the order and checks the customer before it moves any money.':
      'გამგზავნი ბანკი ორდერს იღებს და კლიენტს ამოწმებს, სანამ ფულს გადაადგილებს.',
    'The back office loads both files into a spreadsheet and matches them line by line.':
      'ბექ-ოფისი ორივე ფაილს ცხრილში იტვირთავს და ხაზ-ხაზ ადარებს.',
    'The converting bank converts USD into GEL at its quoted rate and keeps its spread.':
      'კონვერტაციის ბანკი USD-ს GEL-ად ცვლის თავისი კურსით და სხვაობას ინახავს.',
    'The ministry sends a paper payment order to the treasury, signed by two officials.':
      'სამინისტრო ხაზინას უგზავნის ქაღალდზე გადახდის დავალებას, ორი თანამდებობის პირის ხელმოწერით.',
    'Milestones 2–3 follow the same route. Each later milestone repeats the paper route.':
      'ეტაპები 2–3 იმავე გზით მიჰყვება. ყოველი შემდეგი ეტაპი ქაღალდის გზას იმეორებს.',
    'Staff e-mail the central bank’s operations desk with the line and both value dates.':
      'თანამშრომლები ცენტრალური ბანკის ოპერაციების განყოფილებას ხაზსა და ორივე ვალუტირების თარიღს ელფოსტით უგზავნიან.',
    'The custodian tells Investor Ltd on paper that the bond is credited to its account.':
      'კასტოდიანი Investor Ltd-ს ქაღალდზე აცნობებს, რომ ობლიგაცია მის ანგარიშზე ჩაირიცხა.',
    'The goods cross the border one way. The voyage itself is excluded from both clocks.':
      'საქონელი საზღვარს ერთი მიმართულებით კვეთს. თავად გადაადგილება ორივე საათიდან გამორიცხულია.',
    'The next tranche moves to the agency’s account, in several parts over several days.':
      'შემდეგი ტრანში უწყების ანგარიშზე გადადის, რამდენიმე ნაწილად რამდენიმე დღეში.',
    'A supplementary run pays the corrected record. The person has waited for it in full.':
      'დამატებითი პარტია შესწორებულ ჩანაწერს უხდის. ადამიანი სრულად ელოდა მას.',
    'In this example the corrected lists go back to the donor, with the same personal data.':
      'ამ მაგალითში შესწორებული სიები იმავე პერსონალური მონაცემებით ბრუნდება დონორთან.',
    'Sending bank holds $1,000,000 on the card as an authorisation. No money has moved yet.':
      'გამგზავნი ბანკი ბარათზე $1,000,000-ს ავტორიზაციად ბლოკავს. ფული ჯერ არ გადაადგილებულა.',
    'Staff e-mail the settlement bank’s operations desk with the line and both value dates.':
      'თანამშრომლები ანგარიშსწორების ბანკის ოპერაციების განყოფილებას ხაზსა და ორივე ვალუტირების თარიღს ელფოსტით უგზავნიან.',
    'The claim waits for the monthly approval committee. The next sitting may be weeks away.':
      'განაცხადი ყოველთვიურ დამამტკიცებელ კომიტეტს ელოდება. მომდევნო სხდომა კვირების შემდეგ შეიძლება იყოს.',
    'The copy is not enough, so the officer asks the bank to confirm the payment in writing.':
      'ასლი საკმარისი არ არის, ამიტომ ოფიცერი ბანკს გადახდის წერილობით დადასტურებას სთხოვს.',
    'The officer asks Atlas Trading Ltd to confirm its bank account for the refund, by post.':
      'ოფიცერი Atlas Trading Ltd-ს სთხოვს, ფოსტით დაადასტუროს თავისი საბანკო ანგარიში თანხის დასაბრუნებლად.',
    'The agency reconciles the bank statement against its spreadsheet, line by line, by hand.':
      'უწყება ბანკის ამონაწერს თავის ცხრილთან ხაზ-ხაზ, ხელით ადარებს.',
    'The bank sends a payment advice to the ministry by e-mail: a PDF with totals, not names.':
      'ბანკი სამინისტროს ელფოსტით უგზავნის გადახდის ცნობას: PDF ჯამებით, სახელების გარეშე.',
    'The corrected name goes back to the bank as a new paper-based file, re-keyed by a clerk.':
      'შესწორებული სახელი ბანკს ახალ, ქაღალდზე დაფუძნებულ ფაილად უბრუნდება, მოხელის მიერ ხელახლა აკრეფილი.',
    'The ledger credits the sender’s account with BTC. The exchange holds it, not the sender.':
      'რეესტრი გამგზავნის ანგარიშზე BTC-ს რიცხავს. მას ბირჟა ფლობს, არა გამგზავნი.',
    'Three desks sign off one after another. The agency head then signs the payment approval.':
      'სამი განყოფილება ერთმანეთის მიყოლებით ხელს აწერს. შემდეგ უწყების ხელმძღვანელი გადახდის დამტკიცებას აწერს ხელს.',
    '4 of 5 · Accept and convert. The crypto anchor accepts ArosCoin and converts it into BTC.':
      '4 / 5 · მიღება და კონვერტაცია. კრიპტო ანკერი ArosCoin-ს იღებს და BTC-ად აკონვერტირებს.',
    '5 of 5 · Output. The crypto anchor issues BTC to Recipient wallet. The process ends here.':
      '5 / 5 · გაცემა. კრიპტო ანკერი BTC-ს Recipient wallet-ზე გასცემს. პროცესი აქ სრულდება.',
    'A second operator at Central Bank signs the posting. Dual control applies, as is typical.':
      'ცენტრალურ ბანკში მეორე ოპერატორი გატარებას ხელს აწერს. გამოიყენება ორმაგი კონტროლი, როგორც ჩვეულებრივ.',
    'The bank sends a technical acknowledgement back to Central Bank through the same channel.':
      'ბანკი ცენტრალურ ბანკს იმავე არხით ტექნიკურ დადასტურებას უგზავნის.',
    'The file waits in the desk queue. Illustrative: several weeks, depending on the caseload.':
      'ფაილი განყოფილების რიგში ელოდება. საილუსტრაციოდ: რამდენიმე კვირა, დატვირთვის მიხედვით.',
    'The shop has made the sale and waits for the bank to settle it. The shop is not paid yet.':
      'მაღაზიამ გაყიდვა შეასრულა და ბანკის მიერ ანგარიშსწორებას ელოდება. მაღაზიას ჯერ არ გადაუხდიათ.',
    'The signed journal goes back to the bank’s core system as a file for the overnight batch.':
      'ხელმოწერილი ჟურნალი ბანკის ძირითად სისტემაში ბრუნდება ფაილად ღამის პარტიისთვის.',
    'The transfer reaches Recipient wallet. The sender’s bank cannot see who owns this wallet.':
      'გადარიცხვა Recipient wallet-ზე აღწევს. გამგზავნის ბანკი ვერ ხედავს, ვის ეკუთვნის ეს საფულე.',
    'Northline Builders finishes milestone 1 on site. $4,000,000 is now due under the contract.':
      'Northline Builders ადგილზე ამთავრებს ეტაპს 1. ხელშეკრულებით ახლა $4,000,000 ექვემდებარება გადახდას.',
    'The implementing bank checks the payment order and the sanctions list under its own rules.':
      'განმახორციელებელი ბანკი გადახდის დავალებასა და სანქციების სიას საკუთარი წესებით ამოწმებს.',
    'The paper claim is posted to the authority and logged. It joins a queue with other claims.':
      'ქაღალდზე განაცხადი ორგანოს ფოსტით ეგზავნება და რეგისტრირდება. ის სხვა განაცხადებთან ერთად რიგში დგება.',
    'The supplier asks the procuring agency, by letter, to commission an acceptance inspection.':
      'მომწოდებელი შემსყიდველ უწყებას წერილით სთხოვს მიღების ინსპექტირების დანიშვნას.',
    'The bank confirms the payment by letter. This takes one or two working days (illustrative).':
      'ბანკი გადახდას წერილით ადასტურებს. ეს ერთ ან ორ სამუშაო დღეს მოითხოვს (საილუსტრაციო).',
    'The finance desk confirms that the quantities now match the act and the measurement report.':
      'ფინანსთა განყოფილება ადასტურებს, რომ რაოდენობები ახლა აქტსა და გაზომვის ანგარიშს ემთხვევა.',
    'The gap between claim and verified data shows up only now, weeks after the claim was filed.':
      'განაცხადსა და დადასტურებულ მონაცემებს შორის სხვაობა მხოლოდ ახლა ჩანს, განაცხადის შეტანიდან კვირების შემდეგ.',
    'Customs posts a paper receipt for the duty. It is the only written record the importer gets.':
      'საბაჟო ბაჟისთვის ქაღალდის ქვითარს აგზავნის. ეს იმპორტიორის ერთადერთი წერილობითი ჩანაწერია.',
    'The agency merges the district files into one master sheet. Some fields are retyped by hand.':
      'უწყება რაიონების ფაილებს ერთ მთავარ ცხრილში აერთიანებს. ზოგი ველი ხელით ხელახლა იკრიფება.',
    'The agency sends a narrative report to donors weeks later, built from the same spreadsheets.':
      'უწყება კვირების შემდეგ დონორებს უგზავნის თხრობით ანგარიშს, იმავე ცხრილებზე დაფუძნებულს.',
    'The bank credits Atlas Trading Ltd with €144,000. The refund arrives long after the payment.':
      'ბანკი Atlas Trading Ltd-ს ანგარიშზე €144,000-ს რიცხავს. თანხის დაბრუნება გადახდიდან დიდი ხნის შემდეგ მოდის.',
    'The bank marks the CBDC leg as received. Its deposit debit stays open until the books agree.':
      'ბანკი CBDC ნაწილს მიღებულად აღნიშნავს. მისი დეპოზიტის დებეტი ღია რჩება, სანამ წიგნები არ შეთანხმდება.',
    'The list goes to the bank as a file export, uploaded by a clerk. The duplicate goes with it.':
      'სია ბანკს ფაილის ექსპორტად გადაეცემა, მოხელის მიერ ატვირთული. დუბლიკატიც მასთან ერთად მიდის.',
    'The registry checks the keyed account number a second time. Nothing is posted automatically.':
      'რეესტრი აკრეფილი ანგარიშის ნომერს მეორედ ამოწმებს. არაფერი ავტომატურად არ გატარდება.',
    'The supplier’s accounts team matches the payment to the invoice by hand and closes the file.':
      'მომწოდებლის ბუღალტერია გადახდას ინვოისთან ხელით ადარებს და საქმეს ხურავს.',
    'Bank 2’s next statement shows the debit. Sub B’s controller matches it to the ledger by hand.':
      'ბანკ 2-ის მომდევნო ამონაწერი დებეტს აჩვენებს. Sub B-ის კონტროლიორი მას ხელით ადარებს რეესტრს.',
    'The agency releases the fund to the paying bank for this batch. The bank books it on receipt.':
      'უწყება ფონდს ამ პარტიისთვის გადამხდელ ბანკს უთმობს. ბანკი მას მიღებისას ატარებს.',
    'The designated account is opened after paper forms and signature samples are checked by hand.':
      'დანიშნული ანგარიში იხსნება მას შემდეგ, რაც ქაღალდის ფორმები და ხელმოწერის ნიმუშები ხელით შემოწმდება.',
    'The verifier sends its draft findings to the ministry on paper, with the calibration annexes.':
      'ვერიფიკატორი სამინისტროს ქაღალდზე უგზავნის დასკვნის პროექტს, კალიბრაციის დანართებით.',
    'The workbook shows Sub B holding idle cash at Bank 2, while Sub A at Bank 1 needs $2,000,000.':
      'სამუშაო წიგნი აჩვენებს, რომ Sub B-ს ბანკ 2-ში უმოქმედო ნაღდი ფული აქვს, ხოლო Sub A-ს ბანკ 1-ში $2,000,000 სჭირდება.',
    'The bank matches every name and ID to an account, record by record, in an overnight batch run.':
      'ბანკი ყოველ სახელსა და ID-ს ანგარიშს უთანხმებს, ჩანაწერ-ჩანაწერ, ღამის პარტიულ გატარებაში.',
    'The monthly total goes to the state ledger on paper. Both paper files are closed and archived.':
      'ყოველთვიური ჯამი სახელმწიფო წიგნს ქაღალდზე ეგზავნება. ორივე ქაღალდის ფაილი იხურება და არქივდება.',
    'The settlement bank’s end-of-day statement reaches the debt office as a file the next morning.':
      'ანგარიშსწორების ბანკის დღის ბოლოს ამონაწერი ვალის მართვის ოფისს მომდევნო დილით ფაილად აღწევს.',
    'The supplier phones the agency to ask about the payment. The call is not recorded in any file.':
      'მომწოდებელი უწყებას ურეკავს გადახდის შესახებ. ზარი არცერთ ფაილში არ აღირიცხება.',
    'The value dates are agreed by e-mail. The entries are matched by hand against both statements.':
      'ვალუტირების თარიღები ელფოსტით შეთანხმდება. ჩანაწერები ორივე ამონაწერთან ხელით შეჯერდება.',
    'Done. Households with papers were paid weeks after the disaster; 1 without ID received nothing.':
      'დასრულდა. დოკუმენტების მქონე შინამეურნეობებს კატასტროფიდან კვირების შემდეგ გადაუხადეს; ID-ის გარეშე 1-მა არაფერი მიიღო.',
    'Revenue Authority’s portal shows the assessment as paid the next day, after its nightly update.':
      'Revenue Authority-ის პორტალი დარიცხვას მომდევნო დღეს, ღამის განახლების შემდეგ, გადახდილად აჩვენებს.',
    'Sending bank approves a card payment to a crypto exchange. It cannot send crypto to the wallet.':
      'გამგზავნი ბანკი ბარათით გადახდას კრიპტო ბირჟაზე ამტკიცებს. საფულეში კრიპტოს გაგზავნა მას არ შეუძლია.',
    'Sub A is funded days after the need was spotted, and the workbook is already out of date again.':
      'Sub A იმ დღეებით გვიან ფინანსდება, რაც მოთხოვნის შემჩნევას მოჰყვა, და სამუშაო წიგნი უკვე ისევ მოძველებულია.',
    'The budget desk confirms that the budget line still covers this milestone under the commitment.':
      'საბიუჯეტო განყოფილება ადასტურებს, რომ საბიუჯეტო მუხლი ვალდებულების ფარგლებში ამ ეტაპს კვლავ ფარავს.',
    'The central bank in Georgia accepts the payment and prepares the credit to Caucasus Trade Bank.':
      'საქართველოს ცენტრალური ბანკი გადახდას იღებს და Caucasus Trade Bank-ის ანგარიშზე ჩარიცხვას ამზადებს.',
    'The treasury checks the order against its budget limits and queues it for the next payment run.':
      'ხაზინა ორდერს თავის საბიუჯეტო ლიმიტებს ადარებს და მომდევნო გადახდების პარტიაში აყენებს რიგში.',
    'Treasury e-mails a scan of the draft loan and the transfer request to Bank 2’s compliance team.':
      'ხაზინა ბანკ 2-ის შესაბამისობის გუნდს ელფოსტით უგზავნის სესხის პროექტისა და გადარიცხვის მოთხოვნის სკანს.',
    '1 of 5 · Request. The confirmed $1,000,000 transaction arrives. AFC routes it to the USD anchor.':
      '1 / 5 · მოთხოვნა. დადასტურებული $1,000,000-იანი ტრანზაქცია შემოდის. AFC მას USD ანკერს უგზავნის.',
    'Atlas Trading Ltd’s tax team reads the notice and checks the amount against its own calculation.':
      'Atlas Trading Ltd-ის საგადასახადო გუნდი შეტყობინებას კითხულობს და თანხას საკუთარ გაანგარიშებას ადარებს.',
    'Before release, an operator re-checks the queued instruction against the policy version on file.':
      'გაცემამდე ოპერატორი რიგში მდგომ ინსტრუქციას ფაილში არსებულ პოლიტიკის ვერსიას ხელახლა ადარებს.',
    'The approved batch goes to the paying bank as a file. The bank opens it on the next working day.':
      'დამტკიცებული პარტია გადამხდელ ბანკს ფაილად გადაეცემა. ბანკი მას მომდევნო სამუშაო დღეს ხსნის.',
    'The first pledged transfer arrives through the donor’s bank, in several parts over several days.':
      'პირველი გარანტირებული გადარიცხვა დონორის ბანკის მეშვეობით რამდენიმე ნაწილად, რამდენიმე დღეში მოდის.',
    'The central bank returns a paper statement. The ministry types the differences into its own file.':
      'ცენტრალური ბანკი ქაღალდზე ამონაწერს აბრუნებს. სამინისტრო სხვაობებს საკუთარ ფაილში აკრეფს.',
    'The central bank’s CBDC statement arrives at the back office as a file, after its end-of-day run.':
      'ცენტრალური ბანკის CBDC ამონაწერი ბექ-ოფისს ფაილად აღწევს, მისი დღის ბოლოს გატარების შემდეგ.',
    'The donor reviews the report. Questions go back and forth by e-mail. The wait is typically weeks.':
      'დონორი ანგარიშს განიხილავს. შეკითხვები ელფოსტით ბრუნდება წინ და უკან. მოლოდინი, როგორც წესი, კვირებია.',
    'The next morning the batch runs. Bank 2 releases the reservation as the payment leaves its books.':
      'მომდევნო დილით პარტია სრულდება. ბანკი 2 დაჯავშნას ხსნის, როცა გადახდა მის წიგნებს ტოვებს.',
    'The project asks the donor for a no-objection on each large contract, by letter. The wait varies.':
      'პროექტი დონორს წერილით თხოვს არაწინააღმდეგობის თანხმობას ყოველ დიდ ხელშეკრულებაზე. მოლოდინი განსხვავებულია.',
    'The treasury returns the documents by courier. The file is reopened, and the review starts again.':
      'ხაზინა დოკუმენტებს კურიერით აბრუნებს. საქმე ხელახლა იხსნება და განხილვა თავიდან იწყება.',
    'At 09:00 an operator releases the instruction. It goes out through the central bank’s own channel.':
      '09:00-ზე ოპერატორი ინსტრუქციას ათავისუფლებს. ის ცენტრალური ბანკის საკუთარი არხით გადის.',
    'Bank 2 e-mails the corrected statement as a PDF. Treasury updates one row of the workbook by hand.':
      'ბანკი 2 შესწორებულ ამონაწერს PDF-ად ელფოსტით აგზავნის. ხაზინა სამუშაო წიგნის ერთ სტრიქონს ხელით ანახლებს.',
    'The cash manager confirms that the account at the central bank holds enough cash for the transfer.':
      'ნაღდი ფულის მენეჯერი ადასტურებს, რომ ცენტრალურ ბანკში არსებულ ანგარიშზე გადარიცხვისთვის საკმარისი თანხაა.',
    'Done. Five steps: request, accept, issue, accept and convert, output. BTC reached the named wallet.':
      'დასრულდა. ხუთი ნაბიჯი: მოთხოვნა, მიღება, გაცემა, მიღება და კონვერტაცია, გაცემა. BTC დასახელებულ საფულეს მიაღწია.',
    'The bank screens the payer and the payment under its own AML and sanctions rules. Minutes to hours.':
      'ბანკი გადამხდელსა და გადახდას საკუთარი AML და სანქციების წესებით ამოწმებს. წუთები ან საათები.',
    'The bank sends a query file for unclear records. The agency answers by phone, one record at a time.':
      'ბანკი გაურკვეველ ჩანაწერებზე შეკითხვების ფაილს აგზავნის. უწყება ტელეფონით პასუხობს, თითო ჩანაწერზე.',
    'The bank settles the shop from the programme float, days after the sale. The shop’s wait ends here.':
      'ბანკი მაღაზიას პროგრამის წინასწარ დაფინანსებული თანხიდან უხდის, გაყიდვიდან დღეების შემდეგ. მაღაზიის მოლოდინი აქ მთავრდება.',
    'The cash is booked on day 1. The bond has not moved, and nothing links the payment to the registry.':
      'ნაღდი ფული პირველ დღეს აისახება. ობლიგაცია არ გადაადგილებულა და არაფერი აკავშირებს გადახდას რეესტრთან.',
    'The fund waits on the agency’s account. Nobody can be paid until an approved household list exists.':
      'ფონდი უწყების ანგარიშზე ელოდება. არავის გადაუხდიან, სანამ დამტკიცებული შინამეურნეობების სია არ არსებობს.',
    'The query goes to the custodian as a document, by secure e-mail. There is no system-to-system call.':
      'შეკითხვა კასტოდიანს დოკუმენტად, დაცული ელფოსტით ეგზავნება. სისტემა სისტემასთან ზარი არ არსებობს.',
    'The regions that matched book the money to their budget lines and release it. Their holds end here.':
      'რეგიონები, რომლებიც შეესაბამებოდა, ფულს თავის საბიუჯეტო მუხლებზე ატარებენ და ათავისუფლებენ. მათი დაბლოკვები აქ მთავრდება.',
    'The value dates are agreed by e-mail. The entries are then matched by hand against both statements.':
      'ვალუტირების თარიღები ელფოსტით შეთანხმდება. შემდეგ ჩანაწერები ორივე ამონაწერთან ხელით შეჯერდება.',
    'A payment advice goes to the debt office by message. It carries the payment reference, not the bond.':
      'გადახდის ცნობა ვალის მართვის ოფისს შეტყობინებით ეგზავნება. მასში გადახდის მითითებაა, არა ობლიგაცია.',
    'The agency commissions the independent inspector by letter. The request joins the inspector’s queue.':
      'უწყება დამოუკიდებელ ინსპექტორს წერილით ნიშნავს. მოთხოვნა ინსპექტორის რიგში დგება.',
    'The evening batch posts the CBDC leg to the general ledger. The bank’s ledger is closed for the day.':
      'საღამოს პარტია CBDC ნაწილს მთავარ წიგნში ატარებს. ბანკის რეესტრი დღისთვის დახურულია.',
    'The verifier’s final report goes to the ministry on paper, with signed annexes and site photographs.':
      'ვერიფიკატორის საბოლოო ანგარიში სამინისტროს ქაღალდზე გადაეცემა, ხელმოწერილი დანართებითა და ადგილის ფოტოებით.',
    'A paper notice goes to each regional treasury by post or courier. Delivery takes days (illustrative).':
      'ქაღალდზე შეტყობინება თითოეულ რეგიონულ ხაზინას ფოსტით ან კურიერით ეგზავნება. მიტანა დღეებს მოითხოვს (საილუსტრაციო).',
    'A second signatory checks the batch total against the signed sheet before the file leaves the agency.':
      'მეორე ხელმომწერი ფაილის გასვლამდე პარტიის ჯამს ხელმოწერილ ფურცელს ადარებს.',
    'Compliance clears the next-day monitoring review by hand. In this example it finds nothing to change.':
      'შესაბამისობის სამსახური მომდევნო დღის მონიტორინგის განხილვას ხელით ასრულებს. ამ მაგალითში შესაცვლელს ვერაფერს პოულობს.',
    'Each municipality confirms receipt by letter to its region. The letter is paper and is filed by hand.':
      'თითოეული მუნიციპალიტეტი ქაღალდზე წერილით უდასტურებს თავის რეგიონს მიღებას. წერილი ქაღალდზეა და ხელით ინახება.',
    'Real hold: the donor withholds the next tranche until it accepts the report. The money has not moved.':
      'რეალური დაბლოკვა: დონორი შემდეგ ტრანშს აკავებს, სანამ ანგარიშს არ მიიღებს. ფული არ გადაადგილებულა.',
    'Revenue Authority writes to Atlas Trading Ltd and asks for the payment slip. The letter goes by post.':
      'Revenue Authority წერილობით სთხოვს Atlas Trading Ltd-ს გადახდის ქვითარს. წერილი ფოსტით მიდის.',
    'The clearing system credits Bank 1. Sub A’s funding arrives about a day after the order was approved.':
      'კლირინგული სისტემა ბანკ 1-ს რიცხავს. Sub A-ს დაფინანსება ორდერის დამტკიცებიდან დაახლოებით ერთ დღეში მოდის.',
    'Years later, outside this clock, an impact audit rebuilds the evidence from reports and site samples.':
      'წლების შემდეგ, ამ საათის გარეთ, გავლენის აუდიტი მტკიცებულებას ანგარიშებიდან და ადგილზე ნიმუშებიდან აღადგენს.',
    'Atlas Trading Ltd asks its bank for a copy of the payment slip. Some banks need a signed request form.':
      'Atlas Trading Ltd თავის ბანკს გადახდის ქვითრის ასლს სთხოვს. ზოგ ბანკს ხელმოწერილი მოთხოვნის ფორმა სჭირდება.',
    'The bank’s operations team applies its cut-off time. A payment after cut-off waits for the next batch.':
      'ბანკის ოპერაციების გუნდი თავის დახურვის დროს იყენებს. დახურვის შემდეგ გადახდა მომდევნო პარტიას ელოდება.',
    'The donor accepts the report and releases the next tranche. Each later tranche repeats the same route.':
      'დონორი ანგარიშს იღებს და შემდეგ ტრანშს ათავისუფლებს. ყოველი შემდგომი ტრანში იმავე გზას იმეორებს.',
    'The donor’s fiduciary team checks the application against the agreement and its own procurement rules.':
      'დონორის ფიდუციარული გუნდი განაცხადს ამოწმებს შეთანხმებასა და საკუთარ შესყიდვების წესებთან.',
    'The next day the settlement bank replies by e-mail. Its ledger used the value date it booked that day.':
      'მომდევნო დღეს ანგარიშსწორების ბანკი ელფოსტით პასუხობს. მისმა რეესტრმა იმ დღეს დაფიქსირებული ვალუტირების თარიღი გამოიყენა.',
    'The project pays local suppliers and beneficiaries from its own accounts, in cash or by bank transfer.':
      'პროექტი ადგილობრივ მომწოდებლებსა და ბენეფიციარებს საკუთარი ანგარიშებიდან უხდის, ნაღდით ან საბანკო გადარიცხვით.',
    'The regions reply by paper post. The statements arrive in different layouts, and some are photocopies.':
      'რეგიონები ქაღალდის ფოსტით პასუხობენ. ამონაწერები სხვადასხვა ფორმატით მოდის და ზოგი ფოტოასლია.',
    'The registry registers Investor Ltd as holder through the custodian. Bond title stays in the register.':
      'რეესტრი Investor Ltd-ს მფლობელად კასტოდიანის მეშვეობით არეგისტრირებს. ობლიგაციის საკუთრება რეესტრში რჩება.',
    'Tranche 1, $3,333,333, leaves in USD. Banks process payments in batches, so the credit can take a day.':
      'ტრანში 1, $3,333,333, USD-ით გადის. ბანკები გადახდებს პარტიებად ამუშავებენ, ამიტომ ჩარიცხვას ერთი დღე შეიძლება დასჭირდეს.',
    'Where a report is missing, the region posts a paper reminder to the municipality (illustrative: days).':
      'სადაც ანგარიში აკლია, რეგიონი მუნიციპალიტეტს ქაღალდზე შეხსენებას უგზავნის (საილუსტრაციოდ: დღეები).',
    'In this example the first deposit extract has a formatting error. Staff re-run it from the core system.':
      'ამ მაგალითში დეპოზიტის პირველ ამონაწერს ფორმატირების შეცდომა აქვს. თანამშრომლები მას ძირითადი სისტემიდან ხელახლა გაუშვებენ.',
    'In this example the treasury forwards the report to the donor abroad by e-mail, personal data included.':
      'ამ მაგალითში ხაზინა ანგარიშს საზღვარგარეთ მყოფ დონორს ელფოსტით უგზავნის, პერსონალური მონაცემებითურთ.',
    'The agency’s board approves the appeal. Its finance team then drafts one pledge request for each donor.':
      'უწყების საბჭო მიმართვას ამტკიცებს. შემდეგ მისი ფინანსური გუნდი თითო დონორზე ერთ გარანტიის მოთხოვნას ადგენს.',
    'The break is cleared. Every line now matches in the spreadsheet. People did the matching, not a system.':
      'შეუსაბამობა მოგვარებულია. ახლა ცხრილში ყველა ხაზი ემთხვევა. შეჯერება ადამიანებმა შეასრულეს და არა სისტემამ.',
    'The funds move to the settlement bank, which converts USD into GEL. It takes its fee and the FX spread.':
      'სახსრები ანგარიშსწორების ბანკში გადადის, რომელიც USD-ს GEL-ად აკონვერტირებს. ის თავის საკომისიოსა და კურსთაშორის სხვაობას იღებს.',
    'The goods leave the yard. The wait covered the notice, the bank, the paper proof and the bank’s letter.':
      'საქონელი ეზოდან გადის. მოლოდინი შეტყობინებას, ბანკს, ქაღალდზე დადასტურებასა და ბანკის წერილს მოიცავდა.',
    'The money waits at the bank as a float. It has left the treasury, but no one has been paid from it yet.':
      'ფული ბანკში წინასწარ დაფინანსებულ თანხად ელოდება. ის ხაზინიდან გავიდა, მაგრამ მისგან ჯერ არავის გადაუხდია.',
    '3 of 5 · Issue. After acceptance, AFC instructs AST. The proof is recorded and ArosCoin is issued 1 = 1.':
      '3 / 5 · გაცემა. მიღების შემდეგ AFC AST-ს აძლევს ინსტრუქციას. დადასტურება ჩაიწერება და ArosCoin გაიცემა 1 = 1.',
    'Budget release: the ministry of finance and the treasury sign it in turn, on paper or as scanned e-mail.':
      'ბიუჯეტის გაცემა: ფინანსთა სამინისტრო და ხაზინა მას რიგ-რიგობით ხელს აწერენ, ქაღალდზე ან სკანირებული ელფოსტით.',
    'Central Bank confirms by message. The confirmation lands in the bank’s channel, outside its core system.':
      'ცენტრალური ბანკი შეტყობინებით ადასტურებს. დადასტურება ბანკის არხში ხვდება, მისი ძირითადი სისტემის გარეთ.',
    'The agency’s registry logs the letter, checks the contract and milestone numbers, and files the request.':
      'უწყების რეესტრი წერილს არეგისტრირებს, ხელშეკრულებისა და ეტაპის ნომრებს ამოწმებს და მოთხოვნას ათავსებს საქმეში.',
    'The audit finds the duplicate record. It was paid $150, and recovery starts months after the money left.':
      'აუდიტი დუბლიკატ ჩანაწერს პოულობს. მას $150 გადაუხდიდნენ და თანხის დაბრუნება ფულის გასვლიდან თვეების შემდეგ იწყება.',
    'The cross-border leg settles on Georgia’s books. The conversion KZT to GEL takes its own fee and spread.':
      'საერთაშორისო ნაწილი საქართველოს წიგნებში სრულდება. KZT-დან GEL-ში კონვერტაცია საკუთარ საკომისიოსა და კურსთაშორის სხვაობას იღებს.',
    'The donor asks for a missing signature and a newer bank statement. Each query round takes days or weeks.':
      'დონორი ხელმოწერის უქონლობასა და უფრო ახალ საბანკო ამონაწერს მოითხოვს. შეკითხვების ყოველი რაუნდი დღეებს ან კვირებს მოითხოვს.',
    'Treasury e-mails Bank 1 to ask when Sub A will be credited. Bank 1 answers that it depends on the batch.':
      'ხაზინა ბანკ 1-ს ელფოსტით ეკითხება, როდის ჩაერიცხება Sub A-ს. ბანკი 1 პასუხობს, რომ ეს პარტიაზეა დამოკიდებული.',
    'A beneficiary buys food at the grocery shop. The cashier checks by hand that the purchase counts as food.':
      'ბენეფიციარი სასურსათო მაღაზიაში საკვებს ყიდულობს. მოლარე ხელით ამოწმებს, რომ შენაძენი საკვებად ითვლება.',
    'Central Bank validates the message format and checks the bank’s participant permission on its own system.':
      'ცენტრალური ბანკი შეტყობინების ფორმატს ამოწმებს და ბანკის მონაწილეობის ნებართვას საკუთარ სისტემაში აკვირდება.',
    'In the afternoon the central bank replies by e-mail. Its ledger used the value date it booked on the day.':
      'შუადღის შემდეგ ცენტრალური ბანკი ელფოსტით პასუხობს. მისმა რეესტრმა დღეს დაფიქსირებული ვალუტირების თარიღი გამოიყენა.',
    'One line does not match: the value dates differ. Staff e-mail both sides. A person decides, not a system.':
      'ერთი ხაზი არ ემთხვევა: ვალუტირების თარიღები განსხვავდება. თანამშრომლები ორივე მხარეს წერენ ელფოსტით. წყვეტს ადამიანი და არა სისტემა.',
    'Sanctions and AML screening of the instruction and both accounts run in the bank’s own compliance system.':
      'ინსტრუქციისა და ორივე ანგარიშის სანქციებისა და AML შემოწმება ბანკის საკუთარ შესაბამისობის სისტემაში სრულდება.',
    'The appeal goes out by e-mail and letter. Each donor reads it on its own schedule, with no shared system.':
      'მიმართვა ელფოსტითა და წერილით გადის. თითოეული დონორი მას თავისი გრაფიკით კითხულობს, საერთო სისტემის გარეშე.',
    'The bank posts the float to its programme account. The money stays there until a payment is made from it.':
      'ბანკი წინასწარ დაფინანსებულ თანხას თავის პროგრამულ ანგარიშზე ატარებს. ფული იქ რჩება, სანამ მისგან გადახდა არ განხორციელდება.',
    'The break is raised as an exception and assigned to a case handler. It stays open until both sides reply.':
      'შეუსაბამობა გამონაკლისად იდება და საქმის დამუშავებელს ენიჭება. ის ღია რჩება, სანამ ორივე მხარე არ უპასუხებს.',
    'The company posts back the signed account form. Its details are checked against the bank records by hand.':
      'კომპანია ხელმოწერილ ანგარიშის ფორმას უკან აგზავნის. მისი მონაცემები ბანკის ჩანაწერებთან ხელით მოწმდება.',
    'The converting bank screens the payment: sanctions lists, the donor’s bank details and its own FX limits.':
      'კონვერტაციის ბანკი გადახდას ამოწმებს: სანქციების სიები, დონორის საბანკო რეკვიზიტები და საკუთარი სავალუტო ლიმიტები.',
    'The donor’s bank sends a payment message for the tranche to the converting bank in the recipient country.':
      'დონორის ბანკი ტრანშის გადახდის შეტყობინებას მიმღებ ქვეყანაში მყოფ კონვერტაციის ბანკს უგზავნის.',
    'The finance team approves the payment batch. The approval is a signature on a printed sheet, then a file.':
      'ფინანსური გუნდი გადახდების პარტიას ამტკიცებს. დამტკიცება არის ხელმოწერა დაბეჭდილ ფურცელზე, შემდეგ ფაილი.',
    'The ministry sends the treasury a signed paper spending request for the month, with the budget line code.':
      'სამინისტრო ხაზინას თვისთვის ხელმოწერილ ქაღალდზე ხარჯების მოთხოვნას უგზავნის, საბიუჯეტო მუხლის კოდით.',
    'The transfer orders are signed on paper by two officials. The paper signatures are the proof of approval.':
      'გადარიცხვის ორდერებს ორი თანამდებობის პირი ქაღალდზე აწერს ხელს. ქაღალდზე ხელმოწერები დამტკიცების დადასტურებაა.',
    'National Relief Agency asks the North Valley local authority for a list of affected households, by letter.':
      'National Relief Agency North Valley-ის ადგილობრივ თვითმმართველობას წერილით სთხოვს დაზარალებული შინამეურნეობების სიას.',
    'The buyer waits with the paper in the customs queue. Illustrative: a day or more, depending on the office.':
      'მყიდველი ქაღალდით საბაჟოს რიგში ელოდება. საილუსტრაციოდ: ერთი დღე ან მეტი, ოფისის მიხედვით.',
    'The ministry forwards the draft findings to the company on paper. The company has a set period to comment.':
      'სამინისტრო დასკვნის პროექტს კომპანიას ქაღალდზე გადასცემს. კომპანიას კომენტარისთვის დადგენილი ვადა აქვს.',
    'The ministry sends the decision on the reduced amount by post. The company may appeal within a set period.':
      'სამინისტრო შემცირებულ თანხაზე გადაწყვეტილებას ფოსტით აგზავნის. კომპანიას დადგენილ ვადაში გასაჩივრება შეუძლია.',
    'The officer pulls the file, finds the payment evidence and checks it against the claim and the assessment.':
      'ოფიცერი საქმეს იღებს, გადახდის მტკიცებულებას პოულობს და მას განაცხადსა და დარიცხვასთან ადარებს.',
    'The settlement bank releases its earmark once the payout is booked. The liquidity returns to its own pool.':
      'ანგარიშსწორების ბანკი თავის დაჯავშნას ხსნის, როცა გაცემა გატარდება. ლიკვიდობა თავის საკუთარ ფონდს უბრუნდება.',
    'The treasury matches the credit line by line against its approval letter. This is a manual reconciliation.':
      'ხაზინა ჩარიცხვას ხაზ-ხაზ ადარებს თავის დამტკიცების წერილს. ეს ხელით შეჯერებაა.',
    'The treasury releases milestone 1 for payment. The reservation ends and the payment file goes to the bank.':
      'ხაზინა ეტაპ 1-ს გადასახდელად ათავისუფლებს. დაჯავშნა მთავრდება და გადახდის ფაილი ბანკს გადაეცემა.',
    'Development Fund signs the approval letter for tranche 1. The approval is on paper, not in a shared system.':
      'Development Fund ტრანში 1-ის დამტკიცების წერილს ხელს აწერს. დამტკიცება ქაღალდზეა და არა საერთო სისტემაში.',
    'Duplicates are removed by hand: the same family under two spellings, or two families with one phone number.':
      'დუბლიკატები ხელით იშლება: ერთი და იგივე ოჯახი ორი მართლწერით, ან ორი ოჯახი ერთი ტელეფონის ნომრით.',
    'The confirmation waits in the channel queue. An operator picks it up and checks it against the instruction.':
      'დადასტურება არხის რიგში ელოდება. ოპერატორი მას იღებს და ინსტრუქციას ადარებს.',
    'The officer types the declaration number against the payment by hand. The statement line now reads matched.':
      'ოფიცერი დეკლარაციის ნომერს გადახდას ხელით უთანხმებს. ამონაწერის ხაზი ახლა შეჯერებულად იკითხება.',
    'Debt Management Office checks the order against the auction allotment and the bond series, on its own books.':
      'Debt Management Office ორდერს აუქციონის განაწილებასა და ობლიგაციების სერიას საკუთარ წიგნებზე ადარებს.',
    'One line fails the import because of a stray character. A clerk retypes it by hand, which takes another day.':
      'ერთი ხაზი იმპორტს ვერ გადის ზედმეტი სიმბოლოს გამო. მოხელე მას ხელით ხელახლა აკრეფს, რაც კიდევ ერთ დღეს მოითხოვს.',
    'The field office assigns teams to villages and camps. Transport and safe access set the pace: days to weeks.':
      'ადგილობრივი ოფისი სოფლებსა და ბანაკებზე ჯგუფებს ანაწილებს. ტემპს ტრანსპორტი და უსაფრთხო წვდომა განსაზღვრავს: დღეები ან კვირები.',
    'The payment run releases the commitment. The approved amount is paid; the rest returns to the scheme budget.':
      'გადახდების პარტია ვალდებულებას ათავისუფლებს. დამტკიცებული თანხა გადახდილია; დანარჩენი სქემის ბიუჯეტს უბრუნდება.',
    'The request waits in the inspector’s queue. This is a queue, not a hold. Illustrative: about five days here.':
      'მოთხოვნა ინსპექტორის რიგში ელოდება. ეს რიგია და არა დაბლოკვა. საილუსტრაციოდ: აქ დაახლოებით ხუთი დღე.',
    'The treasury posts a paper remittance advice to the supplier. The supplier matches it to its ledger by hand.':
      'ხაზინა მომწოდებელს ქაღალდზე გადახდის ცნობას უგზავნის. მომწოდებელი მას თავის რეესტრთან ხელით ადარებს.',
    'Tranche 1: the treasury files a withdrawal application on paper, with a progress statement and bank details.':
      'ტრანში 1: ხაზინა ქაღალდზე ითხოვს თანხის გამოტანას, მიმდინარეობის ანგარიშითა და საბანკო რეკვიზიტებით.',
    'At 18:00 the bank ledger closes. The bank exports its deposit ledger as a statement file for the back office.':
      '18:00-ზე ბანკის რეესტრი იხურება. ბანკი თავის დეპოზიტების რეესტრს ბექ-ოფისისთვის ამონაწერის ფაილად ექსპორტირებს.',
    'Each region pays its municipalities in its own payment run. The spending itself is excluded from both clocks.':
      'თითოეული რეგიონი მუნიციპალიტეტებს საკუთარ გადახდების პარტიაში უხდის. თავად ხარჯვა ორივე საათიდან გამორიცხულია.',
    'The operator keys the confirmation into the core system by hand. In this example nothing posts automatically.':
      'ოპერატორი დადასტურებას ძირითად სისტემაში ხელით აკრეფს. ამ მაგალითში არაფერი ავტომატურად არ გატარდება.',
    'The owner gets a consolidated cash report built on a position that was already days old when it was prepared.':
      'მფლობელი იღებს ნაღდი ფულის კონსოლიდირებულ ანგარიშს, რომელიც ისეთ პოზიციაზეა აგებული, რომელიც მომზადებისას უკვე დღეების ძველი იყო.',
    'The project runs its own tenders. Where the donor requires it, each large contract also needs a no-objection.':
      'პროექტი საკუთარ ტენდერებს ატარებს. სადაც დონორი ამას მოითხოვს, ყოველ დიდ ხელშეკრულებას არაწინააღმდეგობის თანხმობაც სჭირდება.',
    'The signed paper act goes to the procuring agency by courier. Courier delivery typically takes a day or more.':
      'ხელმოწერილი ქაღალდის აქტი შემსყიდველ უწყებას კურიერით გადაეცემა. კურიერით მიტანა, როგორც წესი, ერთ დღეს ან მეტს მოითხოვს.',
    'Import customs releases the goods. They waited for the whole payment route, and each stage kept its own rules.':
      'საიმპორტო საბაჟო საქონელს ათავისუფლებს. ის მთელ გადახდის გზას ელოდა და თითოეულ ეტაპს თავისი წესები ჰქონდა.',
    'In this example the project reports progress on paper, with beneficiary lists attached: names, IDs, addresses.':
      'ამ მაგალითში პროექტი პროგრესს ქაღალდზე იტყობინება, თან დართული ბენეფიციართა სიებით: სახელები, ID-ები, მისამართები.',
    'Meridian Imports Ltd posts a photocopy of its bank receipt. The copy also takes days to arrive (illustrative).':
      'Meridian Imports Ltd თავისი საბანკო ქვითრის ფოტოასლს ფოსტით აგზავნის. ასლიც დღეებს მოითხოვს (საილუსტრაციო).',
    'The bank checks its payment cut-off time. A payment received after the cut-off waits for the next payment run.':
      'ბანკი გადახდის დახურვის დროს ამოწმებს. დახურვის შემდეგ მიღებული გადახდა მომდევნო გადახდების პარტიას ელოდება.',
    'The bank screens the payer and the payment under its own rules: sanctions, AML checks and the account balance.':
      'ბანკი გადამხდელსა და გადახდას საკუთარი წესებით ამოწმებს: სანქციები, AML შემოწმებები და ანგარიშის ნაშთი.',
    'The funds wait on the designated account. Nothing moves until the budget release is signed. This hold is real.':
      'სახსრები დანიშნულ ანგარიშზე ელოდება. არაფერი გადაადგილდება, სანამ ბიუჯეტის გაცემა ხელმოწერილი არ იქნება. ეს დაბლოკვა რეალურია.',
    'The importer’s bank issues a paper payment confirmation. The buyer collects it and takes it to import customs.':
      'იმპორტიორის ბანკი ქაღალდზე გადახდის დადასტურებას გასცემს. მყიდველი მას იღებს და საიმპორტო საბაჟოში მიაქვს.',
    'The legal unit checks a draft decision on the reduced amount against the scheme rules. Typically several days.':
      'იურიდიული განყოფილება შემცირებულ თანხაზე გადაწყვეტილების პროექტს სქემის წესებს ადარებს. როგორც წესი, რამდენიმე დღე.',
    'The payment message goes to the central bank in Kazakhstan. It accepts messages only before its daily cut-off.':
      'გადახდის შეტყობინება ყაზახეთის ცენტრალურ ბანკს ეგზავნება. ის შეტყობინებებს მხოლოდ დღიურ დახურვამდე იღებს.',
    'The treasury’s cash office books the receipt, unallocated, and prepares a receipts list for Revenue Authority.':
      'ხაზინის სალაროს ოფისი ჩარიცხვას გაუნაწილებლად ატარებს და Revenue Authority-სთვის ჩარიცხვების სიას ამზადებს.',
    'After the next batch, a registry notice goes to the debt office as a document. It carries no payment reference.':
      'მომდევნო პარტიის შემდეგ რეესტრის შეტყობინება ვალის მართვის ოფისს დოკუმენტად გადაეცემა. მასში გადახდის მითითება არ არის.',
    'Overnight Central Bank reconciles its settlement account and its CBDC ledger. The CBDC ledger reopens at 09:00.':
      'ღამით ცენტრალური ბანკი თავის ანგარიშსწორების ანგარიშსა და CBDC რეესტრს ათანხმებს. CBDC რეესტრი 09:00-ზე ხელახლა იხსნება.',
    'The ministry’s legal desk signs the reply. The letter is the decision; the spreadsheet is not a legal document.':
      'სამინისტროს იურიდიული განყოფილება პასუხს ხელს აწერს. წერილი არის გადაწყვეტილება; ცხრილი იურიდიული დოკუმენტი არ არის.',
    'The reference is copied by hand into the bank’s free-text field. One typo later leaves the payment unallocated.':
      'მითითება ხელით გადაიტანება ბანკის თავისუფალი ტექსტის ველში. ერთი შეცდომა გადახდას გაუნაწილებლად ტოვებს.',
    'Treasury reconciles the workbook. Cut-off times, value dates and FX rates taken on different days do not match.':
      'ხაზინა სამუშაო წიგნს ათანხმებს. სხვადასხვა დღეს აღებული დახურვის დროები, ვალუტირების თარიღები და სავალუტო კურსები არ ემთხვევა.',
    '1 household has no ID document. The form has no box for other proof, so it cannot be registered and is left off.':
      '1 შინამეურნეობას ID დოკუმენტი არ აქვს. ფორმაში სხვა დადასტურებისთვის გრაფა არ არის, ამიტომ მისი რეგისტრაცია შეუძლებელია და გამოტოვებულია.',
    '2 of 5 · Accept. The USD anchor accepts the $96,000 on its reserve account. AFC holds no funds; the anchor does.':
      '2 / 5 · მიღება. USD ანკერი $96,000-ს თავის სარეზერვო ანგარიშზე იღებს. AFC სახსრებს არ ფლობს; ანკერი ფლობს.',
    'Records that do not match come back as a file. The agency fixes each one by hand and sends a small second batch.':
      'შეუსაბამო ჩანაწერები ფაილად ბრუნდება. უწყება თითოეულს ხელით ასწორებს და მცირე მეორე პარტიას აგზავნის.',
    'Region 3 books the money to its budget line and releases the hold. It pays its municipalities from the next run.':
      'რეგიონი 3 ფულს თავის საბიუჯეტო მუხლზე ატარებს და დაბლოკვას ხსნის. მუნიციპალიტეტებს შემდეგი პარტიიდან უხდის.',
    'Regional summaries reach the ministry in different formats: PDF, spreadsheet or paper. Some of them arrive late.':
      'რეგიონული შეჯამებები სამინისტროს სხვადასხვა ფორმატით აღწევს: PDF, ცხრილი ან ქაღალდი. ზოგი გვიან მოდის.',
    'The bank pays $150 to every matched record, the duplicate included. The rejected person gets nothing this month.':
      'ბანკი ყოველ შეჯერებულ ჩანაწერს $150-ს უხდის, დუბლიკატის ჩათვლით. უარყოფილი პირი ამ თვეს არაფერს იღებს.',
    'The ministry files the paper case. The audit office may sample it later, and the evidence is rebuilt from paper.':
      'სამინისტრო ქაღალდის საქმეს აფორმებს. აუდიტის სამსახურმა შეიძლება მოგვიანებით შერჩევით შეამოწმოს, და მტკიცებულება ქაღალდიდან აღდგება.',
    'The ministry orders an on-site check by an accredited verifier: a paper order with the claim and the meter list.':
      'სამინისტრო აკრედიტებულ ვერიფიკატორს ადგილზე შემოწმებას ავალებს: ქაღალდზე ბრძანება განაცხადითა და მრიცხველების სიით.',
    'The treasury checks the appropriation, the budget line and the ministry’s monthly ceiling in its finance system.':
      'ხაზინა თავის ფინანსურ სისტემაში ამოწმებს ასიგნებას, საბიუჯეტო მუხლსა და სამინისტროს თვიურ ზღვარს.',
    'A second clerk checks the list against the sign-off sheet, page by page (four-eyes rule), and initials each page.':
      'მეორე მოხელე სიას ხელმოწერის ფურცელს ადარებს, გვერდ-გვერდ (ოთხი თვალის პრინციპი) და ყოველ გვერდს ინიციალებით აწერს ხელს.',
    'Bank A checks its intraday liquidity limit. The central bank’s ledger closed at 17:00, so nothing can go out now.':
      'ბანკი A თავის შიდადღიურ ლიკვიდობის ლიმიტს ამოწმებს. ცენტრალური ბანკის რეესტრი 17:00-ზე დაიხურა, ამიტომ ახლა არაფერი გავა.',
    'Central Bank checks the participant limit and the prefunded balance on the settlement account, on its own ledger.':
      'ცენტრალური ბანკი მონაწილის ლიმიტსა და ანგარიშსწორების ანგარიშზე წინასწარ დაფინანსებულ ნაშთს საკუთარ რეესტრზე ამოწმებს.',
    'Region 3 cannot match the payment to a budget line and keeps the money on hold. The other regions matched theirs.':
      'რეგიონი 3 გადახდას საბიუჯეტო მუხლს ვერ უთანხმებს და ფულს დაბლოკილს ტოვებს. სხვა რეგიონებმა თავიანთი შეათანხმეს.',
    'The agency sends a paper copy of the signed contract and the milestone schedule to the treasury by internal mail.':
      'უწყება ხაზინას შიდა ფოსტით უგზავნის ხელმოწერილი ხელშეკრულებისა და ეტაპების გრაფიკის ქაღალდის ასლს.',
    'The answer returns to the registry as a document. The registry keys the account number into its register by hand.':
      'პასუხი რეესტრს დოკუმენტად უბრუნდება. რეესტრი ანგარიშის ნომერს თავის რეესტრში ხელით აკრეფს.',
    'The bank reserves €1,200,000 on the company’s account until its next payment batch. This is a real hold of funds.':
      'ბანკი კომპანიის ანგარიშზე €1,200,000-ს იჯავშნის მომდევნო გადახდების პარტიამდე. ეს სახსრების რეალური დაბლოკვაა.',
    'The donor finds names missing from a list and asks the project to fix it. The project corrects the lists by hand.':
      'დონორი სიაში სახელების ნაკლებობას პოულობს და პროექტს გასწორებას სთხოვს. პროექტი სიებს ხელით ასწორებს.',
    'The importer’s bank files its screening record for its own regulator. The exporter’s bank never sees this record.':
      'იმპორტიორის ბანკი თავის შემოწმების ჩანაწერს საკუთარი რეგულატორისთვის ინახავს. ექსპორტიორის ბანკი ამ ჩანაწერს არასოდეს ხედავს.',
    'The prefunded amount sits in the settlement account. It stays idle until the central bank issues CBDC against it.':
      'წინასწარ დაფინანსებული თანხა ანგარიშსწორების ანგარიშზე დევს. ის უმოქმედო რჩება, სანამ ცენტრალური ბანკი მის წინააღმდეგ CBDC-ს გასცემს.',
    'The treasury’s budget office checks that the scheme line has room for the claimed amount. Typically a day or two.':
      'ხაზინის საბიუჯეტო ოფისი ამოწმებს, რომ სქემის მუხლს მოთხოვნილი თანხისთვის ადგილი აქვს. როგორც წესი, ერთი-ორი დღე.',
    'Tranche 2: the same loop repeats. Application, review, conversion, budget release, and another report with names.':
      'ტრანში 2: იგივე ციკლი მეორდება. განაცხადი, განხილვა, კონვერტაცია, ბიუჯეტის გაცემა და კიდევ ერთი ანგარიში სახელებით.',
    'Tranche 3: the same loop repeats. Application, review, conversion, budget release, and another report with names.':
      'ტრანში 3: იგივე ციკლი მეორდება. განაცხადი, განხილვა, კონვერტაცია, ბიუჯეტის გაცემა და კიდევ ერთი ანგარიში სახელებით.',
    'Bank 2 checks its own ledger. A second officer signs off the corrected statement, which goes out the next morning.':
      'ბანკი 2 თავის რეესტრს ამოწმებს. მეორე ოფიცერი შესწორებულ ამონაწერს ხელს აწერს, რომელიც მომდევნო დილით გადის.',
    'Replies come back over two days as PDFs, spreadsheets and e-mails. Each bank uses its own format and its own time.':
      'პასუხები ორი დღის განმავლობაში PDF-ების, ცხრილებისა და ელფოსტების სახით ბრუნდება. თითოეული ბანკი საკუთარ ფორმატსა და დროს იყენებს.',
    'The appeal period runs. Illustrative: two weeks. No appeal is filed here; an appeal would be reviewed by a person.':
      'გასაჩივრების ვადა გრძელდება. საილუსტრაციოდ: ორი კვირა. აქ საჩივარი არ შედის; საჩივარს ადამიანი განიხილავდა.',
    'The bank debits Meridian Imports Ltd and queues the payment. This is not a hold: customs has received nothing yet.':
      'ბანკი Meridian Imports Ltd-ს ანგარიშს დებეტავს და გადახდას რიგში აყენებს. ეს დაბლოკვა არ არის: საბაჟოს ჯერ არაფერი მიუღია.',
    'The claim waits in the queue. An officer later searches the archive for the payment evidence. Illustrative: weeks.':
      'განაცხადი რიგში ელოდება. ოფიცერი მოგვიანებით არქივში გადახდის მტკიცებულებას ეძებს. საილუსტრაციოდ: კვირები.',
    'The household without ID receives nothing. Their re-check request is still in the paper queue at the field office.':
      'ID-ის გარეშე შინამეურნეობა არაფერს იღებს. მათი ხელახალი შემოწმების მოთხოვნა ადგილობრივი ოფისის ქაღალდის რიგში რჩება.',
    'The invoice page is missing. Customs returns the declaration by e-mail. Nothing moves until the file is corrected.':
      'ინვოისის გვერდი აკლია. საბაჟო დეკლარაციას ელფოსტით აბრუნებს. არაფერი გადაადგილდება, სანამ ფაილი არ გასწორდება.',
    'The registry logs the application, stamps the receipt date and opens a file. The file waits in the registry queue.':
      'რეესტრი განაცხადს არეგისტრირებს, მიღების თარიღს ბეჭდავს და საქმეს ხსნის. საქმე რეესტრის რიგში ელოდება.',
    'The treasury enters a budget commitment for €1,200,000. No cash moves; the amount is unavailable for other claims.':
      'ხაზინა €1,200,000-ის საბიუჯეტო ვალდებულებას შეაქვს. ნაღდი ფული არ გადაადგილდება; თანხა სხვა განაცხადებისთვის მიუწვდომელია.',
    'Where the procedure requires it, a senior officer checks the paper file and co-signs it. Files move between desks.':
      'სადაც პროცედურა მოითხოვს, უფროსი ოფიცერი ქაღალდის საქმეს ამოწმებს და თანაგვერდს ხელს აწერს. საქმეები მაგიდებს შორის მოძრაობს.',
    '4 of 5 · Accept and convert. The GEL anchor accepts ArosCoin and converts it into GEL at its own illustrative rate.':
      '4 / 5 · მიღება და კონვერტაცია. GEL ანკერი ArosCoin-ს იღებს და GEL-ად აკონვერტირებს საკუთარი საილუსტრაციო კურსით.',
    'At 17:30 Bank A asks to move €5,000,000 from its deposit ledger to the CBDC ledger. Two ledgers, two sets of hours.':
      '17:30-ზე ბანკი A €5,000,000-ის გადატანას ითხოვს თავისი დეპოზიტების რეესტრიდან CBDC რეესტრში. ორი რეესტრი, ორი სამუშაო საათი.',
    'State Treasury keeps $4,000,000 reserved on its own books. The reservation is real, though the money has not moved.':
      'State Treasury თავის წიგნებზე $4,000,000-ს დაჯავშნილად ინახავს. დაჯავშნა რეალურია, თუმცა ფული არ გადაადგილებულა.',
    'The bank looks up the transfer in its own system and prints a payment slip. Illustrative: one to two business days.':
      'ბანკი გადარიცხვას თავის სისტემაში პოულობს და გადახდის ქვითარს ბეჭდავს. საილუსტრაციოდ: ერთი-ორი სამუშაო დღე.',
    'The district office checks the forms against the village lists. Missing forms go back to the field team by courier.':
      'რაიონის ოფისი ფორმებს სოფლების სიებს ადარებს. აკლია ფორმები ადგილობრივ ჯგუფს კურიერით უბრუნდება.',
    'The ministry re-keys the verified figure by hand into its own spreadsheet. Nothing is linked to the company’s data.':
      'სამინისტრო დადასტურებულ მაჩვენებელს საკუთარ ცხრილში ხელით აკრეფს. არაფერი უკავშირდება კომპანიის მონაცემებს.',
    'The supplier sends its invoice separately, on paper, by post. Nobody tracks it between the supplier and the agency.':
      'მომწოდებელი ინვოისს ცალკე, ქაღალდზე, ფოსტით აგზავნის. მომწოდებელსა და უწყებას შორის მას არავინ აკონტროლებს.',
    'The verifier fixes the visit date with the plant by phone, with the ministry in copy. Illustrative: about ten days.':
      'ვერიფიკატორი ვიზიტის თარიღს ობიექტთან ტელეფონით თანხმდება, სამინისტროს ასლით. საილუსტრაციოდ: დაახლოებით ათი დღე.',
    '€20,000,000 reaches each regional treasury in the payment run. The reference is a short code, not the notice number.':
      '€20,000,000 გადახდების პარტიაში თითოეულ რეგიონულ ხაზინას აღწევს. მითითება მოკლე კოდია და არა შეტყობინების ნომერი.',
    'A copy goes by e-mail to speed things up. The ministry will not act on an e-mail copy; the paper original is needed.':
      'ელფოსტით ასლიც იგზავნება პროცესის დასაჩქარებლად. სამინისტრო ელფოსტის ასლზე მოქმედებას არ დაიწყებს; ქაღალდის ორიგინალია საჭირო.',
    'Bank 2 compares the order’s signatures with its specimen cards and checks that Sub B’s director is still authorised.':
      'ბანკი 2 ორდერის ხელმოწერებს ნიმუშების ბარათებს ადარებს და ამოწმებს, რომ Sub B-ის დირექტორს ჯერ კიდევ აქვს უფლებამოსილება.',
    'Settlement starts: the importer’s bank pays the central bank in Kazakhstan on its own books. The buyer’s block ends.':
      'ანგარიშსწორება იწყება: იმპორტიორის ბანკი ყაზახეთის ცენტრალურ ბანკს საკუთარ წიგნებზე უხდის. მყიდველის დაბლოკვა მთავრდება.',
    'The agency returns a compliance note: procurement, audit and beneficiary-feedback rules, attached to each agreement.':
      'უწყება შესაბამისობის ჩანაწერს აბრუნებს: შესყიდვების, აუდიტისა და ბენეფიციართა უკუკავშირის წესები, თითოეულ შეთანხმებაზე დართული.',
    'The ministry’s finance office checks the bank’s totals by hand against its own list, then enters them in the ledger.':
      'სამინისტროს ფინანსთა ოფისი ბანკის ჯამებს ხელით ადარებს საკუთარ სიას, შემდეგ კი რეესტრში შეაქვს.',
    'At the monthly review meeting the rejected records are discussed. In this example the duplicate is not on the agenda.':
      'თვიური განხილვის შეხვედრაზე უარყოფილი ჩანაწერები განიხილება. ამ მაგალითში დუბლიკატი დღის წესრიგში არ არის.',
    'Bank A approves the request internally. As is typical for treasury payments, a second approver signs off (four-eyes).':
      'ბანკი A მოთხოვნას შიგნით ამტკიცებს. როგორც სახაზინო გადახდებისთვის ჩვეულებრივია, მეორე დამმტკიცებელი ხელს აწერს (ოთხი თვალის პრინციპი).',
    'Dual control: one officer prepares the payment file, a second officer approves it. Both sign on paper before release.':
      'ორმაგი კონტროლი: ერთი ოფიცერი გადახდის ფაილს ამზადებს, მეორე ამტკიცებს. გაცემამდე ორივე ქაღალდზე ხელს აწერს.',
    'Paid about a day after the work was done, mostly the site visit (illustrative). Milestones 2–3 follow the same route.':
      'გადახდა სამუშაოს დასრულებიდან დაახლოებით ერთი დღის შემდეგ, ძირითადად ადგილზე ვიზიტის გამო (საილუსტრაციო). ეტაპები 2–3 იმავე გზით მიჰყვება.',
    'The bank sends its payment files to the auditor as CSV files by e-mail. They are often produced by hand, weeks later.':
      'ბანკი გადახდების ფაილებს აუდიტორს CSV ფაილებად ელფოსტით უგზავნის. ისინი ხშირად ხელითაა მომზადებული, კვირების შემდეგ.',
    'The donor holds the next tranche until it reads and accepts the report. This is a real hold: the money has not moved.':
      'დონორი შემდეგ ტრანშს აკავებს, სანამ ანგარიშს არ წაიკითხავს და არ მიიღებს. ეს რეალური დაბლოკვაა: ფული არ გადაადგილებულა.',
    'The legal desk checks the act against the contract terms and the milestone schedule. A lawyer reads the file by hand.':
      'იურიდიული განყოფილება აქტს ხელშეკრულების პირობებსა და ეტაპების გრაფიკს ადარებს. იურისტი საქმეს ხელით კითხულობს.',
    'The ministry signs off the list. The decision is the ministry’s, on its own data. The bank has not seen the list yet.':
      'სამინისტრო სიას ამტკიცებს. გადაწყვეტილება სამინისტროსია, მისსავე მონაცემებზე. ბანკს სია ჯერ არ უნახავს.',
    'Treasury queries Bank 2: its PDF total differs from Sub B’s ledger by a blocked amount. The query waits for the bank.':
      'ხაზინა ბანკ 2-ს ეკითხება: მისი PDF ჯამი Sub B-ის რეესტრისგან დაბლოკილი თანხით განსხვავდება. შეკითხვა ბანკს ელოდება.',
    'Each regional treasury logs the notice in a paper register and files the original. Nothing is entered in a system yet.':
      'თითოეული რეგიონული ხაზინა შეტყობინებას ქაღალდის რეესტრში არეგისტრირებს და ორიგინალს ინახავს. სისტემაში ჯერ არაფერი შეიტანება.',
    'Each subsidiary books the loan in its own system. The paper trail is filed separately by each bank and by the holding.':
      'თითოეული შვილობილი კომპანია სესხს საკუთარ სისტემაში ატარებს. ქაღალდის კვალს ცალ-ცალკე ინახავს თითოეული ბანკი და ჰოლდინგი.',
    'Meridian Imports Ltd brings the paper proof to the customs office. The goods have been in the yard since they arrived.':
      'Meridian Imports Ltd ქაღალდზე დადასტურებას საბაჟო ოფისს მიუტანს. საქონელი ეზოში მისვლის მომენტიდან დგას.',
    'Port Customs Office keeps the goods in its yard. This hold is real: the goods cannot move until customs releases them.':
      'Port Customs Office საქონელს თავის ეზოში ინახავს. ეს დაბლოკვა რეალურია: საქონელი ვერ გადაადგილდება, სანამ საბაჟო არ გაათავისუფლებს.',
    'State Treasury registers the commitment in its budget system and reserves the limit. A book entry: no money has moved.':
      'State Treasury ვალდებულებას თავის საბიუჯეტო სისტემაში არეგისტრირებს და ლიმიტს იჯავშნის. საბუღალტრო ჩანაწერი: ფული არ გადაადგილებულა.',
    'The company’s statement shows the amount as reserved, so the payment looks made. Nothing has reached the treasury yet.':
      'კომპანიის ამონაწერი თანხას დაჯავშნილად აჩვენებს, ამიტომ გადახდა შესრულებულად ჩანს. ხაზინას ჯერ არაფერი მიუღია.',
    'The corrected invoice arrives by post. The review starts again at the first desk, so the act is checked a second time.':
      'შესწორებული ინვოისი ფოსტით მოდის. განხილვა პირველ მაგიდაზე თავიდან იწყება, ამიტომ აქტი მეორედ მოწმდება.',
    'The registry finds the calibration certificates missing. A letter asks for them, and the file stops until they arrive.':
      'რეესტრი კალიბრაციის სერტიფიკატების არარსებობას აღმოაჩენს. წერილი მათ ითხოვს და საქმე ჩერდება, სანამ ისინი არ მივა.',
    'The risk system selects the shipment for physical inspection or lets it through. The selection rules are customs’ own.':
      'რისკის სისტემა გზავნილს ფიზიკური შემოწმებისთვის ირჩევს ან უშვებს. შერჩევის წესები საბაჟოს საკუთარია.',
    'The settlement bank checks liquidity, sanctions on the debt office’s account and the payout route, on its own systems.':
      'ანგარიშსწორების ბანკი ლიკვიდობას, ვალის მართვის ოფისის ანგარიშის სანქციებსა და გაცემის გზას საკუთარ სისტემებში ამოწმებს.',
    'The treasury checks the order against the commitment and the signatures on file. A mismatch goes back to the ministry.':
      'ხაზინა ორდერს ვალდებულებასა და ფაილში არსებულ ხელმოწერებს ადარებს. შეუსაბამობა სამინისტროს უბრუნდება.',
    'An officer reviews the flagged items and works out the tax due: €1,200,000. Review time is illustrative: days or weeks.':
      'ოფიცერი მონიშნულ პუნქტებს განიხილავს და გადასახდელ გადასახადს ითვლის: €1,200,000. განხილვის დრო საილუსტრაციოა: დღეები ან კვირები.',
    'At the next audit, outside this clock, the auditor collects the lists, bank advice and sales reports from the ministry.':
      'მომდევნო აუდიტზე, ამ საათის გარეთ, აუდიტორი სამინისტროსგან სიებს, ბანკის ცნობებსა და გაყიდვების ანგარიშებს აგროვებს.',
    'Bank 1 confirms by e-mail. Treasury matches the credit to the paper order by hand, using the reference Bank 2 typed in.':
      'ბანკი 1 ელფოსტით ადასტურებს. ხაზინა ჩარიცხვას ქაღალდის ორდერს ხელით ადარებს, ბანკ 2-ის მიერ აკრეფილი მითითებით.',
    'Bank 2 submits the payment to the clearing system. The batch closes at a fixed time, and this payment arrives after it.':
      'ბანკი 2 გადახდას კლირინგულ სისტემას წარუდგენს. პარტია ფიქსირებულ დროს იხურება და ეს გადახდა მის შემდეგ მოდის.',
    'Branch staff print the exceptions list and re-key the corrections by hand. The file is run again the next business day.':
      'ფილიალის თანამშრომლები გამონაკლისების სიას ბეჭდავენ და შესწორებებს ხელით ხელახლა აკრეფენ. ფაილი მომდევნო სამუშაო დღეს თავიდან გაიშვება.',
    'Each donor checks its own mandate, budget line and emergency eligibility. This takes days to weeks and varies by donor.':
      'თითოეული დონორი საკუთარ მანდატს, საბიუჯეტო მუხლსა და საგანგებო უფლებამოსილებას ამოწმებს. ეს დღეებს ან კვირებს მოითხოვს და დონორის მიხედვით განსხვავდება.',
    'Legal drafts the intra-group loan agreement. Both subsidiaries’ directors sign paper originals, which are kept on file.':
      'იურიდიული განყოფილება ჯგუფშიდა სესხის ხელშეკრულებას ადგენს. ორივე შვილობილი კომპანიის დირექტორები ქაღალდის ორიგინალებს აწერენ ხელს, რომლებიც ფაილში ინახება.',
    'The bank sends a statement line to the company, on paper or as a PDF. The company reconciles it against its own ledger.':
      'ბანკი კომპანიას ამონაწერის ხაზს ქაღალდზე ან PDF-ად უგზავნის. კომპანია მას საკუთარ რეესტრთან ათანხმებს.',
    'The central bank in Georgia runs the same end-of-day match on its side. Each bank keeps its own records of the payment.':
      'საქართველოს ცენტრალური ბანკი თავის მხარეს ასრულებს დღის ბოლოს იმავე შეჯერებას. თითოეული ბანკი გადახდის საკუთარ ჩანაწერებს ინახავს.',
    'The finance officer returns the invoice to the supplier by letter. A person decides; nothing is rejected automatically.':
      'ფინანსური ოფიცერი ინვოისს მომწოდებელს წერილით უბრუნებს. წყვეტს ადამიანი; არაფერი ავტომატურად არ უარყოფილია.',
    'The rejected person calls the helpline. The call is logged on a paper form, not in the bank’s system or the ministry’s.':
      'უარყოფილი პირი ცხელ ხაზზე რეკავს. ზარი ქაღალდის ფორმაზე აღირიცხება და არა ბანკის ან სამინისტროს სისტემაში.',
    '4 of 5 · Accept and convert. The payout anchor accepts ArosCoin and converts it into EUR, 1 = 1. AFC checks its reserve.':
      '4 / 5 · მიღება და კონვერტაცია. გამცემი ანკერი ArosCoin-ს იღებს და EUR-ად აკონვერტირებს, 1 = 1. AFC მის რეზერვს ამოწმებს.',
    'A second officer keys the order into the corporate banking system and approves it. Two people must act on every payment.':
      'მეორე ოფიცერი ორდერს კორპორატიულ საბანკო სისტემაში აკრეფს და ამტკიცებს. ყოველ გადახდაზე ორი ადამიანი უნდა იმოქმედოს.',
    'At the morning window the payment message goes to the settlement bank in the GEL market. Each bank keeps its own ledger.':
      'დილის ფანჯარაში გადახდის შეტყობინება GEL ბაზრის ანგარიშსწორების ბანკს ეგზავნება. თითოეული ბანკი თავის რეესტრს ინახავს.',
    'Atlas Trading Ltd files the return with Revenue Authority, online or on paper, depending on the country and the company.':
      'Atlas Trading Ltd დეკლარაციას Revenue Authority-ში წარადგენს, ონლაინ ან ქაღალდზე, ქვეყნისა და კომპანიის მიხედვით.',
    'Bank 1 checks the beneficiary name and account and runs sanctions screening. It then credits Sub A after its own checks.':
      'ბანკი 1 ბენეფიციარის სახელსა და ანგარიშს ამოწმებს და სანქციების შემოწმებას ატარებს. შემდეგ საკუთარი შემოწმებების შემდეგ Sub A-ს რიცხავს.',
    'Customs writes to Meridian Imports Ltd by post and asks for the bank’s reference. The letter takes a few days to arrive.':
      'საბაჟო Meridian Imports Ltd-ს ფოსტით სწერს და ბანკის მითითებას ითხოვს. წერილი რამდენიმე დღეში აღწევს.',
    'Riverside Steel is paid. The evidence sits in paper files at three offices: the ministry, the verifier and the treasury.':
      'Riverside Steel-ს უხდიან. მტკიცებულება ქაღალდის ფაილებშია სამ ოფისში: სამინისტროში, ვერიფიკატორთან და ხაზინაში.',
    'The bank nets the day’s payments in its batch to the settlement system. Some payments take a day to show on the account.':
      'ბანკი დღის გადახდებს თავის პარტიაში ანგარიშსწორების სისტემაში აჯამებს. ზოგი გადახდა ანგარიშზე ერთი დღით გვიან ჩანს.',
    'The finance team collects invoices, payroll and bank data, often with an outside accountant. Illustrative: about a week.':
      'ფინანსური გუნდი ინვოისებს, ხელფასებსა და საბანკო მონაცემებს აგროვებს, ხშირად გარე ბუღალტერთან ერთად. საილუსტრაციოდ: დაახლოებით ერთი კვირა.',
    'The FX desk executes USD → GEL at its own rate, within its own limits. The conversion is the settlement bank’s decision.':
      'სავალუტო განყოფილება USD → GEL-ს საკუთარი კურსით ასრულებს, საკუთარ ლიმიტებში. კონვერტაცია ანგარიშსწორების ბანკის გადაწყვეტილებაა.',
    'The same allocation also goes by e-mail as a spreadsheet. It is a working copy; the signed paper order is the reference.':
      'იგივე განაწილება ცხრილადაც ელფოსტით იგზავნება. ის სამუშაო ასლია; ხელმოწერილი ქაღალდის ორდერი საორიენტაციო დოკუმენტია.',
    'The shop sends its sales report by post or e-mail. The bank checks each sale against the permitted-use list, in a batch.':
      'მაღაზია გაყიდვების ანგარიშს ფოსტით ან ელფოსტით აგზავნის. ბანკი ყოველ გაყიდვას დაშვებული გამოყენების სიას პარტიულად ადარებს.',
    'The tax team checks the interest rate on the intra-group loan against transfer-pricing rules. Typically one to two days.':
      'საგადასახადო გუნდი ჯგუფშიდა სესხის საპროცენტო განაკვეთს ტრანსფერული ფასწარმოქმნის წესებს ადარებს. როგორც წესი, ერთი-ორი დღე.',
    'The treasury matches the returned amount to the bank statement by hand. Small differences are chased by e-mail for days.':
      'ხაზინა დაბრუნებულ თანხას საბანკო ამონაწერს ხელით ადარებს. მცირე სხვაობებს ელფოსტით დღეების განმავლობაში ადევნებენ.',
    'Treasury staff load the statement, the payment advice and the registry notice into a spreadsheet and match them by hand.':
      'ხაზინის თანამშრომლები ამონაწერს, გადახდის ცნობასა და რეესტრის შეტყობინებას ცხრილში იტვირთავენ და ხელით ათანხმებენ.',
    'Donors pledge by letter. Each pledge carries its own conditions: reporting, currency, eligibility and a release schedule.':
      'დონორები გარანტიებს წერილით აცხადებენ. თითოეულ გარანტიას საკუთარი პირობები აქვს: ანგარიშგება, ვალუტა, უფლებამოსილება და გაცემის გრაფიკი.',
    'The accountant in Northern Region phones the ministry about a budget code. The call is noted in a diary, not in a system.':
      'Northern Region-ის ბუღალტერი სამინისტროს საბიუჯეტო კოდის შესახებ ურეკავს. ზარი დღიურში აღირიცხება და არა სისტემაში.',
    'The bank checks the beneficiary account and the file format. Each clearing window has a cut-off time that varies by bank.':
      'ბანკი ბენეფიციარის ანგარიშსა და ფაილის ფორმატს ამოწმებს. ყოველ კლირინგულ ფანჯარას დახურვის დრო აქვს, რომელიც ბანკის მიხედვით განსხვავდება.',
    'The bank credits the company’s account. Where the payment reference is missing or wrong, staff match the payment by hand.':
      'ბანკი კომპანიის ანგარიშს რიცხავს. სადაც გადახდის მითითება აკლია ან არასწორია, თანამშრომლები გადახდას ხელით ათანხმებენ.',
    'The bank matches the batch to accounts, record by record. A name or birth date that differs from the account is rejected.':
      'ბანკი პარტიას ანგარიშებს ჩანაწერ-ჩანაწერ ადარებს. სახელი ან დაბადების თარიღი, რომელიც ანგარიშისგან განსხვავდება, უარყოფილია.',
    'The bond is credited on the registry’s books. The debt office has not been told, and cash and bond are still not matched.':
      'ობლიგაცია რეესტრის წიგნებში ჩაირიცხა. ვალის მართვის ოფისს ეს არ შეატყობინეს და ნაღდი ფული და ობლიგაცია ჯერ კიდევ არ არის შეჯერებული.',
    'The consolidated report goes to the audit office, on paper and as a PDF. The audit office sits outside the payment chain.':
      'კონსოლიდირებული ანგარიში აუდიტის სამსახურს ქაღალდზე და PDF-ად გადაეცემა. აუდიტის სამსახური გადახდის ჯაჭვის გარეთაა.',
    'The finance desk compares the invoice with the act and finds that the quantities do not match. A finance officer decides.':
      'ფინანსური განყოფილება ინვოისს აქტს ადარებს და პოულობს, რომ რაოდენობები არ ემთხვევა. წყვეტს ფინანსური ოფიცერი.',
    'The officer searches the ministry’s own grants register for other public money on the same project. The search is manual.':
      'ოფიცერი სამინისტროს საკუთარ გრანტების რეესტრში ეძებს სხვა საჯარო ფულს იმავე პროექტზე. ძიება ხელითაა.',
    'The order waits in the treasury’s next payment batch. Batches often run weekly or monthly. The commitment stays in place.':
      'ორდერი ხაზინის შემდეგ გადახდების პარტიაში ელოდება. პარტიები ხშირად ყოველკვირეულად ან ყოველთვიურად სრულდება. ვალდებულება ძალაში რჩება.',
    'The treasury confirms the commitment to the ministry by letter. It stays in place until the payment is made or cancelled.':
      'ხაზინა სამინისტროს ვალდებულებას წერილით უდასტურებს. ის ძალაში რჩება, სანამ გადახდა არ შესრულდება ან არ გაუქმდება.',
    'Treasury keeps a sheet of each bank’s format and cut-off time, and updates it by hand whenever a bank changes its format.':
      'ხაზინა ინახავს ცხრილს ყოველი ბანკის ფორმატისა და დახურვის დროით და ხელით ანახლებს, როცა ბანკი ფორმატს ცვლის.',
    '4 of 5 · Accept and convert. The output anchor on the supplier’s bank leg accepts ArosCoin and converts it 1 = 1 into USD.':
      '4 / 5 · მიღება და კონვერტაცია. მომწოდებლის ბანკის ნაწილის გამცემი ანკერი ArosCoin-ს იღებს და 1 = 1 აკონვერტირებს USD-ად.',
    'A desk officer checks the forms, the spreadsheet arithmetic and the eligible period. Meters cannot be checked from a desk.':
      'ოფიციალური ოფიცერი ფორმებს, ცხრილის არითმეტიკასა და უფლებამოსილ პერიოდს ამოწმებს. მრიცხველების შემოწმება მაგიდიდან შეუძლებელია.',
    'A household without ID can ask the field office to re-check. The request is written on paper and waits for the next visit.':
      'ID-ის გარეშე შინამეურნეობას შეუძლია ადგილობრივი ოფისისგან ხელახალი შემოწმება სთხოვოს. მოთხოვნა ქაღალდზე იწერება და შემდეგ ვიზიტს ელოდება.',
    'Import customs in Kazakhstan examines the declaration. It will not release the goods until it sees paper proof of payment.':
      'საიმპორტო საბაჟო ყაზახეთში დეკლარაციას განიხილავს. საქონელს არ გაათავისუფლებს, სანამ გადახდის ქაღალდზე დადასტურებას არ ნახავს.',
    'Next morning the registry and the custodian reconcile their holdings by file, in batch. Neither file contains the payment.':
      'მომდევნო დილით რეესტრი და კასტოდიანი თავიანთ ფლობას ფაილით, პარტიულად ათანხმებენ. არცერთ ფაილში გადახდა არ არის.',
    'One name does not match its account and is rejected. The same person, listed twice under two spellings, passes both times.':
      'ერთი სახელი ანგარიშს არ ემთხვევა და უარყოფილია. იგივე პირი, ორჯერ ჩამოწერილი ორი მართლწერით, ორივეჯერ გადის.',
    'Riverside Steel posts the paper application to the ministry registry: 30,000 t CO2e at €40 per tonne, €1,200,000 in total.':
      'Riverside Steel სამინისტროს რეესტრში ქაღალდზე განაცხადს უგზავნის: 30,000 t CO2e €40-ად ტონაზე, სულ €1,200,000.',
    'The bank gives Meridian Imports Ltd a stamped paper proof of payment at its branch. The proof is paper; no system sees it.':
      'ბანკი Meridian Imports Ltd-ს ფილიალში ბეჭდიან ქაღალდზე გადახდის დადასტურებას აძლევს. დადასტურება ქაღალდზეა; არცერთი სისტემა მას ვერ ხედავს.',
    'The central bank in Kazakhstan applies its own rulebook: liquidity, limits, sanctions screening and its own finality rule.':
      'ყაზახეთის ცენტრალური ბანკი საკუთარ წესებს იყენებს: ლიკვიდობა, ლიმიტები, სანქციების შემოწმება და საკუთარი საბოლოობის წესი.',
    'The exporter’s bank closes its file: the credit, the invoice and the release are matched by hand. Typically a day or more.':
      'ექსპორტიორის ბანკი თავის ფაილს ხურავს: ჩარიცხვა, ინვოისი და გაცემა ხელით ათანხმდება. როგორც წესი, ერთი დღე ან მეტი.',
    'The investor’s bank releases its block and posts the debit on the client’s account. The client’s money has left its books.':
      'ინვესტორის ბანკი თავის დაბლოკვას ხსნის და კლიენტის ანგარიშზე დებეტს ატარებს. კლიენტის ფული მის წიგნებს ტოვებს.',
    'The payment misses the same-day cut-off and waits overnight for the next settlement window (illustrative: about 14 hours).':
      'გადახდა ერთდღიან დახურვას ვერ ასწრებს და ღამით მომდევნო ანგარიშსწორების ფანჯარას ელოდება (საილუსტრაციოდ: დაახლოებით 14 საათი).',
    'The person who was left out queues at the ministry office to appeal. Their payment is on hold until the appeal is decided.':
      'გამოტოვებული პირი სამინისტროს ოფისში გასაჩივრებისთვის რიგში დგას. მისი გადახდა დაბლოკილია, სანამ საჩივარი არ გადაწყდება.',
    'The treasury registers the agreement after checking it against Country A’s aid and debt rules. The time varies by country.':
      'ხაზინა შეთანხმებას არეგისტრირებს, მას Country A-ს დახმარებისა და ვალის წესებს ადარებს. დრო ქვეყნის მიხედვით განსხვავდება.',
    'Bank 2 reserves $2,000,000 on Sub B’s account until the payment is sent. The money is still Sub B’s, but it cannot be used.':
      'ბანკი 2 Sub B-ის ანგარიშზე $2,000,000-ს იჯავშნის, სანამ გადახდა გაიგზავნება. ფული ისევ Sub B-ისაა, მაგრამ მისი გამოყენება შეუძლებელია.',
    'Each region reconciles its bank statement against its own ledger. Lines that do not match are chased by e-mail, one by one.':
      'თითოეული რეგიონი თავის საბანკო ამონაწერს საკუთარ რეესტრს ათანხმებს. შეუსაბამო ხაზებს ელფოსტით ადევნებენ, სათითაოდ.',
    'Export customs in Georgia checks the export declaration against the goods. Illustrative: a day or two, outside both clocks.':
      'საქართველოს საექსპორტო საბაჟო საექსპორტო დეკლარაციას საქონელს ადარებს. საილუსტრაციოდ: ერთი-ორი დღე, ორივე საათის გარეთ.',
    'Investor Ltd instructs its bank, through its online channel, to pay $20,000,000 to the debt office. The order is a message.':
      'Investor Ltd თავის ბანკს ონლაინ არხით ავალებს, ვალის მართვის ოფისს $20,000,000 გადაუხადოს. ორდერი შეტყობინებაა.',
    'Regions retype the municipal reports into their own forms and summarise them by hand. Some reports arrive as scanned pages.':
      'რეგიონები მუნიციპალურ ანგარიშებს საკუთარ ფორმებში ხელახლა აკრეფენ და ხელით აჯამებენ. ზოგი ანგარიში სკანირებული გვერდების სახით მოდის.',
    'The importer sees the debit on its bank statement. The statement shows an amount and a date, not which declaration it paid.':
      'იმპორტიორი ბანკის ამონაწერზე დებეტს ხედავს. ამონაწერი თანხასა და თარიღს აჩვენებს და არა იმას, რომელი დეკლარაცია გადაიხადა.',
    'The payment order is signed and the hold lifted. The order goes to the implementing bank through the local clearing system.':
      'გადახდის დავალებას ხელი ეწერება და დაბლოკვა მოიხსნება. დავალება განმახორციელებელ ბანკს ადგილობრივი კლირინგული სისტემით გადაეცემა.',
    'The rejected record goes back to the ministry by e-mail. That person is left out of this run until the record is corrected.':
      'უარყოფილი ჩანაწერი სამინისტროს ელფოსტით ბრუნდება. ეს პირი ამ პარტიიდან გამოტოვებულია, სანამ ჩანაწერი არ შეასწორდება.',
    '4 of 5 · Accept. The payout anchor accepts ArosCoin. AFC checks its USD reserve. Both legs use USD, so nothing is converted.':
      '4 / 5 · მიღება. გამცემი ანკერი ArosCoin-ს იღებს. AFC მის USD რეზერვს ამოწმებს. ორივე ნაწილი USD-ს იყენებს, ამიტომ არაფერი აკონვერტირდება.',
    'Atlas Trading Ltd must settle €1,200,000 in tax for the period. Its own team closes the books and prepares the return first.':
      'Atlas Trading Ltd-მა პერიოდისთვის €1,200,000 უნდა გადაიხადოს გადასახადად. მისი საკუთარი გუნდი ჯერ წიგნებს ხურავს და დეკლარაციას ამზადებს.',
    'Port Customs Office accepts the file and looks up the tariff code. Duty = 12% of $800,000 = $96,000. The rate is an example.':
      'Port Customs Office ფაილს იღებს და ტარიფის კოდს პოულობს. ბაჟი = $800,000-ის 12% = $96,000. განაკვეთი მაგალითია.',
    'Staff retype every figure from PDFs and spreadsheets into one workbook, and check each number by hand against its statement.':
      'თანამშრომლები ყოველ მაჩვენებელს PDF-ებიდან და ცხრილებიდან ერთ სამუშაო წიგნში ხელახლა აკრეფენ და ყოველ რიცხვს ხელით ამონაწერს ადარებენ.',
    'The appeals officer collects ID, proof of address and bank details, then decides. This typically takes weeks (illustrative).':
      'გასაჩივრების ოფიცერი ID-ს, მისამართის დადასტურებასა და საბანკო რეკვიზიტებს აგროვებს, შემდეგ წყვეტს. ეს, როგორც წესი, კვირებს მოითხოვს (საილუსტრაციო).',
    'The custodian checks the investor’s account details against its own records and prepares an answer. Its own cut-off applies.':
      'კასტოდიანი ინვესტორის ანგარიშის მონაცემებს საკუთარ ჩანაწერებს ადარებს და პასუხს ამზადებს. მასზე საკუთარი დახურვის დრო მოქმედებს.',
    'The inspector checks quantities against the bill of quantities. The inspector measures; the agency decides what is accepted.':
      'ინსპექტორი რაოდენობებს სამუშაოთა რაოდენობის უწყისს ადარებს. ინსპექტორი ზომავს; უწყება წყვეტს, რა მიიღება.',
    'The inspector writes a paper measurement report in three copies: one for the agency, one for the supplier, one for the file.':
      'ინსპექტორი ქაღალდზე გაზომვის ანგარიშს სამ ეგზემპლარად წერს: ერთი უწყებისთვის, ერთი მომწოდებლისთვის, ერთი საქმისთვის.',
    'The legal desk checks the corrected invoice against the act and the contract again. Each desk works from its own paper file.':
      'იურიდიული განყოფილება შესწორებულ ინვოისს აქტსა და ხელშეკრულებას ხელახლა ადარებს. თითოეული განყოფილება თავისი ქაღალდის საქმიდან მუშაობს.',
    'The supplier’s bank credits the account of Northline Builders. The money reaches the supplier weeks after the work was done.':
      'მომწოდებლის ბანკი Northline Builders-ის ანგარიშს რიცხავს. ფული მომწოდებელს სამუშაოს შესრულებიდან კვირების შემდეგ აღწევს.',
    '4 of 5 · Accept. The payout anchor accepts ArosCoin. AFC checks that its reserve covers the payout of the same amount in USD.':
      '4 / 5 · მიღება. გამცემი ანკერი ArosCoin-ს იღებს. AFC ამოწმებს, რომ მისი რეზერვი იმავე თანხის USD-ში გაცემას ფარავს.',
    'Earlier that afternoon, in this example, treasury prefunds the bank’s settlement account at the central bank by RTGS payment.':
      'იმავე დღის ადრე, ამ მაგალითში, ხაზინა ბანკის ანგარიშსწორების ანგარიშს ცენტრალურ ბანკში RTGS გადახდით წინასწარ აფინანსებს.',
    'Month end: the bank reconciles the float. The unused part goes back to the treasury weeks later, after the bank’s own checks.':
      'თვის ბოლოს: ბანკი წინასწარ დაფინანსებულ თანხას ათანხმებს. გამოუყენებელი ნაწილი ხაზინას კვირების შემდეგ უბრუნდება, ბანკის საკუთარი შემოწმებების შემდეგ.',
    'The audit office asks each region for its bank statements and use reports, by letter. Each request takes days (illustrative).':
      'აუდიტის სამსახური თითოეულ რეგიონს წერილით სთხოვს საბანკო ამონაწერებსა და გამოყენების ანგარიშებს. თითოეული მოთხოვნა დღეებს მოითხოვს (საილუსტრაციო).',
    'Treasury checks the cash forecast. Sub A’s finance team has e-mailed a shortfall: a supplier payment falls due in three days.':
      'ხაზინა ნაღდი ფულის პროგნოზს ამოწმებს. Sub A-ს ფინანსურმა გუნდმა ელფოსტით დეფიციტი აცნობა: მომწოდებლის გადახდა სამ დღეში ვადა დგება.',
    '2 of 5 · Accept. The donor-leg anchor accepts the funds on its own reserve. AFC checks the arrived funds against the contract.':
      '2 / 5 · მიღება. დონორის ნაწილის ანკერი სახსრებს საკუთარ რეზერვზე იღებს. AFC მოსულ სახსრებს ხელშეკრულებას ადარებს.',
    '3 of 5 · Issue. After acceptance, the proof of transaction is recorded in NodeChain (AST). Only then ArosCoin is issued 1 = 1.':
      '3 / 5 · გაცემა. მიღების შემდეგ ტრანზაქციის დადასტურება NodeChain-ში (AST) ჩაიწერება. მხოლოდ ამის შემდეგ გაიცემა ArosCoin 1 = 1.',
    'The bank loads the permitted-use list for this programme. Grocery shop codes are keyed in by hand from a ministry spreadsheet.':
      'ბანკი ამ პროგრამისთვის დაშვებული გამოყენების სიას იტვირთავს. სასურსათო მაღაზიების კოდები სამინისტროს ცხრილიდან ხელით აკრეფილია.',
    'Treasury re-keys the new balances into the cash forecast and e-mails the update to the group. The forecast is again a day old.':
      'ხაზინა ახალ ნაშთებს ნაღდი ფულის პროგნოზში ხელახლა აკრეფს და განახლებას ჯგუფს ელფოსტით უგზავნის. პროგნოზი ისევ ერთი დღით ძველია.',
    '2 of 5 · Accept. The KZT anchor accepts the funds on its own reserve account. AFC checks the arrived funds against the request.':
      '2 / 5 · მიღება. KZT ანკერი სახსრებს საკუთარ სარეზერვო ანგარიშზე იღებს. AFC მოსულ სახსრებს მოთხოვნას ადარებს.',
    'Atlas Trading Ltd orders its bank to pay €1,200,000 by internet banking. The assessment number is typed into a free-text field.':
      'Atlas Trading Ltd თავის ბანკს ინტერნეტბანკით €1,200,000-ის გადახდას ავალებს. დარიცხვის ნომერი თავისუფალი ტექსტის ველში აკრეფილია.',
    'Bank 2’s compliance team asks for the signed loan agreement before it releases any payment. The payment waits for the document.':
      'ბანკ 2-ის შესაბამისობის გუნდი ხელმოწერილ სესხის ხელშეკრულებას ითხოვს, სანამ რაიმე გადახდას გაათავისუფლებს. გადახდა დოკუმენტს ელოდება.',
    'Meridian Imports Ltd re-files the declaration with the missing page. In this example the correction takes a day (illustrative).':
      'Meridian Imports Ltd დეკლარაციას დაკარგული გვერდით ხელახლა წარადგენს. ამ მაგალითში შესწორებას ერთი დღე სჭირდება (საილუსტრაციო).',
    'Officials go door to door with paper forms: name, ID document, family size, phone. The forms are typed into spreadsheets later.':
      'თანამშრომლები სახლიდან სახლში დადიან ქაღალდის ფორმებით: სახელი, ID დოკუმენტი, ოჯახის ზომა, ტელეფონი. ფორმები მოგვიანებით ცხრილებში იკრიფება.',
    'Region 3 writes to the ministry by post, asking which budget line the payment belongs to. The letter takes days (illustrative).':
      'რეგიონი 3 სამინისტროს ფოსტით სწერს და ეკითხება, რომელ საბიუჯეტო მუხლს ეკუთვნის გადახდა. წერილი დღეებს მოითხოვს (საილუსტრაციო).',
    'The assessment notice goes out by post, with a payment reference printed in the letter. Illustrative: several days in the post.':
      'დარიცხვის შეტყობინება ფოსტით გადის, წერილში დაბეჭდილი გადახდის მითითებით. საილუსტრაციოდ: რამდენიმე დღე ფოსტაში.',
    'The audit office sends its findings to parliament on paper. Parliament is not drawn here; its own timing is outside this model.':
      'აუდიტის სამსახური თავის დასკვნებს პარლამენტს ქაღალდზე უგზავნის. პარლამენტი აქ არ არის ნაჩვენები; მისი საკუთარი დრო ამ მოდელის გარეთაა.',
    'The payments wait in the clearing queue for the next window (illustrative: the next business day). This is a queue, not a hold.':
      'გადახდები კლირინგულ რიგში მომდევნო ფანჯარას ელოდება (საილუსტრაციოდ: მომდევნო სამუშაო დღე). ეს რიგია და არა დაბლოკვა.',
    'The settlement bank credits the debt office’s treasury account: about GEL 54,000,000. The credit posts in the settlement cycle.':
      'ანგარიშსწორების ბანკი ვალის მართვის ოფისის სახაზინო ანგარიშს რიცხავს: დაახლოებით GEL 54,000,000. ჩარიცხვა ანგარიშსწორების ციკლში აისახება.',
    '2 of 5 · Accept. The anchor accepts the treasury’s EUR on its reserve account. AFC checks the arrived funds against the request.':
      '2 / 5 · მიღება. ანკერი ხაზინის EUR-ს თავის სარეზერვო ანგარიშზე იღებს. AFC მოსულ სახსრებს მოთხოვნას ადარებს.',
    'A disaster hits North Valley. National Relief Agency appeals for a $2,000,000 relief fund. 5 affected households are shown here.':
      'North Valley-ს კატასტროფა დაატყდა. National Relief Agency $2,000,000-იან დახმარების ფონდს ითხოვს. აქ 5 დაზარალებული შინამეურნეობაა ნაჩვენები.',
    'Approvals are minuted. Limits and approvers differ by country and by holding; the minutes are filed on paper or as scanned PDFs.':
      'დამტკიცებები ოქმდება. ლიმიტები და დამმტკიცებლები ქვეყნისა და ჰოლდინგის მიხედვით განსხვავდება; ოქმები ქაღალდზე ან სკანირებული PDF-ებად ინახება.',
    'Atlas Trading Ltd phones the helpline. It sees the bank’s payment date, not the treasury’s receipt, so it cannot close the case.':
      'Atlas Trading Ltd ცხელ ხაზზე რეკავს. ის ბანკის გადახდის თარიღს ხედავს და არა ხაზინის მიღებას, ამიტომ საქმეს ვერ ხურავს.',
    'Caseworkers check each file on the registry: income, household size and address. Some files are typed in again from paper forms.':
      'სოციალური მუშაკები ყოველ საქმეს რეესტრში ამოწმებენ: შემოსავალი, შინამეურნეობის ზომა და მისამართი. ზოგი საქმე ქაღალდის ფორმებიდან ხელახლა იკრიფება.',
    'Early the next morning Central Bank sends its position report to the bank by message. It is a second message, not the statement.':
      'მომდევნო დილით ადრე ცენტრალური ბანკი ბანკს პოზიციის ანგარიშს შეტყობინებით უგზავნის. ეს მეორე შეტყობინებაა და არა ამონაწერი.',
    'Impact is rebuilt after the money is spent. In this example the beneficiaries’ personal data travelled abroad with every report.':
      'გავლენა ფულის დახარჯვის შემდეგ აღდგება. ამ მაგალითში ბენეფიციართა პერსონალური მონაცემები ყოველ ანგარიშთან ერთად საზღვარგარეთ გადაადგილდა.',
    'Import customs matches the proof to the declaration. Clearance is its own decision. A physical inspection, if picked, adds days.':
      'საიმპორტო საბაჟო დადასტურებას დეკლარაციას ადარებს. გაფორმება მისივე გადაწყვეტილებაა. ფიზიკური შემოწმება, თუ შეირჩა, დღეებს ამატებს.',
    'Ministry of Finance sends one payment file to the central bank. Orders received after the cut-off wait for the next payment run.':
      'Ministry of Finance ცენტრალურ ბანკს ერთ გადახდის ფაილს უგზავნის. დახურვის შემდეგ მიღებული ორდერები მომდევნო გადახდების პარტიას ელოდება.',
    'The investor’s bank screens the payer and the beneficiary for sanctions and AML, and checks its USD FX line, on its own systems.':
      'ინვესტორის ბანკი გადამხდელსა და ბენეფიციარს სანქციებსა და AML-ზე ამოწმებს და თავისი USD სავალუტო ხაზის შემოწმებას საკუთარ სისტემებში ატარებს.',
    'The payment run sends $96,000 to customs’ account. It is an unmatched payment, not a hold: customs cannot tie it to D-77204 yet.':
      'გადახდების პარტია საბაჟოს ანგარიშზე $96,000-ს გზავნის. ეს შეუსაბამო გადახდაა და არა დაბლოკვა: საბაჟო მას ჯერ D-77204-თან ვერ აკავშირებს.',
    'The verifier confirms 25,000 t CO2e, below the 30,000 t CO2e claimed. It counts only readings it can match to valid calibration.':
      'ვერიფიკატორი 25,000 t CO2e-ს ადასტურებს, რაც მოთხოვნილ 30,000 t CO2e-ზე ნაკლებია. ის მხოლოდ იმ ჩვენებებს ითვლის, რომლებიც სწორ კალიბრაციას შეუსაბამდება.',
    '4 of 5 · Accept and convert. The USD anchor accepts ArosCoin and converts it back into USD, 1 = 1. AFC checks the payout reserve.':
      '4 / 5 · მიღება და კონვერტაცია. USD ანკერი ArosCoin-ს იღებს და უკან USD-ად აკონვერტირებს, 1 = 1. AFC გაცემის რეზერვს ამოწმებს.',
    'A paper copy of the customs release goes to the exporter by post. The exporter passes it to its bank. Illustrative: several days.':
      'საბაჟო გაცემის ქაღალდის ასლი ექსპორტიორს ფოსტით ეგზავნება. ექსპორტიორი მას თავის ბანკს გადასცემს. საილუსტრაციოდ: რამდენიმე დღე.',
    'Caucasus Trade Bank credits the exporter GEL 337,500, less its lifting fee. Each leg settled on its own books, one after another.':
      'Caucasus Trade Bank ექსპორტიორს GEL 337,500-ს რიცხავს, მისი გაცემის საკომისიოს გამოკლებით. თითოეული ნაწილი საკუთარ წიგნებზე ანგარიშსწორდა, ერთმანეთის მიყოლებით.',
    'Figures are matched against third-party reports from banks and employers. Mismatches go to an officer. The rules vary by country.':
      'მაჩვენებლებს ბანკებისა და დამსაქმებლების მესამე მხარის ანგარიშებთან ადარებენ. შეუსაბამობები ოფიცერს გადაეცემა. წესები ქვეყნის მიხედვით განსხვავდება.',
    'The broker reads the reason in the e-mail and types a new file. The correction is keyed in by hand, not copied from the old file.':
      'ბროკერი ელფოსტაში მიზეზს კითხულობს და ახალ ფაილს აკრეფს. შესწორება ხელით აიკრიფება და არა ძველი ფაილიდან გადაიწერება.',
    'The inspector visits the site and measures the work against the drawings. This physical visit takes the same time in both routes.':
      'ინსპექტორი ობიექტს სტუმრობს და სამუშაოს ნახაზებს ადარებს. ეს ფიზიკური ვიზიტი ორივე გზაზე ერთსა და იმავე დროს მოითხოვს.',
    'The payment waits in a batch for the central bank settlement window. The windows are set by the central bank and vary by country.':
      'გადახდა პარტიაში ცენტრალური ბანკის ანგარიშსწორების ფანჯარას ელოდება. ფანჯრებს ცენტრალური ბანკი ადგენს და ქვეყნის მიხედვით განსხვავდება.',
    'The settlement bank earmarks liquidity for the payout. The earmark is real: that liquidity is not available to its other clients.':
      'ანგარიშსწორების ბანკი ლიკვიდობას გაცემისთვის იჯავშნის. დაჯავშნა რეალურია: ეს ლიკვიდობა მისი სხვა კლიენტებისთვის მიუწვდომელია.',
    'The treasury checks the order against the commitment, the budget limit and the signatures on file. A clerk compares them by hand.':
      'ხაზინა ორდერს ვალდებულებას, საბიუჯეტო ლიმიტსა და ფაილში არსებულ ხელმოწერებს ადარებს. მოხელე მათ ხელით ადარებს.',
    'The treasury sends a payment file to its bank. The bank takes it in the next clearing window; a late file waits for the next one.':
      'ხაზინა თავის ბანკს გადახდის ფაილს უგზავნის. ბანკი მას მომდევნო კლირინგულ ფანჯარაში იღებს; დაგვიანებული ფაილი მომდევნოს ელოდება.',
    'Treasury couriers the signed agreement and the paper transfer order for $2,000,000 to Bank 2. Typically a day or two in the post.':
      'ხაზინა ხელმოწერილ შეთანხმებასა და $2,000,000-იან ქაღალდის გადარიცხვის ორდერს ბანკ 2-ს კურიერით უგზავნის. როგორც წესი, ერთი-ორი დღე ფოსტაში.',
    'Central Bank issues €5,000,000 of CBDC on its own ledger, drawing on the prefunded funds. CBDC is a liability of the central bank.':
      'ცენტრალური ბანკი €5,000,000 CBDC-ს თავის რეესტრზე გასცემს, წინასწარ დაფინანსებულ სახსრებზე დაყრდნობით. CBDC ცენტრალური ბანკის ვალდებულებაა.',
    'Meridian Imports Ltd’s broker calls customs to ask when the goods can be inspected. The call is noted in a diary, not in a system.':
      'Meridian Imports Ltd-ის ბროკერი საბაჟოს ურეკავს და ეკითხება, როდის შეიძლება საქონლის შემოწმება. ზარი დღიურში აღირიცხება და არა სისტემაში.',
    'Next morning the overnight batch posts the debit and releases the block. In this example that is about two days after the request.':
      'მომდევნო დილით ღამის პარტია დებეტს ატარებს და დაბლოკვას ხსნის. ამ მაგალითში ეს მოთხოვნიდან დაახლოებით ორი დღის შემდეგაა.',
    'Revenue Authority’s intake team logs the return. Figures are keyed into the case system; paper attachments are scanned or retyped.':
      'Revenue Authority-ის მიღების გუნდი დეკლარაციას არეგისტრირებს. მაჩვენებლები საქმის სისტემაში იკრიფება; ქაღალდის დანართები სკანირდება ან ხელახლა იკრიფება.',
    'The cross-border link passes the message to Georgia. That system opens on its own clock, so the message waits for its next window.':
      'საერთაშორისო ბმული შეტყობინებას საქართველოს გადასცემს. ის სისტემა საკუთარი საათით იხსნება, ამიტომ შეტყობინება მომდევნო ფანჯარას ელოდება.',
    'The officer signs the refund decision. A paper refund order goes to the treasury. Atlas Trading Ltd can still appeal the decision.':
      'ოფიცერი თანხის დაბრუნების გადაწყვეტილებას ხელს აწერს. ქაღალდის დაბრუნების ორდერი ხაზინას გადაეცემა. Atlas Trading Ltd მაინც შეუძლია გადაწყვეტილების გასაჩივრება.',
    'The reference “A-4813” matches no open assessment: one digit is missing. The clerk does not guess. The case is flagged for review.':
      'მითითება „A-4813“ არცერთ ღია დარიცხვას არ ემთხვევა: ერთი ციფრი აკლია. მოხელე არ ხვდება. საქმე გადასახედად მოინიშნება.',
    '2 of 5 · Accept. AFC checks the signature, contract state and policy version. The treasury anchor accepts the funds on its reserve.':
      '2 / 5 · მიღება. AFC ხელმოწერას, ხელშეკრულების მდგომარეობასა და პოლიტიკის ვერსიას ამოწმებს. ხაზინის ანკერი სახსრებს თავის რეზერვზე იღებს.',
    '2 of 5 · Accept. The USD anchor accepts the funds on its reserve account for AFC. AFC checks the arrived funds against the request.':
      '2 / 5 · მიღება. USD ანკერი სახსრებს AFC-სთვის თავის სარეზერვო ანგარიშზე იღებს. AFC მოსულ სახსრებს მოთხოვნას ადარებს.',
    'At month-end the accounts team matches the intra-group balances. A one-day timing difference is common, and it is chased by e-mail.':
      'თვის ბოლოს ბუღალტერია ჯგუფშიდა ნაშთებს ათანხმებს. ერთდღიანი დროითი სხვაობა ჩვეულებრივია და მას ელფოსტით ადევნებენ.',
    'At quarter end, municipalities send paper use reports to their region. Reporting dates are set by the rules, which vary by country.':
      'კვარტალის ბოლოს მუნიციპალიტეტები თავიანთ რეგიონს ქაღალდზე გამოყენების ანგარიშებს უგზავნიან. ანგარიშგების თარიღებს წესები ადგენს, რომლებიც ქვეყნის მიხედვით განსხვავდება.',
    'Each regional treasury matches the payment to its paper notice and its own budget line, by hand. Every region keeps its own ledger.':
      'თითოეული რეგიონული ხაზინა გადახდას თავის ქაღალდის შეტყობინებასა და საკუთარ საბიუჯეტო მუხლს ხელით ადარებს. ყოველი რეგიონი საკუთარ რეესტრს ინახავს.',
    'Finance posts the CBDC entry in the general ledger as a manual journal. The controller signs; the printout is filed, as is typical.':
      'ფინანსები CBDC ჩანაწერს მთავარ წიგნში ხელით ჟურნალად ატარებს. კონტროლიორი ხელს აწერს; ამონაბეჭდი ინახება, როგორც ჩვეულებრივია.',
    'The company accepts the verified figure in writing. A dispute would stop the file for a second check; this route does not show one.':
      'კომპანია დადასტურებულ მაჩვენებელს წერილობით იღებს. დავა საქმეს მეორე შემოწმებისთვის გააჩერებდა; ეს გზა ამას არ აჩვენებს.',
    'The ministry asks the treasury to commit the claimed amount to the scheme budget. The request is a paper form with the file number.':
      'სამინისტრო ხაზინას სთხოვს, მოთხოვნილი თანხა სქემის ბიუჯეტზე დაავალდებულოს. მოთხოვნა ქაღალდის ფორმაა საქმის ნომრით.',
    '5 of 5 · Output. Each ledger books its own leg: the bank is debited, the central bank issues CBDC. Notices go out. The process ends.':
      '5 / 5 · გაცემა. თითოეული რეესტრი თავის ნაწილს ატარებს: ბანკი დებეტდება, ცენტრალური ბანკი CBDC-ს გასცემს. შეტყობინებები იგზავნება. პროცესი სრულდება.',
    'Atlas Trading Ltd copies the slip and posts it to Revenue Authority. The slip carries the assessment ID, which the receipt does not.':
      'Atlas Trading Ltd ქვითარს აკოპირებს და Revenue Authority-ს ფოსტით უგზავნის. ქვითარზე დარიცხვის ID-ია, რაც ქვითარზე არ არის.',
    'Bank 2 calls Sub B’s director on a registered number to confirm the order. The call-back is a fraud control and takes about an hour.':
      'ბანკი 2 Sub B-ის დირექტორს რეგისტრირებულ ნომერზე ურეკავს ორდერის დასადასტურებლად. უკუზარი თაღლითობის კონტროლია და დაახლოებით ერთ საათს მოითხოვს.',
    'Each bank closes its end-of-day run. Booked, available and blocked balances are different figures, and cut-off times differ by bank.':
      'თითოეული ბანკი თავის დღის ბოლოს გატარებას ხურავს. აღრიცხული, ხელმისაწვდომი და დაბლოკილი ნაშთები სხვადასხვა მაჩვენებელია, და დახურვის დროები ბანკის მიხედვით განსხვავდება.',
    'End of day: the central bank in Kazakhstan matches its settlement report to the link file. A mismatch is fixed by hand the next day.':
      'დღის ბოლოს: ყაზახეთის ცენტრალური ბანკი თავის ანგარიშსწორების ანგარიშს ბმულის ფაილს ადარებს. შეუსაბამობა მომდევნო დღეს ხელით სწორდება.',
    'National Relief Agency signs a separate grant agreement with each donor. Each one sets its own reporting calendar and release rules.':
      'National Relief Agency თითოეულ დონორთან ცალკე გრანტის შეთანხმებას აწერს ხელს. თითოეული თავის ანგარიშგების კალენდარსა და გაცემის წესებს ადგენს.',
    'Part of the money cannot be tied to a use report. The audit office opens follow-up requests, which go back to the regions by letter.':
      'ფულის ნაწილი გამოყენების ანგარიშს ვერ უკავშირდება. აუდიტის სამსახური შემდგომ მოთხოვნებს ხსნის, რომლებიც რეგიონებს წერილით ბრუნდება.',
    'The importer’s bank screens the buyer and the payment: sanctions, AML and PEP lists. Alerts wait in a manual queue, typically hours.':
      'იმპორტიორის ბანკი მყიდველსა და გადახდას ამოწმებს: სანქციები, AML და PEP სიები. გაფრთხილებები ხელით რიგში ელოდება, როგორც წესი, საათები.',
    'The ministry consolidates the summaries by hand. The totals do not tie out to the payments made. Differences are queried one by one.':
      'სამინისტრო შეჯამებებს ხელით აერთიანებს. ჯამები განხორციელებულ გადახდებს არ ემთხვევა. სხვაობებზე შეკითხვა სათითაოდ იგზავნება.',
    'Done. Both ledgers ended in the right state, but it took two sets of hours, a prefunded account, several messages and a manual match.':
      'დასრულდა. ორივე რეესტრი სწორ მდგომარეობაში დასრულდა, მაგრამ ამას ორი სამუშაო საათი, წინასწარ დაფინანსებული ანგარიში, რამდენიმე შეტყობინება და ხელით შეჯერება დასჭირდა.',
    'Done. The budget sat at the bank as a float, one person waited for an appeal, and $150 went to a duplicate that only the audit found.':
      'დასრულდა. ბიუჯეტი ბანკში წინასწარ დაფინანსებულ თანხად იდო, ერთი ადამიანი საჩივარს ელოდა, და $150 დუბლიკატს გადაეცა, რაც მხოლოდ აუდიტმა იპოვა.',
    'In this example, two spreadsheets are merged by hand into one payment list. The same person is now listed twice, under two spellings.':
      'ამ მაგალითში ორი ცხრილი ხელით ერთ გადახდის სიაში ერთიანდება. იგივე პირი ახლა ორჯერ ზის სიაში, ორი მართლწერით.',
    'The central bank checks the file format and the ministry’s balance. Clearing windows are set by the central bank and vary by country.':
      'ცენტრალური ბანკი ფაილის ფორმატსა და სამინისტროს ნაშთს ამოწმებს. კლირინგულ ფანჯრებს ცენტრალური ბანკი ადგენს და ქვეყნის მიხედვით განსხვავდება.',
    'The company posts the certificates and the missing meter logs by mail. Illustrative: about a week. The file goes back into the queue.':
      'კომპანია სერტიფიკატებსა და გამოტოვებულ მრიცხველის ჟურნალებს ფოსტით უგზავნის. საილუსტრაციოდ: დაახლოებით ერთი კვირა. ფაილი ისევ რიგში ბრუნდება.',
    'The payment of $4,000,000 from State Treasury settles on the bank’s books. Typically a day or more after the file; varies by country.':
      'State Treasury-ის $4,000,000-იანი გადახდა ბანკის წიგნებზე ანგარიშსწორდება. როგორც წესი, ფაილიდან ერთი დღე ან მეტი; ქვეყნის მიხედვით განსხვავდება.',
    'The payment waits for the next treasury payment run, set by the treasury. This is a queue, not a hold. Illustrative: about four days.':
      'გადახდა ხაზინის მომდევნო გადახდების პარტიას ელოდება, რომელსაც ხაზინა ადგენს. ეს რიგია და არა დაბლოკვა. საილუსტრაციოდ: დაახლოებით ოთხი დღე.',
    'The terms are negotiated by e-mail. The signed paper original is couriered to the treasury. Some countries also require ratification.':
      'პირობები ელფოსტით მოლაპარაკდება. ხელმოწერილი ქაღალდის ორიგინალი ხაზინას კურიერით გადაეცემა. ზოგ ქვეყანაში რატიფიკაციაც სჭირდება.',
    'Treasury e-mails each bank and each subsidiary for yesterday’s closing balance. Every bank has its own request form and cut-off time.':
      'ხაზინა თითოეულ ბანკსა და თითოეულ შვილობილ კომპანიას გუშინდელ დახურვის ნაშთს ელფოსტით სთხოვს. თითოეულ ბანკს საკუთარი მოთხოვნის ფორმა და დახურვის დრო აქვს.',
    'Each subsidiary’s controller logs in to its bank’s portal with a password and a one-time code. Some banks first ask for a signed form.':
      'თითოეული შვილობილის კონტროლიორი თავისი ბანკის პორტალში პაროლითა და ერთჯერადი კოდით შედის. ზოგი ბანკი ჯერ ხელმოწერილ ფორმას ითხოვს.',
    'Ministry of Welfare opens this month’s support run: $5,000,000, enough for up to 33,333 people at $150 each. 4 of them are shown here.':
      'Ministry of Welfare ამ თვის დახმარების პარტიას ხსნის: $5,000,000, საკმარისია 33,333 ადამიანისთვის $150-ად. აქ მათგან 4 არის ნაჩვენები.',
    'The central bank in Georgia runs its own checks: cut-off, limits, fee and finality rule. Its own rules apply, not those of Kazakhstan.':
      'საქართველოს ცენტრალური ბანკი საკუთარ შემოწმებებს ატარებს: დახურვა, ლიმიტები, საკომისიო და საბოლოობის წესი. მოქმედებს მისი საკუთარი წესები და არა ყაზახეთისა.',
    'The contract is signed on paper: Northline Builders builds for the procuring agency, $12,000,000 in 3 milestones. State Treasury pays.':
      'ხელშეკრულება ქაღალდზე ხელმოწერილია: Northline Builders შემსყიდველი უწყებისთვის აშენებს, $12,000,000, 3 ეტაპად. State Treasury იხდის.',
    'Investor Ltd orders $20,000,000 of Debt Management Office’s tokenised bonds. The money and the bond will travel on two separate routes.':
      'Investor Ltd Debt Management Office-ის ტოკენიზებულ ობლიგაციებს $20,000,000-ზე უკვეთავს. ფული და ობლიგაცია ორ ცალკე გზას გაივლის.',
    'Meridian Imports Ltd takes the notice to its bank and orders $96,000. The declaration number is typed into the reference field by hand.':
      'Meridian Imports Ltd შეტყობინებას თავის ბანკს მიაქვს და $96,000-ს უკვეთავს. დეკლარაციის ნომერი მითითების ველში ხელით აიკრიფება.',
    'State Holding’s group treasury needs one cash position across 3 subsidiaries, each with its own bank, and a funding decision for Sub A.':
      'State Holding-ის ჯგუფის ხაზინას სჭირდება ერთი ნაღდი ფულის პოზიცია 3 შვილობილ კომპანიაზე, თითოეულს საკუთარი ბანკით, და დაფინანსების გადაწყვეტილება Sub A-სთვის.',
    'The buyer asks its bank in Kazakhstan to pay KZT 60,000,000 against the invoice and the shipping papers. The payment clock starts here.':
      'მყიდველი ყაზახეთში თავის ბანკს სთხოვს, ინვოისისა და გადაზიდვის დოკუმენტების საფუძველზე KZT 60,000,000 გადაიხადოს. გადახდის საათი აქ იწყება.',
    'The group CFO reviews the funding proposal under the treasury policy. Above the policy limit, the holding’s board must approve as well.':
      'ჯგუფის CFO დაფინანსების წინადადებას ხაზინის პოლიტიკით განიხილავს. პოლიტიკის ლიმიტს ზემოთ ჰოლდინგის საბჭოსაც უნდა დაამტკიცოს.',
    'The release order goes to Meridian Imports Ltd on paper. Storage charges build up in the yard for every day of the wait (illustrative).':
      'გაცემის ბრძანება Meridian Imports Ltd-ს ქაღალდზე გადაეცემა. შენახვის გადასახადი ეზოში დაგროვდება მოლოდინის ყოველ დღეს (საილუსტრაციო).',
    '1 of 5 · Request. The bank confirms the $96,000 payment under D-77204. Customs confirms the duty on its records. AFC routes the request.':
      '1 / 5 · მოთხოვნა. ბანკი $96,000-იან გადახდას D-77204-ის ქვეშ ადასტურებს. საბაჟო ბაჟს თავის ჩანაწერებზე ადასტურებს. AFC მოთხოვნას მარშრუტებს.',
    '5 of 5 · Output. Each region is credited on its own books and confirms receipt. The audit view reads the linked chain. The process ends.':
      '5 / 5 · გაცემა. თითოეული რეგიონი საკუთარ წიგნებზე ირიცხება და მიღებას ადასტურებს. აუდიტის ხედი დაკავშირებულ ჯაჭვს კითხულობს. პროცესი სრულდება.',
    'An officer searches the open declarations for the same amount. Two files are close, and the paper proof alone does not settle the match.':
      'ოფიცერი ღია დეკლარაციებში ერთსა და იმავე თანხას ეძებს. ორი ფაილი ახლოსაა და მხოლოდ ქაღალდზე დადასტურება შეჯერებას ვერ წყვეტს.',
    'Matched payments wait for the clearing window, typically one working day. The money is already on the bank’s books: a queue, not a hold.':
      'შეჯერებული გადახდები კლირინგულ ფანჯარას ელოდება, როგორც წესი, ერთ სამუშაო დღეს. ფული უკვე ბანკის წიგნებზეა: რიგია და არა დაბლოკვა.',
    'Port Customs Office checks the declaration for completeness: fields, codes and attachments. Some of these checks are still made by hand.':
      'Port Customs Office დეკლარაციას სისრულეზე ამოწმებს: ველები, კოდები და დანართები. ზოგი ეს შემოწმება ჯერ ისევ ხელითაა.',
    'The supplier corrects the invoice and reconciles it with the inspector’s report. Illustrative: about three days, at the supplier’s pace.':
      'მომწოდებელი ინვოისს ასწორებს და მას ინსპექტორის ანგარიშთან ათანხმებს. საილუსტრაციოდ: დაახლოებით სამი დღე, მომწოდებლის ტემპით.',
    'The treasury sends its receipts list to Revenue Authority, days later, as a file. The file has an amount and a free-text reference only.':
      'ხაზინა ჩარიცხვების სიას Revenue Authority-ს დღეების შემდეგ ფაილად უგზავნის. ფაილში მხოლოდ თანხა და თავისუფალი ტექსტის მითითებაა.',
    '3 of 5 · Issue. Only after acceptance, the proof of transaction goes to NodeChain (AST). AST issues ArosCoin 1 = 1 against the USD funds.':
      '3 / 5 · გაცემა. მხოლოდ მიღების შემდეგ ტრანზაქციის დადასტურება NodeChain-ში (AST) გადადის. AST ArosCoin-ს 1 = 1 გასცემს USD სახსრების სანაცვლოდ.',
    '3 of 5 · Issue. The funds are confirmed. Where the law allows, NodeChain records the proof of transaction, and AST issues ArosCoin 1 = 1.':
      '3 / 5 · გაცემა. სახსრები დადასტურებულია. სადაც კანონი იძლევა, NodeChain ტრანზაქციის დადასტურებას ჩაწერს და AST ArosCoin-ს 1 = 1 გასცემს.',
    'A clerk checks the invoice and the bill of lading by hand against the payment order. A mismatch stops the order for a documentary review.':
      'მოხელე ინვოისსა და სატვირთო ზედნადებს გადახდის ორდერს ხელით ადარებს. შეუსაბამობა ორდერს დოკუმენტურ განხილვამდე აჩერებს.',
    'At month end the ministry and the central bank reconcile their statements by hand. Differences are chased by e-mail (illustrative: days).':
      'თვის ბოლოს სამინისტრო და ცენტრალური ბანკი თავიანთ ამონაწერებს ხელით ათანხმებენ. სხვაობებს ელფოსტით ადევნებენ (საილუსტრაციოდ: დღეები).',
    'Clerks at Revenue Authority match each receipt to an assessment by hand: reference, amount and taxpayer name. Illustrative: several days.':
      'Revenue Authority-ის მოხელეები ყოველ ქვითარს დარიცხვას ხელით ათანხმებენ: მითითება, თანხა და გადამხდელის სახელი. საილუსტრაციოდ: რამდენიმე დღე.',
    'Done. Households with accounts were paid once confirmed; 1 without ID was paid in cash after an in-person check, against a signed record.':
      'დასრულდა. ანგარიშების მქონე შინამეურნეობებს დადასტურებისთანავე გადაუხადეს; ID-ის გარეშე 1-ს ადგილზე შემოწმების შემდეგ ნაღდით გადაუხადეს, ხელმოწერილი ჩანაწერით.',
    'The bank blocks $20,000,000 on the client’s account while the payment is queued. The block is real: other payments cannot use the amount.':
      'ბანკი კლიენტის ანგარიშზე $20,000,000-ს ბლოკავს, სანამ გადახდა რიგშია. დაბლოკვა რეალურია: სხვა გადახდები ამ თანხას ვერ გამოიყენებს.',
    '3 of 5 · Issue. After acceptance, AFC instructs NodeChain (AST) to record the proof. ArosCoin is issued 1 = 1 against the confirmed funds.':
      '3 / 5 · გაცემა. მიღების შემდეგ AFC NodeChain-ს (AST) დადასტურების ჩაწერას აძლევს ინსტრუქციას. ArosCoin გაიცემა 1 = 1 დადასტურებული სახსრების სანაცვლოდ.',
    'Caucasus Trade Bank and the importer’s bank each keep their own paper and electronic records. Nothing links the two records automatically.':
      'Caucasus Trade Bank და იმპორტიორის ბანკი თითოეული საკუთარ ქაღალდისა და ელექტრონულ ჩანაწერებს ინახავს. არაფერი აკავშირებს ამ ორ ჩანაწერს ავტომატურად.',
    'Finance posts the GEL entry as a manual journal. The controller signs and a printout goes into the audit file; practice varies by country.':
      'ფინანსები GEL ჩანაწერს ხელით ჟურნალად ატარებს. კონტროლიორი ხელს აწერს და ამონაბეჭდი აუდიტის ფაილში ხვდება; პრაქტიკა ქვეყნის მიხედვით განსხვავდება.',
    'The central bank in Georgia sends the credit advice to Caucasus Trade Bank in its own batch file. The file goes out when the batch closes.':
      'საქართველოს ცენტრალური ბანკი ჩარიცხვის ცნობას Caucasus Trade Bank-ს საკუთარ პარტიულ ფაილში უგზავნის. ფაილი პარტიის დახურვისას გადის.',
    'The registry cannot match the investor to a securities account and queries the custodian. This is a case for a person, not a payment hold.':
      'რეესტრი ინვესტორს ფასიანი ქაღალდების ანგარიშს ვერ უთანხმებს და კასტოდიანს ეკითხება. ეს ადამიანის საქმეა და არა გადახდის დაბლოკვა.',
    'Development Fund approves a $10,000,000 grant for Country A, paid in 3 tranches against milestones. Its own committee minutes the decision.':
      'Development Fund Country A-სთვის $10,000,000-იან გრანტს ამტკიცებს, 3 ტრანშად ეტაპების მიხედვით გადასახდელს. გადაწყვეტილებას მისი საკუთარი კომიტეტი ოქმავს.',
    'One line does not match: the value dates differ between the advice and the statement. The line becomes an exception for a person to decide.':
      'ერთი ხაზი არ ემთხვევა: ვალუტირების თარიღები ცნობასა და ამონაწერს შორის განსხვავდება. ხაზი გამონაკლისი ხდება, რომელზეც ადამიანმა უნდა გადაწყვიტოს.',
    'The bond and the cash are finally matched by hand, days after the payment. Until then no single record showed that both legs were complete.':
      'ობლიგაცია და ნაღდი ფული ბოლოს ხელით შეჯერდება, გადახდიდან დღეების შემდეგ. მანამდე არცერთი ჩანაწერი არ აჩვენებდა, რომ ორივე ნაწილი დასრულებული იყო.',
    'The clearing system checks format, duplicates and bank limits, then queues the payment for the next batch. Typically the next business day.':
      'კლირინგული სისტემა ფორმატს, დუბლიკატებსა და ბანკის ლიმიტებს ამოწმებს, შემდეგ გადახდას მომდევნო პარტიისთვის რიგში აყენებს. როგორც წესი, მომდევნო სამუშაო დღეს.',
    'A field fails the format check on the link. An operator at the central bank repairs it by hand and resubmits. Illustrative: about six hours.':
      'ბმულზე ველი ფორმატის შემოწმებას ვერ გადის. ცენტრალური ბანკის ოპერატორი მას ხელით ასწორებს და ხელახლა აგზავნის. საილუსტრაციოდ: დაახლოებით ექვსი საათი.',
    'Month end: the agency and the treasury reconcile their paper records by hand. A difference is cleared by memo. Illustrative: about two days.':
      'თვის ბოლოს: უწყება და ხაზინა თავიანთ ქაღალდის ჩანაწერებს ხელით ათანხმებენ. სხვაობა მემორანდუმით იხსნება. საილუსტრაციოდ: დაახლოებით ორი დღე.',
    'The treasury signs a release order. It is sometimes still a wet-ink signature, and the release can take several working days (illustrative).':
      'ხაზინა გაცემის ბრძანებას ხელს აწერს. ის ზოგჯერ ისევ ჩვეულებრივი მელნით ხელმოწერაა და გაცემა რამდენიმე სამუშაო დღეს შეიძლება გაგრძელდეს (საილუსტრაციო).',
    '3 of 5 · Issue. Only after acceptance, the proof of transaction goes to NodeChain (AST). AST issues ArosCoin 1 = 1 against the confirmed EUR.':
      '3 / 5 · გაცემა. მხოლოდ მიღების შემდეგ ტრანზაქციის დადასტურება NodeChain-ში (AST) გადადის. AST ArosCoin-ს 1 = 1 გასცემს დადასტურებული EUR-ის სანაცვლოდ.',
    '3 of 5 · Issue. Only after acceptance, the proof of transaction goes to NodeChain (AST). AST issues ArosCoin 1 = 1 against the confirmed KZT.':
      '3 / 5 · გაცემა. მხოლოდ მიღების შემდეგ ტრანზაქციის დადასტურება NodeChain-ში (AST) გადადის. AST ArosCoin-ს 1 = 1 გასცემს დადასტურებული KZT-ის სანაცვლოდ.',
    'Bank A blocks €5,000,000 on its deposit ledger while the instruction waits. The block is real: the amount is not available to other payments.':
      'ბანკი A თავის დეპოზიტების რეესტრზე €5,000,000-ს ბლოკავს, სანამ ინსტრუქცია ელოდება. დაბლოკვა რეალურია: თანხა სხვა გადახდებისთვის ხელმისაწვდომი არ არის.',
    'The bank sends the payment in its next batch to the national payment system. The reference is free text, so no assessment ID travels with it.':
      'ბანკი გადახდას თავის მომდევნო პარტიაში ეროვნულ საგადახდო სისტემას უგზავნის. მითითება თავისუფალი ტექსტია, ამიტომ დარიცხვის ID მასთან ერთად არ მიდის.',
    'The settlement bank confirms the payment to the investor’s bank by message. Only this confirmation lets the investor’s bank release its block.':
      'ანგარიშსწორების ბანკი გადახდას ინვესტორის ბანკს შეტყობინებით უდასტურებს. მხოლოდ ეს დადასტურება აძლევს ინვესტორის ბანკს დაბლოკვის მოხსნის საშუალებას.',
    '4 of 5 · Accept and convert. The GEL anchor accepts ArosCoin and converts it at the rate the converting bank quoted. The bank keeps its spread.':
      '4 / 5 · მიღება და კონვერტაცია. GEL ანკერი ArosCoin-ს იღებს და აკონვერტირებს იმ კურსით, რომელიც კონვერტაციის ბანკმა დაასახელა. ბანკი თავის სხვაობას იტოვებს.',
    '4 of 5 · Accept and convert. The payout anchor accepts ArosCoin and converts it 1 = 1 into EUR. Both legs use one currency, so no rate applies.':
      '4 / 5 · მიღება და კონვერტაცია. გამცემი ანკერი ArosCoin-ს იღებს და 1 = 1 აკონვერტირებს EUR-ად. ორივე ნაწილი ერთ ვალუტას იყენებს, ამიტომ კურსი არ მოქმედებს.',
    'Caucasus Trade Bank screens the sender and the payment, then matches the credit to the invoice by hand. A mismatch stops the credit for review.':
      'Caucasus Trade Bank გამგზავნსა და გადახდას ამოწმებს, შემდეგ ჩარიცხვას ინვოისს ხელით ადარებს. შეუსაბამობა ჩარიცხვას განხილვისთვის აჩერებს.',
    'Done after weeks of letters and retyped reports (illustrative). The money arrived, but the audit office could not tie every payment to its use.':
      'დასრულდა წერილებისა და ხელახლა აკრეფილი ანგარიშების კვირების შემდეგ (საილუსტრაციო). ფული მივიდა, მაგრამ აუდიტის სამსახურმა ყოველი გადახდა მის გამოყენებასთან ვერ დააკავშირა.',
    '1 of 5 · Request. The site visit, the signed evidence and the own-record checks are done. The confirmed payment reaches AFC through the gateway.':
      '1 / 5 · მოთხოვნა. ადგილზე ვიზიტი, ხელმოწერილი მტკიცებულება და საკუთარი ჩანაწერების შემოწმებები დასრულებულია. დადასტურებული გადახდა AFC-ს კარიბჭით აღწევს.',
    '2 of 5 · Accept. The treasury’s funds for the cleared payments only are accepted on the source anchor’s reserve. Flagged records are not funded.':
      '2 / 5 · მიღება. ხაზინის სახსრები მხოლოდ გასუფთავებული გადახდებისთვის წყარო ანკერის რეზერვზე მიიღება. მონიშნული ჩანაწერები არ ფინანსდება.',
    '3 of 5 · Issue. After acceptance, the proof of transaction is recorded in NodeChain (AST). ArosCoin is issued 1 = 1 against the confirmed funds.':
      '3 / 5 · გაცემა. მიღების შემდეგ ტრანზაქციის დადასტურება NodeChain-ში (AST) ჩაიწერება. ArosCoin გაიცემა 1 = 1 დადასტურებული სახსრების სანაცვლოდ.',
    'Done. Each of the 3 tranches waited for paper reviews, personal data crossed borders in this example, and impact was pieced together at the end.':
      'დასრულდა. 3 ტრანშიდან თითოეული ქაღალდის განხილვებს ელოდა, ამ მაგალითში პერსონალური მონაცემები საზღვრებს გადაკვეთა და გავლენა ბოლოს ნაწილ-ნაწილ შეიკრიბა.',
    'The credit sits in a suspense account until a clerk matches it. This is a queue, not a hold on the buyer’s funds. Illustrative: one to two days.':
      'ჩარიცხვა გაურკვეველ ანგარიშზე დგას, სანამ მოხელე მას არ შეათანხმებს. ეს რიგია და არა მყიდველის სახსრების დაბლოკვა. საილუსტრაციოდ: ერთი-ორი დღე.',
    '5 of 5 · Output. The bank credits confirmed accounts. Its cash-out agent pays the signed no-ID cases in cash. Notices go out through the gateway.':
      '5 / 5 · გაცემა. ბანკი დადასტურებულ ანგარიშებს რიცხავს. მისი ნაღდი ფულის გამცემი აგენტი ხელმოწერილ ID-ის გარეშე შემთხვევებს ნაღდით უხდის. შეტყობინებები კარიბჭით იგზავნება.',
    'A duty notice with a payment reference goes to Meridian Imports Ltd, by post or at the counter. It can take a working day or more (illustrative).':
      'ბაჟის შეტყობინება გადახდის მითითებით Meridian Imports Ltd-ს ფოსტით ან სალაროსთან გადაეცემა. ამას ერთი სამუშაო დღე ან მეტი შეიძლება დასჭირდეს (საილუსტრაციო).',
    'Done. Each leg booked on its own ledger, linked by evidence in NodeChain. No manual match between the ledgers; each institution still reconciles.':
      'დასრულდა. თითოეული ნაწილი საკუთარ რეესტრში აისახა, NodeChain-ში მტკიცებულებით დაკავშირებული. რეესტრებს შორის ხელით შეჯერება არ არის; თითოეული ინსტიტუცია მაინც ათანხმებს.',
    'Revenue Authority issues the assessment under ID A-48213. The decision stays with the authority and can be appealed within the period set by law.':
      'Revenue Authority დარიცხვას ID A-48213-ით გასცემს. გადაწყვეტილება ორგანოსთან რჩება და კანონით დადგენილ ვადაში შეიძლება გასაჩივრდეს.',
    'Separately, Debt Management Office sends the allotment to the registry as a file package, in the afternoon batch. Nothing ties it to the payment.':
      'ცალკე, Debt Management Office განაწილებას რეესტრს ფაილების პაკეტად უგზავნის, შუადღის პარტიაში. არაფერი აკავშირებს მას გადახდასთან.',
    'The message arrives after the cut-off. It waits for the next morning window. Illustrative: about ten hours. This is a queue, not a hold on funds.':
      'შეტყობინება დახურვის შემდეგ მოდის. ის მომდევნო დილის ფანჯარას ელოდება. საილუსტრაციოდ: დაახლოებით ათი საათი. ეს რიგია და არა სახსრების დაბლოკვა.',
    '5 of 5 · Output. The bank credits $150 to each of the 3 cleared people on its own books. Notices leave through the gateway. The process ends here.':
      '5 / 5 · გაცემა. ბანკი გასუფთავებული 3 პირიდან თითოეულს პირიდან თითოეულს $150-ს საკუთარ ბალანსზე რიცხავს. შეტყობინებები კარიბჭით გადის. პროცესი აქ სრულდება.',
    'The audit office tries to trace each payment to its use across three sets of books: ministry, regional and municipal. Each set is matched by hand.':
      'აუდიტის სამსახური ცდილობს თითოეული გადახდა მის გამოყენებამდე სამ წიგნში მიაკვლიოს: სამინისტროს, რეგიონულსა და მუნიციპალურ. თითოეული ხელით შეჯერდება.',
    'The CBDC ledger closed at 17:00 and the bank ledger runs to 18:00. The instruction waits in the bank’s outbox until Central Bank reopens at 09:00.':
      'CBDC რეესტრი 17:00-ზე დაიხურა, ბანკის რეესტრი კი 18:00-მდე მუშაობს. ინსტრუქცია ბანკის გამავალ რიგში ელოდება, სანამ ცენტრალური ბანკი 09:00-ზე ხელახლა არ გაიხსნება.',
    '2 of 5 · Accept. The EUR anchor accepts the funds on its reserve account. AFC checks them against the request. AFC holds no funds; the anchor does.':
      '2 / 5 · მიღება. EUR ანკერი სახსრებს თავის სარეზერვო ანგარიშზე იღებს. AFC მათ მოთხოვნას ადარებს. AFC სახსრებს არ ფლობს; ანკერი ფლობს.',
    '3 of 5 · Issue. Only after acceptance, the proof of transaction goes to NodeChain (AST). AST issues ArosCoin 1 = 1 against the confirmed USD funds.':
      '3 / 5 · გაცემა. მხოლოდ მიღების შემდეგ ტრანზაქციის დადასტურება NodeChain-ში (AST) გადადის. AST ArosCoin-ს 1 = 1 გასცემს დადასტურებული USD სახსრების სანაცვლოდ.',
    'In this example the whole budget is pre-funded to the bank’s programme account before anyone is paid. Pre-funding is one pattern, not the only one.':
      'ამ მაგალითში მთელი ბიუჯეტი ბანკის პროგრამულ ანგარიშზე წინასწარ ფინანსდება, სანამ ვინმეს გადაუხდიან. წინასწარ დაფინანსება ერთ-ერთი ნიმუშია და არა ერთადერთი.',
    'Ministry of Finance looks up its spreadsheet and the paper annex. A budget-code typo in its own file is found by hand (illustrative: a day or two).':
      'Ministry of Finance თავის ცხრილსა და ქაღალდის დანართს ამოწმებს. საბიუჯეტო კოდის შეცდომა მის საკუთარ ფაილში ხელით მოიძებნა (საილუსტრაციოდ: ერთი-ორი დღე).',
    'Paid weeks after the work was done. Paper moved between desks, and the invoice went back once for correction. Milestones 2–3 follow the same route.':
      'გადახდა სამუშაოს დასრულებიდან კვირების შემდეგ. ქაღალდი მაგიდებს შორის მოძრაობდა და ინვოისი შესწორებისთვის ერთხელ დაბრუნდა. ეტაპები 2–3 იმავე გზით მიჰყვება.',
    '4 of 5 · Accept and convert. The GEL anchor accepts ArosCoin and converts it at its own quote. AFC checks its reserve. The GEL window still applies.':
      '4 / 5 · მიღება და კონვერტაცია. GEL ანკერი ArosCoin-ს იღებს და საკუთარი კურსით აკონვერტირებს. AFC მის რეზერვს ამოწმებს. GEL ფანჯარა ჯერ კიდევ მოქმედებს.',
    '5 of 5 · Output. The exporter’s bank is credited GEL on its own books. Import customs reads the evidence through the gateway and releases the goods.':
      '5 / 5 · გაცემა. ექსპორტიორის ბანკს GEL საკუთარ წიგნებზე ერიცხება. საიმპორტო საბაჟო მტკიცებულებას კარიბჭით კითხულობს და საქონელს ათავისუფლებს.',
    '5 of 5 · Output. The treasury is credited on its own books. The donor gets a notice with signed results and no personal data. The process ends here.':
      '5 / 5 · გაცემა. ხაზინას საკუთარ წიგნებზე ერიცხება. დონორი იღებს შეტყობინებას ხელმოწერილი შედეგებით და პერსონალური მონაცემების გარეშე. პროცესი აქ სრულდება.',
    'On site, the verifier checks calibration certificates against the physical meters, reads the logs and samples readings. Typically two to three days.':
      'ადგილზე ვერიფიკატორი კალიბრაციის სერტიფიკატებს ფიზიკურ მრიცხველებს ადარებს, ჟურნალებს კითხულობს და ჩვენებებს შერჩევით ამოწმებს. როგორც წესი, ორი-სამი დღე.',
    'The registry checks the investor’s account and eligibility in its own queue. Such queues are often run in batches; this one waits for the next batch.':
      'რეესტრი ინვესტორის ანგარიშსა და უფლებამოსილებას საკუთარ რიგში ამოწმებს. ასეთი რიგები ხშირად პარტიებად მუშაობს; ეს მომდევნო პარტიას ელოდება.',
    'The treasury cannot tell which assessment the money belongs to. It parks the amount in a suspense account, unallocated. This is a real hold of funds.':
      'ხაზინა ვერ ადგენს, რომელ დარიცხვას ეკუთვნის ფული. ის თანხას გაურკვეველ ანგარიშზე, გაუნაწილებლად ათავსებს. ეს სახსრების რეალური დაბლოკვაა.',
    '2 of 5 · Request and accept. Treasury instructs $2,000,000. Bank 2 confirms the debit, AFC routes it, and the anchor accepts the funds on its reserve.':
      '2 / 5 · მოთხოვნა და მიღება. ხაზინა $2,000,000-ს ავალებს. ბანკი 2 დებეტს ადასტურებს, AFC მას მარშრუტებს და ანკერი სახსრებს თავის რეზერვზე იღებს.',
    '3 of 5 · Issue. After acceptance, the proof goes to NodeChain and AST issues ArosCoin 1 = 1. The CBDC leg is closed until 09:00, so the process waits.':
      '3 / 5 · გაცემა. მიღების შემდეგ დადასტურება NodeChain-ში გადადის და AST ArosCoin-ს 1 = 1 გასცემს. CBDC ნაწილი 09:00-მდე დახურულია, ამიტომ პროცესი ელოდება.',
    '3 of 5 · Output. The treasury’s anchor accepts ArosCoin and pays out EUR from its reserve, with no conversion. The treasury books it on its own books.':
      '3 / 5 · გაცემა. ხაზინის ანკერი ArosCoin-ს იღებს და თავისი რეზერვიდან EUR-ს გასცემს, კონვერტაციის გარეშე. ხაზინა მას საკუთარ ბალანსზე ატარებს.',
    'An exporter in Georgia banks with Caucasus Trade Bank. The goods have shipped to a buyer in Kazakhstan. The exporter is owed GEL 337,500, paid in GEL.':
      'საქართველოში ექსპორტიორი Caucasus Trade Bank-თან ბანკობს. საქონელი ყაზახეთში მყიდველს გაეგზავნა. ექსპორტიორს GEL 337,500 ერგება, GEL-ში გადასახდელი.',
    '1 of 5 · Request. Each institution checks its own side first. The confirmed payment reaches AFC through the gateway, which routes it to the KZT anchor.':
      '1 / 5 · მოთხოვნა. თითოეული ინსტიტუცია ჯერ საკუთარ მხარეს ამოწმებს. დადასტურებული გადახდა AFC-ს კარიბჭით აღწევს, რომელიც მას KZT ანკერს უგზავნის.',
    '3 of 5 · Issue. After acceptance, AFC instructs NodeChain. The proof of transaction is recorded, and ArosCoin is issued 1 = 1. No token existed before.':
      '3 / 5 · გაცემა. მიღების შემდეგ AFC NodeChain-ს აძლევს ინსტრუქციას. ტრანზაქციის დადასტურება ჩაიწერება და ArosCoin გაიცემა 1 = 1. ტოკენი ადრე არ არსებობდა.',
    'Outside this clock: at month end customs and the treasury reconcile their accounts. Some payments are still matched by hand weeks later (illustrative).':
      'ამ საათის გარეთ: თვის ბოლოს საბაჟო და ხაზინა თავიანთ ანგარიშებს ათანხმებენ. ზოგი გადახდა კვირების შემდეგაც ხელით ეთანხმება (საილუსტრაციო).',
    'The budget law sets €60,000,000 in transfers to 3 regions, Northern Region first. Ministry of Finance has to pay it out under the published conditions.':
      'საბიუჯეტო კანონი 3 რეგიონზე €60,000,000-იან ტრანსფერს ადგენს, პირველი Northern Region. Ministry of Finance მას გამოქვეყნებული პირობებით უნდა გასცეს.',
    'The payment reference omits the invoice number. The bank asks the buyer to resend the order, and the buyer answers by phone. Illustrative: about a day.':
      'გადახდის მითითებას ინვოისის ნომერი აკლია. ბანკი მყიდველს ორდერის ხელახლა გაგზავნას სთხოვს და მყიდველი ტელეფონით პასუხობს. საილუსტრაციოდ: დაახლოებით ერთი დღე.',
    '1 of 5 · Request. The confirmed payment arrives through the gateway with the signed result for 25,000 t CO2e and the ministry’s approval. AFC routes it.':
      '1 / 5 · მოთხოვნა. დადასტურებული გადახდა კარიბჭით მოდის 25,000 t CO2e-ის ხელმოწერილი შედეგითა და სამინისტროს დამტკიცებით. AFC მას მარშრუტებს.',
    '1 of 5 · View. Treasury asks for the group position. AFC routes the request to each bank, which confirms its own subsidiary’s balance under its mandate.':
      '1 / 5 · ხედვა. ხაზინა ჯგუფის პოზიციას ითხოვს. AFC მოთხოვნას თითოეულ ბანკს უგზავნის, რომელიც თავისი შვილობილი კომპანიის ნაშთს თავისი მანდატით ადასტურებს.',
    '2 of 5 · Accept and issue. The payer’s EUR anchor accepts the funds on its reserve. Only then NodeChain records the proof and AST issues ArosCoin 1 = 1.':
      '2 / 5 · მიღება და გაცემა. გადამხდელის EUR ანკერი სახსრებს თავის რეზერვზე იღებს. მხოლოდ ამის შემდეგ NodeChain დადასტურებას წერს და AST ArosCoin-ს 1 = 1 გასცემს.',
    'Where the risk system selected the shipment, officers inspect it physically. The inspection takes the same time on both routes (illustrative: two days).':
      'სადაც რისკის სისტემამ გზავნილი შეარჩია, ოფიცრები მას ფიზიკურად ამოწმებენ. შემოწმება ორივე გზაზე ერთსა და იმავე დროს მოითხოვს (საილუსტრაციოდ: ორი დღე).',
    '1 of 5 · Request. The bank runs its own checks, then sends one confirmed instruction and its funds through the gateway. AFC routes it to the deposit leg.':
      '1 / 5 · მოთხოვნა. ბანკი საკუთარ შემოწმებებს ატარებს, შემდეგ ერთ დადასტურებულ ინსტრუქციასა და თავის სახსრებს კარიბჭით უგზავნის. AFC მას დეპოზიტის ნაწილს უგზავნის.',
    '4 of 5 · Accept and convert. At 09:00 the central bank checks permission, limit and availability. The CBDC anchor accepts ArosCoin and converts it 1 = 1.':
      '4 / 5 · მიღება და კონვერტაცია. 09:00-ზე ცენტრალური ბანკი ნებართვას, ლიმიტსა და ხელმისაწვდომობას ამოწმებს. CBDC ანკერი ArosCoin-ს იღებს და 1 = 1 აკონვერტირებს.',
    '5 of 5 · Output. Bank 1 is credited $2,000,000 on its own books; Bank 2 has debited Sub B. The holding is notified through the gateway. The process ends.':
      '5 / 5 · გაცემა. ბანკი 1-ს საკუთარ წიგნებზე $2,000,000 ერიცხება; ბანკი 2-მა Sub B დებეტა. ჰოლდინგს კარიბჭით ეცნობება. პროცესი სრულდება.',
    'The importer’s bank blocks KZT 60,000,000 on the buyer’s account. This hold is real: the buyer cannot use the money until the payment completes or fails.':
      'იმპორტიორის ბანკი მყიდველის ანგარიშზე KZT 60,000,000-ს ბლოკავს. ეს დაბლოკვა რეალურია: მყიდველს ფულის გამოყენება არ შეუძლია, სანამ გადახდა არ დასრულდება ან არ ჩავარდება.',
    '1 of 5 · Request. Each institution checks its own data: 4 accounts, 1 without ID. Through the gateway, AFC routes the confirmed transfer to the donor leg.':
      '1 / 5 · მოთხოვნა. თითოეული ინსტიტუცია საკუთარ მონაცემებს ამოწმებს: 4 ანგარიში, 1 ID-ის გარეშე. კარიბჭით AFC დადასტურებულ გადარიცხვას დონორის ნაწილს უგზავნის.',
    '1 of 5 · Request. Each institution has checked its own data; two records are flagged for review. AFC receives the signed list and payment and routes them.':
      '1 / 5 · მოთხოვნა. თითოეულმა ინსტიტუციამ საკუთარი მონაცემები შეამოწმა; ორი ჩანაწერი მონიშნულია განსახილველად. AFC ხელმოწერილ სიასა და გადახდას იღებს და მარშრუტებს.',
    '5 of 5 · Output. Customs is credited on its own books, matches D-77204 and signs the release order. Inspection, if selected, takes the same time as today.':
      '5 / 5 · გაცემა. საბაჟოს საკუთარ წიგნებზე ერიცხება, ემთხვევა D-77204-ს და გაცემის ბრძანებას ხელს აწერს. შემოწმება, თუ შეირჩა, დღევანდელივით დროს მოითხოვს.',
    '5 of 5 · Output. The supplier’s bank credits $4,000,000 on its own books. Notices and a reconciliation record leave through the gateway. The process ends.':
      '5 / 5 · გაცემა. მომწოდებლის ბანკი საკუთარ წიგნებზე $4,000,000-ს რიცხავს. შეტყობინებები და შეჯერების ჩანაწერი კარიბჭით გადის. პროცესი სრულდება.',
    'The treasury pays €1,000,000 through the central bank’s payment system to the company’s bank. Settlement is same day or next day, depending on the system.':
      'ხაზინა €1,000,000-ს ცენტრალური ბანკის საგადახდო სისტემით კომპანიის ბანკს უხდის. ანგარიშსწორება იმავე დღეს ან მომდევნო დღეს ხდება, სისტემის მიხედვით.',
    '1 of 5 · Request. Regions confirm account, budget line and conditions version. AFC receives the request via the gateway and routes it to the source anchor.':
      '1 / 5 · მოთხოვნა. რეგიონები ანგარიშს, საბიუჯეტო მუხლსა და პირობების ვერსიას ადასტურებენ. AFC მოთხოვნას კარიბჭით იღებს და წყარო ანკერს უგზავნის.',
    'Overnight the treasury sends customs an end-of-day statement file. An officer prints it the next morning. The payment is listed with no declaration number.':
      'ღამით ხაზინა საბაჟოს დღის ბოლოს ამონაწერის ფაილს უგზავნის. ოფიცერი მას მომდევნო დილით ბეჭდავს. გადახდა დეკლარაციის ნომრის გარეშეა ჩამოწერილი.',
    '2 of 5 · Accept. The deposit anchor accepts the funds on its own reserve account. AFC checks them against the instruction, and the transaction is confirmed.':
      '2 / 5 · მიღება. დეპოზიტის ანკერი სახსრებს საკუთარ სარეზერვო ანგარიშზე იღებს. AFC მათ ინსტრუქციას ადარებს და ტრანზაქცია დასტურდება.',
    '5 of 5 · Output. GEL is credited to Debt Management Office on its own books. NodeChain links the cash and registry proofs. Notices go out. The process ends.':
      '5 / 5 · გაცემა. GEL Debt Management Office-ს საკუთარ წიგნებზე ერიცხება. NodeChain ნაღდი ფულისა და რეესტრის დადასტურებებს აკავშირებს. შეტყობინებები იგზავნება. პროცესი სრულდება.',
    'Recovery starts months later: a letter goes to the person who got the duplicate. Many rules need a further process to recover the money (varies by country).':
      'თანხის დაბრუნება თვეების შემდეგ იწყება: წერილი იგზავნება იმ პირთან, ვინც დუბლიკატი მიიღო. ბევრი წესი ფულის დასაბრუნებლად დამატებით პროცესს მოითხოვს (ქვეყნის მიხედვით განსხვავდება).',
    'Riverside Steel compiles the paper pack: claim spreadsheet, twelve months of meter logs, calibration certificates and invoices. Illustrative: about ten days.':
      'Riverside Steel ქაღალდის პაკეტს აგროვებს: განაცხადის ცხრილი, თორმეტი თვის მრიცხველის ჟურნალები, კალიბრაციის სერტიფიკატები და ინვოისები. საილუსტრაციოდ: დაახლოებით ათი დღე.',
    '4 of 5 · Accept and convert. The payout anchor accepts ArosCoin and pays USD, 1 = 1. The North Valley local authority checks 1 no-ID case in person, over days.':
      '4 / 5 · მიღება და კონვერტაცია. გამცემი ანკერი ArosCoin-ს იღებს და USD-ს უხდის, 1 = 1. North Valley-ის ადგილობრივი თვითმმართველობა ID-ის გარეშე 1 შემთხვევას პირადად ამოწმებს, დღეების განმავლობაში.',
    'With the slip in hand the clerk matches all three. The treasury allocates the money and Atlas Trading Ltd’s account shows “paid”. Illustrative: about four days.':
      'ქვითარი ხელთ, მოხელე სამივეს ათანხმებს. ხაზინა თანხას ანაწილებს და Atlas Trading Ltd-ის ანგარიში „გადახდილს“ აჩვენებს. საილუსტრაციოდ: დაახლოებით ოთხი დღე.',
    'Done. Caucasus Trade Bank was credited GEL 337,500 after three payment legs, two customs steps and a manual match. Each stage had its own cut-off, fee and check.':
      'დასრულდა. Caucasus Trade Bank-ს GEL 337,500 ჩაერიცხა სამი გადახდის ნაწილის, ორი საბაჟო ნაბიჯისა და ხელით შეჯერების შემდეგ. თითოეულ ეტაპს საკუთარი დახურვის დრო, საკომისიო და შემოწმება ჰქონდა.',
    'Later, Atlas Trading Ltd claims a refund of €144,000 (12% of the tax) on a paper form, with copies of the slip and the assessment. Illustrative: a month or more.':
      'მოგვიანებით Atlas Trading Ltd €144,000-ის (გადასახადის 12%) დაბრუნებას ითხოვს ქაღალდის ფორმით, ქვითრისა და დარიცხვის ასლებით. საილუსტრაციოდ: თვე ან მეტი.',
    'Meridian Imports Ltd or its customs broker files the declaration: goods, origin, tariff code and value $800,000. Scanned invoice and bill of lading are attached.':
      'Meridian Imports Ltd ან მისი საბაჟო ბროკერი დეკლარაციას წარადგენს: საქონელი, წარმოშობა, ტარიფის კოდი და ღირებულება $800,000. სკანირებული ინვოისი და სატვირთო ზედნადები თან ერთვის.',
    'Ministry of Finance’s budget desk turns the law into a spreadsheet and splits the allocation by region. Formulas are checked by hand (illustrative: about a day).':
      'Ministry of Finance-ის საბიუჯეტო განყოფილება კანონს ცხრილად აქცევს და განაწილებას რეგიონების მიხედვით ყოფს. ფორმულები ხელით მოწმდება (საილუსტრაციოდ: დაახლოებით ერთი დღე).',
    '2 of 5 · Accept. The USD anchor accepts the funds on its reserve account, held for AFC. AFC checks them against the request, and the USD transaction is confirmed.':
      '2 / 5 · მიღება. USD ანკერი სახსრებს თავის სარეზერვო ანგარიშზე იღებს, AFC-სთვის დაცული. AFC მათ მოთხოვნას ადარებს და USD ტრანზაქცია დასტურდება.',
    '3 of 5 · Issue. After acceptance, the proof goes to NodeChain and AST issues ArosCoin 1 = 1. AFC routes the title instruction to the registry, in its open window.':
      '3 / 5 · გაცემა. მიღების შემდეგ დადასტურება NodeChain-ში გადადის და AST ArosCoin-ს 1 = 1 გასცემს. AFC საკუთრების ინსტრუქციას რეესტრს მისი ღია ფანჯარაში უგზავნის.',
    '5 of 5 · Output. The company’s bank is credited €1,000,000 on its own books. Notices go to the company and the ministry through the gateway. The process ends here.':
      '5 / 5 · გაცემა. კომპანიის ბანკს საკუთარ წიგნებზე €1,000,000 ერიცხება. შეტყობინებები კომპანიასა და სამინისტროს კარიბჭით ეგზავნება. პროცესი აქ სრულდება.',
    'A shipment for Meridian Imports Ltd reaches Port Customs Office. It cannot leave the yard until the declaration is filed, the duty is paid and customs releases it.':
      'Meridian Imports Ltd-ის გზავნილი Port Customs Office-ს აღწევს. ის ეზოს ვერ დატოვებს, სანამ დეკლარაცია არ წარდგება, ბაჟი არ გადაიხდება და საბაჟო არ გაათავისუფლებს.',
    'Done after months (illustrative). The payment was matched by hand after queries, and the refund of €144,000 needed a paper claim, a queue and a second payment run.':
      'დასრულდა თვეების შემდეგ (საილუსტრაციო). გადახდა შეკითხვების შემდეგ ხელით შეჯერდა, ხოლო €144,000-ის დაბრუნებას ქაღალდის განაცხადი, რიგი და მეორე გადახდების პარტია დასჭირდა.',
    'Done in days, mostly the authority’s own review (illustrative). The payment and the €144,000 refund sit on one trail under ID A-48213. Nothing was matched by hand.':
      'დასრულდა დღეებში, ძირითადად ორგანოს საკუთარი განხილვის გამო (საილუსტრაციო). გადახდა და €144,000-ის დაბრუნება ერთ კვალზეა ID A-48213-ის ქვეშ. არაფერი შეჯერებულა ხელით.',
    'Done. Tranche 1 of 3 was released on signed evidence. Tranches 2 to 3 repeat the same five steps on their own milestones. The donor saw results, not personal data.':
      'დასრულდა. 3 ტრანშიდან ტრანში 1 ხელმოწერილ მტკიცებულებაზე გაიცა. ტრანშები 2–3 იმავე ხუთ ნაბიჯს იმეორებს საკუთარ ეტაპებზე. დონორმა შედეგები ნახა და არა პერსონალური მონაცემები.',
    'Released. The goods waited in the yard for the notice, the bank, the paper proof and the bank’s letter. Duty $96,000; the inspection time was the same as with AFC.':
      'გაცემულია. საქონელი ეზოში შეტყობინებას, ბანკს, ქაღალდზე დადასტურებასა და ბანკის წერილს ელოდა. ბაჟი $96,000; შემოწმების დრო AFC-ის შემთხვევის იდენტური იყო.',
    '1 of 5 · Request. Bank, treasury and authority each confirm ID A-48213 on their own records. AFC gets the payment through the gateway and routes it to the payer’s leg.':
      '1 / 5 · მოთხოვნა. ბანკი, ხაზინა და ორგანო თითოეული საკუთარ ჩანაწერებზე ადასტურებს ID A-48213-ს. AFC გადახდას კარიბჭით იღებს და გადამხდელის ნაწილს უგზავნის.',
    'Done. The bank and customs each confirmed on their own books, linked by D-77204. No paper proof travelled. An inspection, where selected, takes the same time as today.':
      'დასრულდა. ბანკმა და საბაჟომ თითოეულმა საკუთარ წიგნებზე დაადასტურა, D-77204-ით დაკავშირებული. ქაღალდის დადასტურება არ გადაადგილებულა. შემოწმება, სადაც შეირჩა, დღევანდელივით დროს მოითხოვს.',
    'The money arrives unallocated, with a short reference. Each region holds it in a suspense account until the notice is matched. This is a real hold: no one can spend it.':
      'ფული გაუნაწილებლად მოდის, მოკლე მითითებით. თითოეული რეგიონი მას გაურკვეველ ანგარიშზე ინახავს, სანამ შეტყობინება არ შეჯერდება. ეს რეალური დაბლოკვაა: ვერავინ დახარჯავს.',
    '5 of 5 · Payout. The treasury pays €144,000 on its own books and the bank credits Atlas Trading Ltd. Atlas Trading Ltd is notified through the gateway. The process ends.':
      '5 / 5 · გაცემა. ხაზინა €144,000-ს საკუთარ წიგნებზე უხდის და ბანკი Atlas Trading Ltd-ს რიცხავს. Atlas Trading Ltd-ს კარიბჭით ეცნობება. პროცესი სრულდება.',
    '1 of 5 · Request. After a site visit of days, the verifier signs milestone 1 and AFC checks it. The donor approves tranche 1 ($3,333,333). AFC routes it to the USD anchor.':
      '1 / 5 · მოთხოვნა. რამდენიმე დღის ადგილზე ვიზიტის შემდეგ ვერიფიკატორი ეტაპ 1-ს ხელს აწერს და AFC მას ამოწმებს. დონორი ტრანშ 1-ს ამტკიცებს ($3,333,333). AFC მას USD ანკერს უგზავნის.',
    'Riverside Steel finishes an efficiency project under the Ministry of Energy scheme. Its own meters show 30,000 t CO2e avoided. The figure is the company’s own, not yet checked.':
      'Riverside Steel Ministry of Energy-ის სქემით ეფექტიანობის პროექტს ამთავრებს. მისი საკუთარი მრიცხველები 30,000 t CO2e თავიდან აცილებულად აჩვენებს. მაჩვენებელი კომპანიისაა და ჯერ არ შემოწმებულა.',
    'Done in about a day (illustrative). The conditions were signed once, each region checked them on its own books, and €20,000,000 per region is linked by reference to its receipt.':
      'დასრულდა დაახლოებით ერთ დღეში (საილუსტრაციო). პირობები ერთხელ ხელმოწერილია, თითოეულმა რეგიონმა ისინი საკუთარ წიგნებზე შეამოწმა, და €20,000,000 თითო რეგიონზე მითითებით უკავშირდება მისი ჩარიცხვის დადასტურებას.',
    'Done. Paid on the signed result. The five AFC steps took minutes; the on-site check still took about three days, as it does today. The ministry’s approval remains its own check.':
      'დასრულდა. გადახდა ხელმოწერილ შედეგზეა დაფუძნებული. AFC-ის ხუთმა ნაბიჯმა წუთები მოითხოვა; ადგილზე შემოწმებას მაინც დაახლოებით სამი დღე დასჭირდა, როგორც დღეს. სამინისტროს დამტკიცება მისივე შემოწმებად რჩება.',
    '4 of 5 · Decision. Atlas Trading Ltd claims €144,000 on ID A-48213. Revenue Authority signs the decision. AFC checks the signature and records it on the trail. It decides nothing.':
      '4 / 5 · გადაწყვეტილება. Atlas Trading Ltd €144,000-ს ითხოვს ID A-48213-ზე. Revenue Authority გადაწყვეტილებას ხელს აწერს. AFC ხელმოწერას ამოწმებს და კვალში წერს. ის არაფერს წყვეტს.',
    '1 of 5 · Request. Each owner checks its own records for Investor Ltd. The investor’s bank sends the confirmed payment and funds through the gateway. AFC routes them to the USD anchor.':
      '1 / 5 · მოთხოვნა. თითოეული მფლობელი Investor Ltd-ის შესახებ საკუთარ ჩანაწერებს ამოწმებს. ინვესტორის ბანკი დადასტურებულ გადახდასა და სახსრებს კარიბჭით უგზავნის. AFC მათ USD ანკერს უგზავნის.',
    'Done. The treasury funded only the cleared payments, so no float waited at the bank. Two flagged records went to a caseworker, and nobody was refused. $150 reached each cleared person.':
      'დასრულდა. ხაზინამ მხოლოდ გასუფთავებული გადახდები დააფინანსა, ამიტომ ბანკში წინასწარ დაფინანსებული თანხა არ ელოდა. ორი მონიშნული ჩანაწერი სოციალურ მუშაკს გადაეცა და არავის უარი არ უთქვამთ. $150 თითოეულ გასუფთავებულ პირს მიუვიდა.',
    'Illustrative model. AFC holds no funds; the anchors hold their own reserves. The crypto anchor converts only because the request names a crypto asset. Timings are examples, not quotes.':
      'საილუსტრაციო მოდელი. AFC სახსრებს არ ფლობს; ანკერები საკუთარ რეზერვებს ფლობენ. კრიპტო ანკერი აკონვერტირებს მხოლოდ იმიტომ, რომ მოთხოვნა კრიპტო აქტივს ასახელებს. ვადები მაგალითებია და არა კოტირებები.',
    'Done. 3 banks answered by e-mail and paper, the workbook was retyped by hand, and Sub A was funded days later through a paper order and a clearing batch. All durations are illustrative.':
      'დასრულდა. 3 ბანკმა ელფოსტითა და ქაღალდით უპასუხა, სამუშაო წიგნი ხელით ხელახლა აიკრიფა, და Sub A დღეების შემდეგ დაფინანსდა ქაღალდის ორდერითა და კლირინგული პარტიით. ყველა ხანგრძლივობა საილუსტრაციოა.',
    'A bank sends a fiat amount to one crypto wallet, delivered in the asset the request names. Today it passes through an exchange with holds at every hop. With AFC, one process delivers it.':
      'ბანკი ფიატ თანხას ერთ კრიპტო საფულეზე უგზავნის, მოთხოვნაში დასახელებულ აქტივად მიწოდებულს. დღეს ის ბირჟაზე გადის, ყოველ ეტაპზე დაბლოკვებით. AFC-ით ერთი პროცესი მას აწვდის.',
    'Done. 3 banks confirmed their own balances in one pass, the holding saw only what the mandates allow, and Bank 1 and Bank 2 each booked their own side. AFC held no accounts and no funds.':
      'დასრულდა. 3 ბანკმა თავიანთი ნაშთები ერთი გავლით დაადასტურა, ჰოლდინგმა მხოლოდ ის ნახა, რასაც მანდატები იძლევა, და ბანკმა 1-მა და ბანკმა 2-მა თითოეულმა თავისი მხარე გაატარა. AFC-ს არც ანგარიშები ჰქონდა და არც სახსრები.',
    'Paid months after the claim, in this illustration. The gap between claim and data showed up only when the ministry re-keyed the verified figure, and the evidence sits in paper files at three offices.':
      'გადახდა განაცხადიდან თვეების შემდეგ, ამ ილუსტრაციაში. სხვაობა განაცხადსა და მონაცემებს შორის მხოლოდ მაშინ გამოჩნდა, როცა სამინისტრომ დადასტურებული მაჩვენებელი ხელახლა აკრიფა, და მტკიცებულება ქაღალდის ფაილებშია სამ ოფისში.',
    'Done. Five steps: request, accept, issue, accept and convert, output. GEL was credited to Debt Management Office. The registry recorded the title on its own register; AFC held no securities and no cash.':
      'დასრულდა. ხუთი ნაბიჯი: მოთხოვნა, მიღება, გაცემა, მიღება და კონვერტაცია, გაცემა. GEL Debt Management Office-ს ჩაერიცხა. რეესტრმა საკუთრება საკუთარ რეესტრში ჩაწერა; AFC-ს არც ფასიანი ქაღალდები ჰქონდა და არც ნაღდი ფული.',
    'Done. The exporter’s bank was credited GEL 337,500 in five AFC steps. Each institution still applied its own rules, cut-offs and checks, once, on its own circle. Physical inspection still takes its time.':
      'დასრულდა. ექსპორტიორის ბანკს GEL 337,500 ჩაერიცხა AFC-ის ხუთ ნაბიჯში. თითოეულმა ინსტიტუციამ მაინც საკუთარი წესები, დახურვის დრო და შემოწმებები გამოიყენა, ერთხელ, საკუთარ წრეში. ფიზიკურ შემოწმებას მაინც თავისი დრო სჭირდება.',
    'A government contract is paid in milestones. Today each milestone waits for paper acts, desk approvals and a payment run. With AFC, the signed evidence is checked once and the treasury pays on its own books.':
      'სახელმწიფო ხელშეკრულება ეტაპობრივად ფასდება. დღეს თითოეული ეტაპი ქაღალდის აქტებს, მაგიდების დამტკიცებებსა და გადახდების პარტიას ელოდება. AFC-ით ხელმოწერილი მტკიცებულება ერთხელ მოწმდება და ხაზინა საკუთარ წიგნებზე უხდის.',
    'Goods cross a border one way and the payment travels back, through several rulebooks, cut-offs and manual matches in turn. With AFC, each institution checks its own side once, and one process carries the payment.':
      'საქონელი საზღვარს ერთი მიმართულებით კვეთს და გადახდა უკან მოდის, რამდენიმე წესის, დახურვის დროისა და ხელით შეჯერების გავლით, რიგრიგობით. AFC-ით თითოეული ინსტიტუცია საკუთარ მხარეს ერთხელ ამოწმებს და ერთი პროცესი გადახდას ატარებს.',
    'An importer pays duty before its goods leave the port yard. Today the bank pays without the declaration number, and the proof travels back on paper. With AFC the duty payment is linked to the declaration ID, and customs still decides release.':
      'იმპორტიორი ბაჟს იხდის, სანამ მისი საქონელი პორტის ეზოს დატოვებს. დღეს ბანკი დეკლარაციის ნომრის გარეშე იხდის და დადასტურება ქაღალდზე უკან მოდის. AFC-ით ბაჟის გადახდა დეკლარაციის ID-თან არის დაკავშირებული, და საბაჟო მაინც წყვეტს გაცემას.',
    'A bank moves value between its deposit ledger and the central bank’s CBDC ledger. Today the ledgers keep separate hours and a manual match, and a prefunded account sits idle. With AFC one process links both legs, and each ledger still books its own.':
      'ბანკი ღირებულებას თავის დეპოზიტების რეესტრსა და ცენტრალური ბანკის CBDC რეესტრს შორის გადააქვს. დღეს რეესტრებს ცალკე სამუშაო საათები და ხელით შეჯერება აქვთ, და წინასწარ დაფინანსებული ანგარიში უმოქმედო რჩება. AFC-ით ერთი პროცესი ორივე ნაწილს აკავშირებს, და თითოეული რეესტრი მაინც საკუთარს ატარებს.',
    'Done. Cash was booked on day 1 and the bond was credited a day or two later, after a registry queue and a custodian query. The two were matched by hand after that. Two routes, several files and paper advices, and a manual match. Illustrative timings.':
      'დასრულდა. ნაღდი ფული პირველ დღეს აისახა და ობლიგაცია ერთი-ორი დღის შემდეგ ჩაირიცხა, რეესტრის რიგისა და კასტოდიანის შეკითხვის შემდეგ. ამის შემდეგ ორივე ხელით შეჯერდა. ორი გზა, რამდენიმე ფაილი და ქაღალდზე ცნობა, და ხელით შეჯერება. საილუსტრაციო ვადები.',
    'A foreign investor buys a tokenised sovereign bond. Today the payment and the registry run as two routes, and the debt office matches them by hand. With AFC one process runs the cash legs and records the proof, while the bond title stays with the registry.':
      'უცხოელი ინვესტორი ტოკენიზებულ სუვერენულ ობლიგაციას ყიდულობს. დღეს გადახდა და რეესტრი ორ გზად მუშაობს და ვალის მართვის ოფისი მათ ხელით ათანხმებს. AFC-ით ერთი პროცესი ნაღდი ფულის ნაწილებს ასრულებს და დადასტურებას წერს, ხოლო ობლიგაციის საკუთრება რეესტრთან რჩება.',
    'A monthly support payment to eligible people. Today the budget is pre-funded to a bank, the list travels as a file, and a duplicate is paid and found only at audit. With AFC the treasury funds only the cleared payments, and flagged records go to a caseworker.':
      'ყოველთვიური დახმარების გადახდა უფლებამოსილ პირებზე. დღეს ბიუჯეტი ბანკში წინასწარ ფინანსდება, სია ფაილად მიდის, და დუბლიკატს უხდიან და მხოლოდ აუდიტზე პოულობენ. AFC-ით ხაზინა მხოლოდ გასუფთავებულ გადახდებს აფინანსებს, და მონიშნული ჩანაწერები სოციალურ მუშაკს გადაეცემა.',
    'Cash support after a disaster. Today pledges, paper lists and bank batches take weeks, and people without documents are left out. With AFC the relief contract is agreed in advance, each party checks its own data, and people without ID get an in-person fallback path.':
      'ნაღდი დახმარება კატასტროფის შემდეგ. დღეს გარანტიები, ქაღალდის სიები და საბანკო პარტიები კვირებს მოითხოვს, და დოკუმენტების გარეშე ადამიანები გამოტოვებულია. AFC-ით დახმარების ხელშეკრულება წინასწარ თანხმდება, თითოეული მხარე საკუთარ მონაცემებს ამოწმებს, და ID-ის გარეშე ადამიანებს პირადი სარეზერვო გზა აქვთ.',
    'A ministry pays a subsidy for verified energy savings or avoided emissions. Today a paper claim goes through a desk queue, a site check, a committee and a payment run. With AFC, an accredited verifier signs the measured data and the payout follows that signed evidence.':
      'სამინისტრო სუბსიდიას ამოწმებული ენერგიის დაზოგვისთვის ან თავიდან აცილებული გამონაბოლქვისთვის იხდის. დღეს ქაღალდზე განაცხადი მაგიდის რიგს, ადგილზე შემოწმებას, კომიტეტსა და გადახდების პარტიას გადის. AFC-ით აკრედიტებული ვერიფიკატორი გაზომილ მონაცემებს ხელს აწერს და გადახდა ამ ხელმოწერილ მტკიცებულებას მოჰყვება.',
    'A donor funds a project abroad in tranches. Today each tranche waits on paper approvals and reports that carry beneficiaries’ personal data across borders. With AFC each tranche follows milestone evidence signed by an independent verifier, and the donor sees results, not personal records.':
      'დონორი საზღვარგარეთ პროექტს ტრანშებით აფინანსებს. დღეს თითოეული ტრანში ქაღალდის დამტკიცებებსა და ანგარიშებს ელოდება, რომლებიც ბენეფიციართა პერსონალურ მონაცემებს საზღვრებს გადაატარებს. AFC-ით თითოეული ტრანში დამოუკიდებელი ვერიფიკატორის მიერ ხელმოწერილ ეტაპის მტკიცებულებას მოჰყვება, და დონორი შედეგებს ხედავს და არა პერსონალურ ჩანაწერებს.',
    'A company pays a tax assessment and later claims a refund. Today the bank, the treasury and the tax office pass the payment on by post, files and a free-text reference, and clerks match it by hand. With AFC, one assessment ID links the payment, the treasury receipt and the refund decision.':
      'კომპანია დარიცხულ გადასახადს იხდის და მოგვიანებით თანხის დაბრუნებას ითხოვს. დღეს ბანკი, ხაზინა და საგადასახადო ორგანო გადახდას ფოსტით, ფაილებითა და თავისუფალი ტექსტის მითითებით გადასცემენ, და მოხელეები მას ხელით ათანხმებენ. AFC-ით ერთი დარიცხვის ID აკავშირებს გადახდას, ხაზინის ჩარიცხვას და დაბრუნების გადაწყვეტილებას.',
    'A ministry of finance pays budget transfers to regions, which pay their municipalities. Today the notices, the money and the paper reports travel separately, and a payment can sit unallocated until someone matches it by hand. With AFC, one signed, versioned contract links each payment, receipt and use report.':
      'ფინანსთა სამინისტრო ბიუჯეტის ტრანსფერებს რეგიონებს უხდის, რომლებიც მუნიციპალიტეტებს უხდიან. დღეს შეტყობინებები, ფული და ქაღალდის ანგარიშები ცალ-ცალკე მოძრაობს, და გადახდა გაუნაწილებლად შეიძლება დარჩეს, სანამ ვინმე ხელით არ შეათანხმებს. AFC-ით ერთი ხელმოწერილი, ვერსიონირებული ხელშეკრულება აკავშირებს ყოველ გადახდას, ჩარიცხვას და გამოყენების ანგარიშს.',
    'A holding with subsidiaries at several banks needs one view of cash and quick intra-group funding. Today balances come back by e-mail and PDF, are retyped by hand, and funding waits on paper and clearing batches. With AFC each bank confirms its own balance under a signed mandate and books its own side of the transfer.':
      'ჰოლდინგს, რომელსაც შვილობილი კომპანიები რამდენიმე ბანკში ჰყავს, სჭირდება ნაღდი ფულის ერთიანი ხედი და სწრაფი ჯგუფშიდა დაფინანსება. დღეს ნაშთები ელფოსტითა და PDF-ით ბრუნდება, ხელით ხელახლა იკრიფება, და დაფინანსება ქაღალდსა და კლირინგულ პარტიებს ელოდება. AFC-ით თითოეული ბანკი საკუთარ ნაშთს ხელმოწერილი მანდატით ადასტურებს და გადარიცხვის საკუთარ მხარეს ატარებს.',
    'Illustrative model. Timings, household counts and amounts are examples, not service levels; the Today steps are typical and vary by country and by donor. The With-AFC track does not verify identity, decide eligibility or refuse anyone: the local authority and the agency decide on their own records, and a case that cannot be confirmed stays open for review. The in-person checks (days), the door-to-door registration and the cash-out stay with the institutions. AFC holds no funds: anchors hold their own reserves and each institution settles on its own books. ArosCoin is issued only after the transaction is confirmed. It does not make the donor, agency and bank systems atomic. No protocol fee is shown: its tariff is not set. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ვადები, შინამეურნეობების რაოდენობა და თანხები მაგალითებია და არა მომსახურების დონეები; დღევანდელი ნაბიჯები ტიპურია და ქვეყნისა და დონორის მიხედვით განსხვავდება. AFC-ით ნაკადი პირადობას არ ამოწმებს, უფლებამოსილებას არ წყვეტს და არავის უარს არ ეუბნება: ადგილობრივი თვითმმართველობა და უწყება საკუთარ ჩანაწერებზე წყვეტენ, და საქმე, რომლის დადასტურებაც შეუძლებელია, განსახილველად ღია რჩება. პირადი შემოწმებები (დღეები), სახლიდან სახლში რეგისტრაცია და ნაღდი ფულის გაცემა ინსტიტუციებთან რჩება. AFC სახსრებს არ ფლობს: ანკერები საკუთარ რეზერვებს ფლობენ და თითოეული ინსტიტუცია საკუთარ წიგნებზე ანგარიშსწორდება. ArosCoin გაიცემა მხოლოდ ტრანზაქციის დადასტურების შემდეგ. ის დონორის, უწყებისა და ბანკის სისტემებს ატომურს არ ხდის. პროტოკოლის საკომისიო ნაჩვენები არ არის: მისი ტარიფი დადგენილი არ არის. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Timings, amounts and the duplicate case are examples, not service levels or measurements; time spent in caseworker review and appeals is outside the With AFC clock. Eligibility is decided by the ministry on its own registry: AFC does not assess, score or refuse anyone. A flagged record goes to a caseworker, and nobody is refused automatically; the person keeps the right to appeal. Pre-funding is one pattern; programmes differ by country. The With AFC track does not perform the caseworker review, the appeal, the bank’s name matching or the shop’s permitted-use check: each institution keeps those on its own data. AFC is a logical process layer: it holds no funds, issues no money and is not a party to settlement. The treasury, the anchors and the bank keep the money on their own books. The protocol (PoT) fee has no amount until its tariff is set. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ვადები, თანხები და დუბლიკატის შემთხვევა მაგალითებია და არა მომსახურების დონეები ან გაზომვები; სოციალური მუშაკის განხილვისა და საჩივრების დრო AFC-ის საათის გარეთაა. უფლებამოსილებას სამინისტრო საკუთარ რეესტრზე წყვეტს: AFC არავის აფასებს, არ ქულავს და უარს არ ეუბნება. მონიშნული ჩანაწერი სოციალურ მუშაკს გადაეცემა და არავის ავტომატურად უარი არ ეუბნებიან; პირს გასაჩივრების უფლება რჩება. წინასწარ დაფინანსება ერთ-ერთი ნიმუშია; პროგრამები ქვეყნის მიხედვით განსხვავდება. AFC-ით ნაკადი სოციალური მუშაკის განხილვას, გასაჩივრებას, ბანკის მიერ სახელების შეჯერებას ან მაღაზიის მიერ დაშვებული გამოყენების შემოწმებას არ ასრულებს: თითოეული ინსტიტუცია მათ საკუთარ მონაცემებზე ინარჩუნებს. AFC ლოგიკური პროცესის ფენაა: ის სახსრებს არ ფლობს, ფულს არ გასცემს და ანგარიშსწორების მხარე არ არის. ხაზინა, ანკერები და ბანკი ფულს საკუთარ წიგნებზე ინახავენ. პროტოკოლის (PoT) საკომისიოს თანხა არ აქვს, სანამ მისი ტარიფი არ დადგინდება. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Timings, queue lengths and waiting times are examples, not service levels, and they vary by country and by authority. Assessments, refund decisions, inspections and appeals belong to the tax authority: AFC does not assess tax, approve or deny a claim, and the taxpayer’s right to object or appeal is unchanged. Each institution checks its own records and shows its own result. AFC holds no funds: the payer’s anchor accepts the funds on its reserve account, ArosCoin is issued 1 = 1 only after that acceptance, and the treasury and the bank settle on their own books. The With-AFC track does not remove the authority’s review time, does not publish tax data (access to the trail follows each party’s own legal and confidentiality rules), and does not claim atomic settlement across the tax, bank and treasury systems. Holds are drawn only where they are real, on the Today track. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ვადები, რიგების სიგრძე და მოლოდინის დრო მაგალითებია და არა მომსახურების დონეები, და ისინი ქვეყნისა და ორგანოს მიხედვით განსხვავდება. დარიცხვები, თანხის დაბრუნების გადაწყვეტილებები, შემოწმებები და საჩივრები საგადასახადო ორგანოს ეკუთვნის: AFC გადასახადს არ ადგენს, მოთხოვნას არ ამტკიცებს და არ უარყოფს, და გადასახადის გადამხდელის უფლება, გააპროტესტოს ან გაასაჩივროს, უცვლელია. თითოეული ინსტიტუცია საკუთარ ჩანაწერებს ამოწმებს და საკუთარ შედეგს აჩვენებს. AFC სახსრებს არ ფლობს: გადამხდელის ანკერი სახსრებს თავის სარეზერვო ანგარიშზე იღებს, ArosCoin გაიცემა 1 = 1 მხოლოდ ამ მიღების შემდეგ, და ხაზინა და ბანკი საკუთარ წიგნებზე ანგარიშსწორდებიან. AFC-ით ნაკადი ორგანოს განხილვის დროს არ აქრობს, საგადასახადო მონაცემებს არ აქვეყნებს (კვალზე წვდომა თითოეული მხარის საკუთარ სამართლებრივ და კონფიდენციალურობის წესებს მიჰყვება) და საგადასახადო, საბანკო და სახაზინო სისტემებს შორის ატომურ ანგარიშსწორებას არ ირწმუნება. დაბლოკვები მხოლოდ იქ არის ნაჩვენები, სადაც ისინი რეალურია, დღევანდელ ხაზზე. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. The duty rate, the waits and the inspection time are examples, not tariffs, service levels or measurements. Customs classifies, values, assesses duty, inspects and decides release on its own data; AFC does none of this. Where the risk system selects a shipment, the physical inspection takes the same time on both tracks. The bank sees only the declaration ID, as the payment reference, and the duty amount (selective disclosure); customs keeps the full declaration. The With AFC track does not show classification, valuation, risk selection, a duty dispute or an appeal: customs handles those on its own records, with human review and the right to appeal; nothing is refused automatically. AFC is a logical process layer: it holds no funds, the anchors hold their own reserves, and the bank and customs settle on their own books. The protocol (PoT) fee has no amount until its tariff is set. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ბაჟის განაკვეთი, მოლოდინები და შემოწმების დრო მაგალითებია და არა ტარიფები, მომსახურების დონეები ან გაზომვები. საბაჟო საკუთარ მონაცემებზე ახარისხებს, აფასებს, ბაჟს ადგენს, ამოწმებს და გაცემას წყვეტს; AFC არცერთს არ აკეთებს. სადაც რისკის სისტემა გზავნილს ირჩევს, ფიზიკური შემოწმება ორივე ხაზზე ერთსა და იმავე დროს მოითხოვს. ბანკი ხედავს მხოლოდ დეკლარაციის ID-ს, როგორც გადახდის მითითებას, და ბაჟის თანხას (შერჩევითი გამჟღავნება); საბაჟო სრულ დეკლარაციას ინახავს. AFC-ით ნაკადი კლასიფიკაციას, შეფასებას, რისკის შერჩევას, ბაჟის დავას ან საჩივარს არ აჩვენებს: საბაჟო მათ საკუთარ ჩანაწერებზე ამუშავებს, ადამიანის განხილვითა და გასაჩივრების უფლებით; არაფერი ავტომატურად არ უარყოფილია. AFC ლოგიკური პროცესის ფენაა: ის სახსრებს არ ფლობს, ანკერები საკუთარ რეზერვებს ფლობენ, და ბანკი და საბაჟო საკუთარ წიგნებზე ანგარიშსწორდებიან. პროტოკოლის (PoT) საკომისიოს თანხა არ აქვს, სანამ მისი ტარიფი არ დადგინდება. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Timings are examples, not service levels, and the site visit takes the same time in both routes. AFC is a logical process layer: it holds no funds, does not accept the work, does not decide that a milestone is complete and never denies a payment automatically. The independent inspector signs the evidence; the procuring agency and the treasury confirm on their own records and pay on their own books. The With-AFC track does not wait for a payment run: it assumes the treasury sends payment once the evidence is linked. Payment-run cadence stays the treasury’s own. A mismatch or a dispute puts the milestone on hold for a person to review. After a payment is final, an error is corrected by a compensating entry, not by erasing records. Proof of Transaction is recorded only where the law allows. ArosCoin is issued 1 = 1 only after the funds are accepted and never moves between institutions. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ვადები მაგალითებია და არა მომსახურების დონეები, და ადგილზე ვიზიტი ორივე გზაზე ერთსა და იმავე დროს მოითხოვს. AFC ლოგიკური პროცესის ფენაა: ის სახსრებს არ ფლობს, სამუშაოს არ იღებს, არ წყვეტს, რომ ეტაპი დასრულებულია, და გადახდას ავტომატურად არასოდეს უარყოფს. დამოუკიდებელი ინსპექტორი მტკიცებულებას ხელს აწერს; შემსყიდველი უწყება და ხაზინა საკუთარ ჩანაწერებზე ადასტურებენ და საკუთარ წიგნებზე იხდიან. AFC-ით ნაკადი გადახდების პარტიას არ ელოდება: ის ვარაუდობს, რომ ხაზინა გადახდას გააგზავნის, როცა მტკიცებულება დაკავშირებულია. გადახდების პარტიის რიტმი ხაზინის საკუთარია. შეუსაბამობა ან დავა ეტაპს ადამიანის განხილვისთვის აჩერებს. გადახდის საბოლოო გახდომის შემდეგ შეცდომა კომპენსაციის ჩანაწერით სწორდება და არა ჩანაწერების წაშლით. ტრანზაქციის დადასტურება ჩაიწერება მხოლოდ იქ, სადაც კანონი იძლევა. ArosCoin გაიცემა 1 = 1 მხოლოდ სახსრების მიღების შემდეგ და ინსტიტუციებს შორის არასოდეს გადაადგილდება. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Corridor names, currencies, rates, cut-off windows and waiting times are examples; no real corridor performance is implied. Each leg still settles on its own institution’s books under its own cut-off times, so AFC does not make the legs one atomic transaction; they are linked by evidence. Sanctions and AML screening stay with each bank and each customs authority: AFC never routes around a screening, and a hit stops the payment for that institution’s own review. Customs clearance and any physical inspection stay with customs. AFC holds no funds; the anchors hold their own reserve accounts. AFC does not replace central banks, RTGS systems, correspondents or customs, and it does not remove cut-off windows or time zones. The With-AFC track does not remove any institution’s own fee, cut-off or check. Its fees are the Today corridor fees plus an unpriced PoT fee, so no fee saving is claimed. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. დერეფნების სახელები, ვალუტები, კურსები, დახურვის ფანჯრები და მოლოდინის დრო მაგალითებია; რეალური დერეფნის ეფექტიანობა არ იგულისხმება. თითოეული ნაწილი მაინც თავისი ინსტიტუციის წიგნებზე, საკუთარი დახურვის დროით ანგარიშსწორდება, ამიტომ AFC ნაწილებს ერთ ატომურ ტრანზაქციად არ ხდის; ისინი მტკიცებულებით არიან დაკავშირებული. სანქციებისა და AML შემოწმება თითოეულ ბანკსა და თითოეულ საბაჟო ორგანოსთან რჩება: AFC შემოწმებას არასოდეს უვლის გვერდს, და დაფიქსირება გადახდას ამ ინსტიტუციის საკუთარი განხილვისთვის აჩერებს. საბაჟო გაფორმება და ნებისმიერი ფიზიკური შემოწმება საბაჟოსთან რჩება. AFC სახსრებს არ ფლობს; ანკერები საკუთარ სარეზერვო ანგარიშებს ფლობენ. AFC არ ცვლის ცენტრალურ ბანკებს, RTGS სისტემებს, კორესპონდენტებს ან საბაჟოს და არ აქრობს დახურვის ფანჯრებს ან დროის სარტყლებს. AFC-ით ნაკადი არცერთი ინსტიტუციის საკუთარ საკომისიოს, დახურვის დროსა და შემოწმებას არ აქრობს. მისი საკომისიოები დღევანდელი დერეფნის საკომისიოებია პლუს ფასდაუდებელი PoT საკომისიო, ამიტომ საკომისიოს დაზოგვა არ არის მოთხოვნილი. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Balances, days, cut-off times and amounts are examples, not quotes, service levels or statistics; in practice they vary by bank and by country. Each subsidiary keeps its accounts at its own bank. AFC opens no accounts, holds no balances and no funds, and is not a single point of control: the holding sees only the balances and evidence that each signed mandate permits, and any subsidiary or bank can revoke its mandate. The With-AFC track assumes the mandates are already in force; signing them takes the time the banks and subsidiaries need, and is not counted. It has no holds: each bank’s checks are shown on its own circle. It does not decide who may be funded; limits and approvals stay with the subsidiaries, their boards and the banks. Each bank posts the transfer on its own books under its own cut-off times, so the track shows the process, not the posting time. If AFC is unavailable, the banks and the holding fall back to today’s process. The protocol (PoT) fee is shown without an amount until its tariff is set. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ნაშთები, დღეები, დახურვის დროები და თანხები მაგალითებია და არა კოტირებები, მომსახურების დონეები ან სტატისტიკა; პრაქტიკაში ისინი ბანკისა და ქვეყნის მიხედვით განსხვავდება. თითოეული შვილობილი თავის ანგარიშებს საკუთარ ბანკში ინახავს. AFC ანგარიშებს არ ხსნის, ნაშთებსა და სახსრებს არ ფლობს და კონტროლის ერთადერთი წერტილი არ არის: ჰოლდინგი ხედავს მხოლოდ იმ ნაშთებსა და მტკიცებულებას, რასაც თითოეული ხელმოწერილი მანდატი იძლევა, და ნებისმიერ შვილობილ კომპანიას ან ბანკს შეუძლია თავისი მანდატი გააუქმოს. AFC-ით ნაკადი ვარაუდობს, რომ მანდატები უკვე მოქმედებს; მათი ხელმოწერა იმ დროს მოითხოვს, რაც ბანკებსა და შვილობილებს სჭირდებათ, და არ ითვლება. მას დაბლოკვები არ აქვს: თითოეული ბანკის შემოწმებები მის საკუთარ წრეზეა ნაჩვენები. ის არ წყვეტს, ვის უნდა დაფინანსდეს; ლიმიტები და დამტკიცებები შვილობილებთან, მათ საბჭოებთან და ბანკებთან რჩება. თითოეული ბანკი გადარიცხვას საკუთარ წიგნებზე, საკუთარი დახურვის დროით ატარებს, ამიტომ ნაკადი პროცესს აჩვენებს და არა გატარების დროს. თუ AFC მიუწვდომელია, ბანკები და ჰოლდინგი დღევანდელ პროცესს უბრუნდებიან. პროტოკოლის (PoT) საკომისიო თანხის გარეშეა ნაჩვენები, სანამ მისი ტარიფი არ დადგინდება. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Timings, amounts and FX rates are examples, not quotes or service levels. The Today track assumes that reports carry beneficiary lists; many donors accept aggregated data, and approval routes vary by country. The With-AFC track shows one tranche through five steps; later tranches repeat the same steps on their own milestones and are counted, not animated. The track does not judge the work: the verifier is independent of both sides and signs the evidence; AFC checks the signature and the contract state. It has no holds: each condition is a check on the responsible institution’s own circle. It does not build local capacity, and it does not convert currency: the converting bank quotes the rate and keeps its spread. AFC is a logical process layer: it holds no funds, issues no money and is not a party to settlement; anchors hold their own reserves and the treasury keeps the grant on its own books. Site visits still take days, and the project work and the final impact evaluation sit outside both clocks. The protocol (PoT) fee has no amount until its tariff is set. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ვადები, თანხები და სავალუტო კურსები მაგალითებია და არა კოტირებები ან მომსახურების დონეები. დღევანდელი ხაზი ვარაუდობს, რომ ანგარიშები ბენეფიციართა სიებს შეიცავს; ბევრი დონორი აგრეგირებულ მონაცემებს იღებს, და დამტკიცების გზები ქვეყნის მიხედვით განსხვავდება. AFC-ით ნაკადი ერთ ტრანშს ხუთ ნაბიჯში აჩვენებს; შემდგომი ტრანშები იმავე ნაბიჯებს იმეორებს საკუთარ ეტაპებზე და ითვლება და არა ანიმირდება. ნაკადი სამუშაოს არ აფასებს: ვერიფიკატორი ორივე მხარისგან დამოუკიდებელია და მტკიცებულებას ხელს აწერს; AFC ხელმოწერასა და ხელშეკრულების მდგომარეობას ამოწმებს. მას დაბლოკვები არ აქვს: თითოეული პირობა პასუხისმგებელი ინსტიტუციის საკუთარ წრეზე შემოწმებაა. ის ადგილობრივ შესაძლებლობებს არ აშენებს და ვალუტას არ აკონვერტირებს: კონვერტაციის ბანკი კურსს ასახელებს და თავის სხვაობას იტოვებს. AFC ლოგიკური პროცესის ფენაა: ის სახსრებს არ ფლობს, ფულს არ გასცემს და ანგარიშსწორების მხარე არ არის; ანკერები საკუთარ რეზერვებს ფლობენ და ხაზინა გრანტს საკუთარ წიგნებზე ინახავს. ადგილზე ვიზიტი მაინც დღეებს მოითხოვს, და პროექტის სამუშაო და საბოლოო გავლენის შეფასება ორივე საათის გარეთაა. პროტოკოლის (PoT) საკომისიოს თანხა არ აქვს, სანამ მისი ტარიფი არ დადგინდება. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Hours, waits, prefunding and amounts are examples, not quotes or service levels. The Today steps describe typical bank and central-bank practice, which varies by country and by central bank; no step is a universal rule. CBDC stays a liability of the central bank and deposits stay liabilities of the bank. The With-AFC track does not issue, redeem, debit or credit deposit or CBDC money: each institution books its own leg on its own books, and the two legs are linked by evidence, not merged. No atomic settlement across the two systems is claimed; a failed leg would be held or compensated in its own ledger, never erased. AFC does not extend any ledger’s operating hours, so the CBDC leg waits until 09:00 as it does today. Limits, permissions, reserves and prefunding rules stay with the central bank. AML screening, approvals and each institution’s own reconciliation stay with that institution. ArosCoin is a 1 = 1 process token that exists only after the funds are accepted, and it does not carry the payment. The protocol (PoT) fee has no amount until its tariff is set. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. საათები, მოლოდინები, წინასწარ დაფინანსება და თანხები მაგალითებია და არა კოტირებები ან მომსახურების დონეები. დღევანდელი ნაბიჯები ბანკისა და ცენტრალური ბანკის ტიპურ პრაქტიკას აღწერს, რომელიც ქვეყნისა და ცენტრალური ბანკის მიხედვით განსხვავდება; არცერთი ნაბიჯი უნივერსალური წესი არ არის. CBDC ცენტრალური ბანკის ვალდებულებად რჩება და დეპოზიტები ბანკის ვალდებულებად. AFC-ით ნაკადი დეპოზიტის ან CBDC ფულს არ გასცემს, არ გამოისყიდის, არ დებეტავს და არ რიცხავს: თითოეული ინსტიტუცია საკუთარ ნაწილს საკუთარ წიგნებზე ატარებს, და ორი ნაწილი მტკიცებულებით არის დაკავშირებული და არა გაერთიანებული. ორ სისტემას შორის ატომური ანგარიშსწორება არ არის მოთხოვნილი; ჩავარდნილი ნაწილი თავის რეესტრში დაიბლოკებოდა ან კომპენსირდებოდა და არასოდეს წაიშლებოდა. AFC რეესტრის სამუშაო საათებს არ აგრძელებს, ამიტომ CBDC ნაწილი 09:00-მდე ელოდება, როგორც დღეს. ლიმიტები, ნებართვები, რეზერვები და წინასწარ დაფინანსების წესები ცენტრალურ ბანკთან რჩება. AML შემოწმება, დამტკიცებები და თითოეული ინსტიტუციის საკუთარი შეჯერება ამ ინსტიტუციასთან რჩება. ArosCoin არის 1 = 1 პროცესის ტოკენი, რომელიც მხოლოდ სახსრების მიღების შემდეგ არსებობს და გადახდას არ ატარებს. პროტოკოლის (PoT) საკომისიოს თანხა არ აქვს, სანამ მისი ტარიფი არ დადგინდება. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Timings, amounts and FX rates are examples, not quotes or service levels; practice varies by country. The bond title stays with the registry or CSD. AFC holds no securities and no cash; its anchors hold only their own reserves. The With-AFC track has no holds: eligibility, KYC, sanctions and the registry’s record are checks on each institution’s own circle. It does not guarantee delivery-versus-payment. It links the evidence of the cash leg and the registry’s confirmation and claims no atomicity between them. If one leg fails, the banks and the CSD hold or compensate on their own books; nothing is erased. AFC does not decide investor eligibility, KYC or sanctions status and does not refuse or approve investors; a flagged case goes to a person at the institution that holds the data. Settlement-day rules and CSD cut-off times still apply: in this example the registry is inside its window, and otherwise its record waits for the next window. Currency conversion is done by the settlement bank on the Today track and by the output anchor on the With-AFC track, at an illustrative rate. The protocol (PoT) fee has no amount until its tariff is set. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. ვადები, თანხები და სავალუტო კურსები მაგალითებია და არა კოტირებები ან მომსახურების დონეები; პრაქტიკა ქვეყნის მიხედვით განსხვავდება. ობლიგაციის საკუთრება რეესტრთან ან CSD-სთან რჩება. AFC ფასიან ქაღალდებს და ნაღდ ფულს არ ფლობს; მისი ანკერები მხოლოდ საკუთარ რეზერვებს ფლობენ. AFC-ით ნაკადს დაბლოკვები არ აქვს: უფლებამოსილება, KYC, სანქციები და რეესტრის ჩანაწერი თითოეული ინსტიტუციის საკუთარ წრეზე შემოწმებებია. ის მიწოდებას გადახდის სანაცვლოდ (DvP) არ უზრუნველყოფს. ის ნაღდი ფულის ნაწილის მტკიცებულებას და რეესტრის დადასტურებას აკავშირებს და მათ შორის ატომურობას არ ირწმუნება. თუ ერთი ნაწილი ჩავარდება, ბანკები და CSD საკუთარ წიგნებზე ბლოკავენ ან აკომპენსირებენ; არაფერი იშლება. AFC ინვესტორის უფლებამოსილებას, KYC-ს ან სანქციების სტატუსს არ წყვეტს და ინვესტორებს არ ამტკიცებს და უარს არ ეუბნება; მონიშნული საქმე გადაეცემა ადამიანს იმ ინსტიტუციაში, რომელსაც მონაცემები აქვს. ანგარიშსწორების დღის წესები და CSD-ის დახურვის დროები მაინც მოქმედებს: ამ მაგალითში რეესტრი თავის ფანჯარაშია, წინააღმდეგ შემთხვევაში მისი ჩანაწერი მომდევნო ფანჯარას ელოდება. ვალუტის კონვერტაციას ანგარიშსწორების ბანკი ასრულებს დღევანდელ ხაზზე, ხოლო გამცემი ანკერი AFC-ით ხაზზე, საილუსტრაციო კურსით. პროტოკოლის (PoT) საკომისიოს თანხა არ აქვს, სანამ მისი ტარიფი არ დადგინდება. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Waits and timings are examples, not service levels or measurements. Budget procedures, notice formats and reporting dates vary by country; the Today track shows one typical path, not a rule. Transfer conditions are set by law and by the responsible ministry. AFC publishes them as a signed policy version; any change needs a new signed version. The With AFC track does not decide allocations, does not read the budget law, and does not show a region whose budget line fails: a mismatch is found on that region’s own records before the request is sent, and the review belongs to the region and the ministry. It does not draw municipalities as separate circles or show their use reports; those are filed through each region as spending happens, where the conditions allow, and sit outside this clock. AFC is a logical process layer: it holds no funds, the anchors hold their own reserves, and each institution settles on its own books. Institutions are linked by evidence, not by one joint transaction. Audit conclusions stay with the audit office and parliament. PoT is recorded only where the law allows. ArosCoin is issued only after acceptance and moves only inside the frame; the payment itself settles on the institutions’ own books. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. მოლოდინები და ვადები მაგალითებია და არა მომსახურების დონეები ან გაზომვები. საბიუჯეტო პროცედურები, შეტყობინებების ფორმატები და ანგარიშგების თარიღები ქვეყნის მიხედვით განსხვავდება; დღევანდელი ხაზი ერთ ტიპურ გზას აჩვენებს და არა წესს. ტრანსფერის პირობებს კანონი და პასუხისმგებელი სამინისტრო ადგენს. AFC მათ ხელმოწერილ პოლიტიკის ვერსიად აქვეყნებს; ნებისმიერი ცვლილება ახალ ხელმოწერილ ვერსიას მოითხოვს. AFC-ით ნაკადი განაწილებებს არ წყვეტს, საბიუჯეტო კანონს არ კითხულობს და რეგიონს, რომლის საბიუჯეტო მუხლიც ვერ ემთხვევა, არ აჩვენებს: შეუსაბამობა ამ რეგიონის საკუთარ ჩანაწერებზე გამოვლინდება მოთხოვნის გაგზავნამდე, და განხილვა რეგიონსა და სამინისტროს ეკუთვნის. ის მუნიციპალიტეტებს ცალკე წრეებად არ ხატავს და მათ გამოყენების ანგარიშებს არ აჩვენებს; ისინი რეგიონების მეშვეობით წარედგინება ხარჯვისას, სადაც პირობები იძლევა, და ამ საათის გარეთაა. AFC ლოგიკური პროცესის ფენაა: ის სახსრებს არ ფლობს, ანკერები საკუთარ რეზერვებს ფლობენ, და თითოეული ინსტიტუცია საკუთარ წიგნებზე ანგარიშსწორდება. ინსტიტუციები მტკიცებულებით არიან დაკავშირებული და არა ერთი საერთო ტრანზაქციით. აუდიტის დასკვნები აუდიტის სამსახურსა და პარლამენტთან რჩება. PoT ჩაიწერება მხოლოდ იქ, სადაც კანონი იძლევა. ArosCoin გაიცემა მხოლოდ მიღების შემდეგ და მხოლოდ ჩარჩოს შიგნით გადაადგილდება; გადახდა თავად ინსტიტუციების საკუთარ წიგნებზე ანგარიშსწორდება. NodeChain AST-ს ეკუთვნის.',
    'Illustrative model. Rates, quantities, waiting times and the company’s figure are examples, not scheme terms, service levels or statistics. Schemes differ by country: some take claims through a portal, some have no committee, and some add an appeal before payment. The claim is the company’s own figure; here it is 20% above the verified quantity, to show the gap. The on-site check takes about three days in both routes, and the With-AFC clock starts with it. The With-AFC track shows one payout in five steps. The verifier signs the measured result on its own circle, the ministry approves the verified quantity on its own circle and the treasury checks its own budget line. A mismatch goes to a person for review; nothing is denied automatically. The With-AFC track has no holds: no padlock and no waiting in escrow. AFC does not measure, accredit, approve, deny or hold money. It checks the verifier’s signature and that the verifier is on the rule’s accredited list; accreditation stays with the national accreditation body. Funds are accepted on an anchor’s reserve account, and the payout settles on the company’s bank’s own books. Where the scheme requires a committee, its meeting date still applies; the track does not shorten it. Proof of transaction is recorded only where the law allows. NodeChain belongs to AST.':
      'საილუსტრაციო მოდელი. განაკვეთები, რაოდენობები, მოლოდინის დრო და კომპანიის მაჩვენებელი მაგალითებია და არა სქემის პირობები, მომსახურების დონეები ან სტატისტიკა. სქემები ქვეყნის მიხედვით განსხვავდება: ზოგი განაცხადს პორტალით იღებს, ზოგს კომიტეტი არ აქვს, და ზოგი გადახდამდე გასაჩივრებას ამატებს. განაცხადი კომპანიის საკუთარი მაჩვენებელია; აქ ის დადასტურებულ რაოდენობაზე 20%-ით მაღალია, სხვაობის საჩვენებლად. ადგილზე შემოწმება ორივე გზაზე დაახლოებით სამ დღეს მოითხოვს, და AFC-ით საათი მასთან ერთად იწყება. AFC-ით ნაკადი ერთ გადახდას ხუთ ნაბიჯში აჩვენებს. ვერიფიკატორი გაზომილ შედეგს საკუთარ წრეზე ხელს აწერს, სამინისტრო დადასტურებულ რაოდენობას საკუთარ წრეზე ამტკიცებს და ხაზინა საკუთარ საბიუჯეტო მუხლს ამოწმებს. შეუსაბამობა ადამიანის განხილვისთვის გადაეცემა; არაფერი ავტომატურად არ უარყოფილია. AFC-ით ნაკადს დაბლოკვები არ აქვს: არც საკეტი და არც ესკროუში ლოდინი. AFC არ ზომავს, არ აკრედიტებს, არ ამტკიცებს, უარს არ ეუბნება და ფულს არ ბლოკავს. ის ვერიფიკატორის ხელმოწერას ამოწმებს და იმას, რომ ვერიფიკატორი წესის აკრედიტებულთა სიაშია; აკრედიტაცია ეროვნულ აკრედიტაციის ორგანოსთან რჩება. სახსრები ანკერის სარეზერვო ანგარიშზე მიიღება, და გადახდა კომპანიის ბანკის საკუთარ წიგნებზე ანგარიშსწორდება. სადაც სქემა კომიტეტს მოითხოვს, მისი სხდომის თარიღი მაინც მოქმედებს; ნაკადი მას არ ამოკლებს. ტრანზაქციის დადასტურება ჩაიწერება მხოლოდ იქ, სადაც კანონი იძლევა. NodeChain AST-ს ეკუთვნის.',
    // panel title kept in English; listed so the fragment rules do not rewrite part of it
    'One process, two legs linked by evidence': 'One process, two legs linked by evidence',
    'AFC-ით: One process, two legs linked by evidence': 'AFC-ით: One process, two legs linked by evidence',
    // SVG sub-labels (written in capitals in the source; matched case-insensitively)
    'ACCEPTS': 'იღებს',
    'ACCOUNT FORM': 'ანგარიშის ფორმა',
    'ACCOUNT INFO': 'ანგარიშის ინფორმაცია',
    'ACCOUNT QUERY': 'ანგარიშის შეკითხვა',
    'ACCREDITED': 'აკრედიტებული',
    'ACK': 'დადასტურება',
    'ACT': 'აქტი',
    'ADVICE': 'ცნობა',
    'AFC · PROCESS SPACE': 'AFC · პროცესის სივრცე',
    'AGENCY · THREE DESKS': 'უწყება · სამი განყოფილება',
    'ALL REPORTS': 'ყველა ანგარიში',
    'ALLOTMENT': 'განაწილება',
    'APPEAL': 'საჩივარი',
    'APPLICANT': 'განმცხადებელი',
    'APPLICATION': 'განაცხადი',
    'ASSESSMENT': 'დარიცხვა',
    'ASSESSMENT · REFUNDS': 'დარიცხვა · თანხის დაბრუნება',
    'AUDIT VIEW': 'აუდიტის ხედი',
    'AUDITOR': 'აუდიტორი',
    'AUTH': 'ავტორიზაცია',
    'BANK LEG': 'ბანკის ნაწილი',
    'BATCH CUT-OFF': 'პარტიის დახურვა',
    'BATCH FILE': 'პარტიის ფაილი',
    'BATCH PAYMENTS': 'პარტიული გადახდები',
    'BENEFICIARIES': 'ბენეფიციარები',
    'BOND CREDITED · NOT MATCHED': 'ობლიგაცია ჩარიცხულია · შეუჯერებელია',
    'BOND TITLE': 'ობლიგაციის საკუთრება',
    'BORDER': 'საზღვარი',
    'BUDGET': 'ბიუჯეტი',
    'BUDGET · PAYER': 'ბიუჯეტი · გადამხდელი',
    'BUDGET LAW': 'საბიუჯეტო კანონი',
    'CALL': 'ზარი',
    'CASH LEG · FX': 'ნაღდი ფულის ნაწილი · FX',
    'CBDC LEDGER': 'CBDC რეესტრი',
    'CBDC STMT': 'CBDC ამონაწერი',
    'CENTRAL BANK LEG': 'ცენტრალური ბანკის ნაწილი',
    'CERTIFICATE': 'სერტიფიკატი',
    'CHASER': 'შეხსენება',
    'CLAIMED': 'მოთხოვნილი',
    'CLAIMS MILESTONE': 'ეტაპს ითხოვს',
    'CLOSED UNTIL 09:00': 'დახურულია 09:00-მდე',
    'COMMERCIAL BANK': 'კომერციული ბანკი',
    'COMMITTED FUNDS': 'დავალდებულებული სახსრები',
    'COMPLIANCE': 'შესაბამისობა',
    'CONFIRM': 'დადასტურება',
    'CONFIRMATION': 'დადასტურება',
    'CONTRACT': 'ხელშეკრულება',
    'CONTRACT · $12M · 3 MILESTONES': 'ხელშეკრულება · $12M · 3 ეტაპი',
    'CONTRACT OWNER': 'ხელშეკრულების მფლობელი',
    'CONVERTS': 'აკონვერტირებს',
    'COPY': 'ასლი',
    'CREDIT ADVICE': 'ჩარიცხვის ცნობა',
    'CUSTOMS’ BANK STATEMENT': 'საბაჟოს საბანკო ამონაწერი',
    'DECISION': 'გადაწყვეტილება',
    'DECLARATION': 'დეკლარაცია',
    'DEPOSIT LEDGER': 'დეპოზიტების რეესტრი',
    'DEPOSIT STMT': 'დეპოზიტის ამონაწერი',
    'DISTRIBUTOR': 'დისტრიბუტორი',
    'DOCUMENTS': 'დოკუმენტები',
    'DONOR · IFI': 'დონორი · IFI',
    'DONOR LEG': 'დონორის ნაწილი',
    'DRAFT': 'პროექტი',
    'DUE': 'გადასახდელი',
    'DUE · RESERVED': 'გადასახდელი · დაჯავშნილი',
    'DUTY & CLEARANCE': 'ბაჟი და გაფორმება',
    'DUTY NOTICE': 'ბაჟის შეტყობინება',
    'E-MAIL': 'ელფოსტა',
    'EXPORTER LEG': 'ექსპორტიორის ნაწილი',
    'EXPORTER’S BANK': 'ექსპორტიორის ბანკი',
    'FIELD OFFICE': 'ადგილობრივი ოფისი',
    'FILE': 'ფაილი',
    'FINDINGS': 'დასკვნები',
    'FIX': 'შესწორება',
    'FUND HOLDER': 'ფონდის მფლობელი',
    'GEORGIA': 'საქართველო',
    'GEORGIA SIDE': 'საქართველოს მხარე',
    'GOODS': 'საქონელი',
    'GRANT $10M · 3 TRANCHES': 'გრანტი $10M · 3 ტრანში',
    'GRANT AGREEMENT': 'გრანტის შეთანხმება',
    'GROUP CASH · WORKBOOK': 'ჯგუფის ნაღდი ფული · სამუშაო წიგნი',
    'HOLD': 'დაბლოკვა',
    'HOLDING': 'ჰოლდინგი',
    'HOLDING AREA · GOODS DETAINED': 'შეჩერების ზონა · საქონელი დაკავებულია',
    'HOLDS FOR INVESTOR': 'ინვესტორისთვის ინახავს',
    'IDLE CASH': 'უმოქმედო ნაღდი ფული',
    'IMPLEMENTING BANK': 'განმახორციელებელი ბანკი',
    'IMPORTER LEG': 'იმპორტიორის ნაწილი',
    'INCOMING PAYMENT': 'შემომავალი გადახდა',
    'INDEPENDENT': 'დამოუკიდებელი',
    'INSPECTOR · REPORT': 'ინსპექტორი · ანგარიში',
    'INVESTOR ACCOUNT': 'ინვესტორის ანგარიში',
    'INVOICE': 'ინვოისი',
    'INVOICE 2': 'ინვოისი 2',
    'ISSUER · DEBT OFFICE': 'ემიტენტი · ვალის მართვის ოფისი',
    'JOURNAL': 'ჟურნალი',
    'KAZAKHSTAN': 'ყაზახეთი',
    'KAZAKHSTAN SIDE': 'ყაზახეთის მხარე',
    'LEAKED': 'გაჟონილი',
    'LETTER': 'წერილი',
    'LICENSED AGENT': 'ლიცენზირებული აგენტი',
    'LIST REQUEST': 'სიის მოთხოვნა',
    'LISTS, FIXED': 'სიები, შესწორებული',
    'MANUAL MATCHING': 'ხელით შეჯერება',
    'MERCHANT': 'ვაჭარი',
    'METER DATA · 12 MONTHS': 'მრიცხველის მონაცემები · 12 თვე',
    'MINISTRY · ORDERS': 'სამინისტრო · ორდერები',
    'MUNICIPALITIES · 2 PER REGION': 'მუნიციპალიტეტები · 2 თითო რეგიონზე',
    'NO-OBJECTION': 'არაწინააღმდეგობის თანხმობა',
    'AFFECTED AREA': 'დაზარალებული ტერიტორია',
    'NOTICE': 'შეტყობინება',
    'OWN BOOKS': 'საკუთარი ბალანსი',
    'PAID': 'გადახდილია',
    'PAID · BOND NOT DELIVERED': 'გადახდილია · ობლიგაცია არ მიწოდებულა',
    'PAPER': 'ქაღალდი',
    'PAY FILE': 'გადახდის ფაილი',
    'PAYER': 'გადამხდელი',
    'PAYER LEG': 'გადამხდელის ნაწილი',
    'PAYMENT FILE': 'გადახდის ფაილი',
    'PAYMENT MSG': 'გადახდის შეტყობინება',
    'PAYMENT ORDER': 'გადახდის ორდერი',
    'PAYMENT SLIP': 'გადახდის ქვითარი',
    'PAYMENT SLIP FROM TAXPAYER': 'გადასახადის გადამხდელის გადახდის ქვითარი',
    'PAYMENT SYSTEM': 'საგადახდო სისტემა',
    'PAYOUT LEG': 'გაცემის ნაწილი',
    'PAYS': 'იხდის',
    'PAYS · OWN BOOKS': 'იხდის · საკუთარი ბალანსი',
    'PAYS ON ORDER': 'ორდერით იხდის',
    'PAYS OUT': 'გასცემს',
    'PAYS THE DUTY': 'ბაჟს იხდის',
    'PAYS TRANSFERS': 'ტრანსფერებს იხდის',
    'PLEDGE': 'გარანტია',
    'PLEDGES': 'გარანტიები',
    'POSITION': 'პოზიცია',
    'PROGRAMME OWNER': 'პროგრამის მფლობელი',
    'QUERY': 'შეკითხვა',
    'RE-FILED': 'ხელახლა წარდგენილი',
    'RECEIPT': 'მიღება',
    'FLAGGED FOR REVIEW': 'მონიშნულია განსახილველად',
    'RECEIVES · PAYS': 'იღებს · იხდის',
    'RECEIVES PAYOUT': 'გაცემას იღებს',
    'RECEIVES TAX': 'გადასახადს იღებს',
    'RECEIVING BANK': 'მიმღები ბანკი',
    'RECIPIENT': 'მიმღები',
    'RECON': 'შეჯერება',
    'RECON FILE': 'შეჯერების ფაილი',
    'RECONCILIATION DESK · BY HAND': 'შეჯერების განყოფილება · ხელით',
    'RECORD': 'ჩანაწერი',
    'REFERENCE?': 'მითითება?',
    'REFUND CLAIM': 'თანხის დაბრუნების მოთხოვნა',
    'REFUND CLAIMS IN REVIEW': 'განხილვაში მყოფი თანხის დაბრუნების მოთხოვნები',
    'REFUND ORDER': 'თანხის დაბრუნების ორდერი',
    'REGISTRY': 'რეესტრი',
    'REGISTRY NOTICE': 'რეესტრის შეტყობინება',
    'REJECTED': 'უარყოფილი',
    'RELEASE ORDER': 'გაცემის ბრძანება',
    'RELIEF FUND HOLDER': 'დახმარების ფონდის მფლობელი',
    'REMINDER': 'შეხსენება',
    'REMITTANCE': 'გადახდის ცნობა',
    'REPLY': 'პასუხი',
    'REPORT': 'ანგარიში',
    'REPORT + NAMES': 'ანგარიში + სახელები',
    'RETURN': 'დეკლარაცია',
    'RETURNED': 'დაბრუნებული',
    'SAME ROUTE': 'იგივე გზა',
    'SCAN': 'სკანი',
    'SCHEME OWNER': 'სქემის მფლობელი',
    'SHEET': 'ფურცელი',
    'SHORT': 'დეფიციტი',
    'SLIP REQUEST': 'ქვითრის მოთხოვნა',
    'SOURCE LEG': 'წყაროს ნაწილი',
    'SPREADSHEET': 'ცხრილი',
    'STATE BUDGET': 'სახელმწიფო ბიუჯეტი',
    'STATEMENT': 'ამონაწერი',
    'SUB A ACCOUNT': 'Sub A-ს ანგარიში',
    'SUB B ACCOUNT': 'Sub B-ს ანგარიში',
    'SUB C ACCOUNT': 'Sub C-ს ანგარიში',
    'TAXPAYER': 'გადასახადის გადამხდელი',
    'TO PARLIAMENT': 'პარლამენტს',
    'COMMITMENT': 'ვალდებულება',
    'TREASURY LEG': 'ხაზინის ნაწილი',
    'TREASURY RECEIPT': 'ხაზინის ჩარიცხვა',
    'USE REPORT': 'გამოყენების ანგარიში',
    'VERIFIED': 'დადასტურებული',
    'Why': 'რატომ',
  };

  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var exact = Object.create(null);
  Object.keys(KA).forEach(function (k) { exact[norm(k)] = KA[k]; });
  // fragments: only multi-word keys, longest first, so short words inside sentences are never hit
  // SVG sub-labels are written in capitals in the source ("SENDER'S BANK")
  var lower = Object.create(null);
  Object.keys(exact).forEach(function (k) { lower[k.toLowerCase()] = exact[k]; });
  var PATTERNS = [
    [/^Step (\d+) \/ (\d+)$/i, 'ნაბიჯი $1 / $2'],
    [/^illustrative$/i, 'საილუსტრაციო'],
    [/^(\d+) min$/, '$1 წთ'],
    [/^(\d+) of (\d+)$/, '$1 / $2'],
    [/^Done · (\d+) steps$/, 'დასრულდა · $1 ნაბიჯი'],
    [/^(.+) · result$/, '$1 · შედეგი'],
    [/^Today: (.+)$/, 'დღეს: $1'],
    [/^With AFC: (.+)$/, 'AFC-ით: $1'],
  ];
  var frags = Object.keys(exact).filter(function (k) { return k.split(' ').length >= 3; })
    .sort(function (a, b) { return b.length - a.length; });

  function tr(s) {
    var n = norm(s);
    if (!n || !/[A-Za-z]/.test(n)) return s;
    var hit = exact[n] || lower[n.toLowerCase()];
    if (hit) {
      var r = s.replace(n, hit);
      return r === s ? hit : r;
    }
    for (var k = 0; k < PATTERNS.length; k++) {
      if (PATTERNS[k][0].test(n)) return n.replace(PATTERNS[k][0], PATTERNS[k][1]);
    }
    // "Commercial · 2 topics": translate each part around the separator
    if (n.indexOf(' · ') !== -1) {
      var parts = n.split(' · ').map(function (p) { return exact[p] || lower[p.toLowerCase()] || p; });
      var joined = parts.join(' · ');
      if (joined !== n) return joined.replace(/\b(\d+) topics?\b/, '$1 თემა');
    }
    var out = s.replace(/\b(\d+) topics?\b/, '$1 თემა').replace(/ as ([A-Z]{2,5})\b/g, ' $1-ად');
    for (var i = 0; i < frags.length; i++) {
      if (out.indexOf(frags[i]) !== -1) out = out.split(frags[i]).join(exact[frags[i]]);
    }
    return out;
  }

  var CUR_NAMES = null;
  try { CUR_NAMES = new Intl.DisplayNames(['ka'], { type: 'currency' }); } catch (e) {}
  var ATTRS = ['title', 'placeholder', 'aria-label'];
  function fixText(node) {
    var p = node.parentNode;
    if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE') return;
    var v = node.nodeValue, t = tr(v);
    if (p.nodeName === 'OPTION') {
      // currency list: keep the code, use the platform's Georgian currency names
      var cm = /^([A-Z]{3}) — (.+)$/.exec(v);
      if (cm && CUR_NAMES) { var cn; try { cn = CUR_NAMES.of(cm[1]); } catch (e) {} if (cn && cn !== cm[1]) t = cm[1] + ' — ' + cn; }
    }
    if (t !== v) node.nodeValue = t;
  }
  function fixEl(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = el.getAttribute && el.getAttribute(ATTRS[i]);
      if (a) { var t = tr(a); if (t !== a) el.setAttribute(ATTRS[i], t); }
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1) return;
    fixEl(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) fixText(n); else fixEl(n); }
  }

  function start() {
    walk(document.body);
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData') fixText(m.target);
        else if (m.type === 'attributes') fixEl(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
