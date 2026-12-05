/* ---------- v5 retime (owner direction 2026-12-03), carried over verbatim from the owner's file ----------
   Scenarios, steps, order and texts stay as on 15 November. Only the clock changes:
   - Today: automated checks (bank KYC/AML screening, card authorisation, format checks)
     take minutes, not hours. Human desk work, post and queues keep their duration.
   - With AFC: AFC's own processing is 11 seconds from the institution's request.
     Work the institutions do themselves (site visits, decisions, closed ledger windows)
     is counted separately as "institutions' own steps" and is not AFC time.
   - The end client never contacts AFC: the institution's system does.
   Values are hours on the Today side and seconds of AFC time on the With AFC side. */
const V5_AFC_SECONDS = 11;
const V5_TODAY = {
  fc:[['The bank checks the customer: identity',.05],['approves a card payment to a crypto exchange',.02],['The sender leaves the bank and opens the exchange app',.08],
    ['Registration: e-mail, phone',.17],['KYC tier 1:',.25],['Sanctions and PEP screening of the sender',.05],['Tier 1 is approved',.02],['Tier 2 review',24],
    ['Tier 2 is approved',.02],['The purchase order reaches the card',.01],['The card rails ask',.01],['The bank checks the card',.03],['on the card as an authorisation',.01],
    ['confirms the authorisation to the card rails',.01],['The payment processor checks the merchant',.01],['Settlement is scheduled',.01],['The paid order goes to the liquidity desk',.02],
    ['The liquidity provider quotes',.02],['The exchange buys',.05],['pays the liquidity provider',.05],['comes back to the exchange',.05],['The ledger credits the sender',.01],
    ['balance shows',.01],['The app shows the',.01],['asks to withdraw',.03],['The withdrawal request reaches',.01],['Two-factor code and an e-mail confirmation',24],
    ['Travel rule:',.17],['The recipient details are on file',.02],['The network fee and the exchange',.01],['signs the transfer from its own hot wallet',.5],
    ['Validators add the transfer',.17],['Confirmations build up',1],['The transfer reaches',.01],['arrives in the recipient',.01],['The card settles with the exchange',24],
    ['releases the card hold after settlement',.1],['The sender is told the transfer is complete',.01]],
  'gov-benefits':[['The treasury checks the appropriation',2],['The list goes to the bank as a file export',.5],['One name does not match its account',.1],
    ['The rejected person calls the helpline',.25],['sends a payment advice to the ministry by e-mail',.5],['The cashier checks by hand',.1]],
  'gov-procurement':[['The treasury sends a payment file to its bank',1],['The bank checks the beneficiary account and the file format',1]],
  'gov-tax':[['The reference is copied by hand',.1],['orders its bank to pay',.1],['The bank screens the payer and the payment under its own AML',.05],['The bank reserves',.01]],
  'gov-customs':[['checks the declaration for completeness',1],['accepts the file and looks up the tariff code',1],['The risk system selects the shipment',.05],
    ['The bank screens the payer and the payment under its own rules',.05],['The bank checks its payment cut-off time',.02],['The bank debits',.01],['The importer sees the debit',.1]],
  'gov-transfers':[['sends one payment file to the central bank',.5],['The central bank checks the file format',.1],['The same allocation also goes by e-mail',.1]],
  'gov-disaster':[['The bank matches the batch to accounts',4]],
  'gov-aid':[['The converting bank screens the payment',.1],['The bank quotes its own rate',.1],['The converting bank converts',1],
    ['The implementing bank checks the payment order',.1],['The implementing bank credits the project account',.5]],
  'gov-bonds':[['bank screens the payer and the beneficiary',.05],['The settlement bank checks liquidity',.05]],
  'gov-soe':[['logs in to its bank',.25],['compares the order’s signatures',.5],['A second officer keys the order',.5],['Bank 1 checks the beneficiary name',.05]],
  'gov-trade':[['bank screens the buyer and the payment',.05],['applies its own rulebook',.05],['accepts the payment under its own rules',.01],
    ['runs its own checks: cut-off',.05],['screens the sender and the payment, then matches',1]]
};
/* With AFC: hours of the institutions' own work inside a step (outside AFC's 11 seconds). */
const V5_OWN = {
  'gov-procurement':{1:24, 5:.1}, 'gov-tax':{1:.05, 4:72, 5:1}, 'gov-customs':{5:48}, 'gov-transfers':{1:.05, 5:1},
  'gov-disaster':{4:72, 5:2}, 'gov-aid':{1:72}, 'gov-cbdc':{3:15.46}, 'gov-carbon':{1:72}, 'gov-trade':{1:.05, 4:6}
};
const v5Cap = st => { try { return typeof st.cap === 'function' ? st.cap() : st.cap; } catch { return ''; } };
SCENARIOS.forEach(s => {
  const td = s.today, nx = s.next;
  if (td && V5_TODAY[s.key]) {
    const b0 = td.build, rules = V5_TODAY[s.key];
    td.build = (T, K) => { b0(T, K); T.steps.forEach(st => { const c = v5Cap(st) || ''; const r = rules.find(([k]) => c.includes(k)); if (r) st.sim = r[1]; }); };
  }
  if (!nx) return;
  nx.unit = 's'; delete nx.band; nx.afc = true; nx.v5key = s.key;
  const b1 = nx.build, own = V5_OWN[s.key] || {};
  nx.build = (T, K) => {
    b1(T, K);
    const n = T.steps.length, base = Math.floor(V5_AFC_SECONDS / n), extra = V5_AFC_SECONDS - base*n;
    let ownBase = 0;
    T.m.own = 0;
    T.steps.forEach((st, i) => {
      st.sim = base + (i === Math.floor(n/2) ? extra : 0);
      const o = own[i + 1] || 0, ob = ownBase, r0 = st.run, e0 = st.end;
      ownBase += o;
      if (o) {
        st.run = p => { r0 && r0(p); T.m.own = ob + o*p; };
        st.end = () => { e0 && e0(); T.m.own = ob + o; };
      }
    });
    T.ownTotal = ownBase;
    const rows0 = T.rows, ex0 = T.extraSummary;
    T.rows = () => { const a = rows0 ? rows0() : []; return T.ownTotal ? a.concat([['Institutions’ own steps', T.m.own > 0 ? fmtDur(T.m.own, 'h') : '—', false]]) : a; };
    T.extraSummary = () => {
      const a = [['AFC time from the request', `${V5_AFC_SECONDS} s`]];
      if (T.ownTotal) a.push(['Institutions’ own steps (outside AFC)', fmtDur(T.ownTotal, 'h')]);
      return a.concat(ex0 ? ex0() : []);
    };
  };
});
