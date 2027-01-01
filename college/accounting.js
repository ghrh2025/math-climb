/* College mode: Accounting. Same formats as data.js. US GAAP unless a question says otherwise. */
(function(){
const {r,pick,f,mc,gen}=window.COLLEGE_KIT,M=x=>'$'+(+x.toFixed(2)).toLocaleString('en-US');
const ac={id:'ac',n:'Accounting',ic:'📒',c:'#4C5FA8',units:[
{id:'base',n:'Debits, credits and the equation',items:[...gen({
 equity(){const a=r(40,300)*1000,l=r(10,35)*1000;return{q:`Assets are ${M(a)} and liabilities are ${M(l)}. What is owner's equity?`,num:a-l,why:`Equity = assets − liabilities = ${M(a)} − ${M(l)}.`}},
 retained(){const b=r(20,90)*1000,n=r(10,60)*1000,d=r(2,9)*1000;return{q:`Retained earnings start at ${M(b)}. Net income is ${M(n)} and dividends are ${M(d)}. What is the ending balance?`,num:b+n-d,why:`Add net income, subtract dividends: ${M(b)} + ${M(n)} − ${M(d)}.`}},
 cashbal(){const b=r(5,30)*1000,d=r(4,20)*1000,c=r(3,8)*1000;return{q:`Cash starts at ${M(b)}. During the month it has ${M(d)} of debits and ${M(c)} of credits. What is the ending balance?`,num:b+d-c,why:`Cash is an asset, so debits add and credits subtract.`}}}),
...mc(`
Which accounts normally carry a debit balance?|assets and expenses|liabilities and revenue|equity and revenue|assets and liabilities|Debits increase assets, expenses and owner draws. Credits increase liabilities, equity and revenue.
A business buys a $900 printer on credit. What happens?|Assets and liabilities both rise.|Assets rise and equity falls.|Assets stay the same.|Liabilities rise and equity falls.|Equipment goes up and so does accounts payable. Equity isn't touched.
A customer pays an invoice recorded last month. What is the entry?|debit cash, credit accounts receivable|debit cash, credit revenue|debit accounts receivable, credit cash|debit revenue, credit cash|The revenue was already booked when it was earned. Crediting it again would count the sale twice.
The owner takes $2,000 out of the business for personal use. Which account is debited?|owner's draw|salaries expense|accounts payable|cost of goods sold|A draw reduces equity. It is never an expense on the income statement.
What does a balanced trial balance prove?|Total debits equal total credits.|Every transaction was recorded.|Every entry hit the right account.|The books are free of fraud.|An entry posted to the wrong account, or never posted at all, still leaves the trial balance in balance.
Which error would a trial balance catch?|posting only one side of an entry|recording a bill twice|coding rent as utilities|leaving out a sale entirely|The others keep debits equal to credits, so the totals still match.
What kind of account is accumulated depreciation?|a contra asset|a liability|an expense|a contra revenue|It carries a credit balance and is subtracted from the asset's cost on the balance sheet.
Which accounts are closed to zero at year end?|revenue, expenses and draws|assets and liabilities|cash and receivables|every account|Temporary accounts restart each year. Balance sheet accounts carry forward.
Paying off $500 of accounts payable does what?|lowers assets and liabilities|lowers assets and equity|raises expenses|raises equity|The expense was recorded when the bill arrived. Paying it only settles the debt.
`)]},
{id:'adj',n:'Accruals and adjusting entries',items:[...gen({
 prepaid(){const m=r(2,12)*100,k=r(2,9);return{q:`A 12-month insurance policy costs ${M(m*12)}, paid up front. After ${k} months, how much is still a prepaid asset?`,num:m*(12-k),why:`${M(m)} expires each month, and ${12-k} months are left.`}},
 wages(){const d=r(4,20)*100,k=r(1,4);return{q:`A 5-day payroll week costs ${M(d*5)}. The month ends ${k} ${k===1?'day':'days'} into the week, before payday. How much wages expense do you accrue?`,num:d*k,why:`${M(d)} a day for ${k} ${k===1?'day':'days'}. The work was done, so the expense belongs to this month.`}},
 unearned(){const m=r(2,15)*100,n=pick([6,12]),k=r(1,5);return{q:`A client prepays ${M(m*n)} for ${n} months of service. How much revenue is earned after ${k} ${k===1?'month':'months'}?`,num:m*k,why:`${M(m)} is earned each month. The rest stays in unearned revenue, a liability.`}},
 supplies(){const b=r(3,9)*100,p=r(4,15)*100,e=r(1,6)*50;return{q:`Supplies were ${M(b)}, purchases were ${M(p)}, and a count shows ${M(e)} left. What is supplies expense?`,num:b+p-e,why:`What you had plus what you bought, minus what is left.`}}}),
...mc(`
Under accrual accounting, when is revenue recorded?|when it is earned|when cash arrives|when the contract is signed|when the customer pays in full|You recognize it as you satisfy the obligation to the customer, whatever the timing of cash.
Cash received before the work is done is recorded as|a liability|revenue|an asset write-down|equity|You owe the customer service or a refund, so it sits in unearned revenue.
The matching principle says expenses belong in the period when|they help produce revenue|the bill is paid|the bill arrives|the budget allows|It is why commissions on December sales are a December expense even if paid in January.
December's electric bill arrives January 12. At December 31 you should|accrue an estimate as an expense|wait and record it in January|record it as a prepaid|ignore it if it is unpaid|The power was used in December, so the cost and the liability belong there.
An adjusting entry almost never touches which account?|cash|prepaid rent|wages payable|depreciation expense|Cash entries happen when cash moves. Adjustments fix timing between the income statement and balance sheet.
A reversing entry on the first of the month is useful because it|keeps an accrual from being counted twice|corrects last year's tax return|writes off bad debt|closes revenue to equity|When the real bill is recorded normally, the reversal has already cleared the estimate.
A company forgets to accrue $5,000 of wages in December. December net income is|overstated by $5,000|understated by $5,000|unchanged|overstated by $10,000|A missing expense makes profit look too high, and liabilities too low.
Which method can show a profit while the bank account is empty?|accrual|cash basis|both, always|neither|Accrual counts sales not yet collected. That's why you need a cash flow statement too.
Depreciation for the month is an example of which kind of adjustment?|a deferral of cost already paid|an accrual of revenue|a correction of an error|a reclassification of equity|The cash went out when the asset was bought. The cost is spread over the periods that use it.
`)]},
{id:'stmts',n:'Financial statements',items:[...gen({
 gross(){const s=r(80,400)*1000,c=r(20,70)*1000;return{q:`Sales are ${M(s)} and cost of goods sold is ${M(c)}. What is gross profit?`,num:s-c,why:`Gross profit = sales − cost of goods sold, before operating expenses.`}},
 cfo(){const n=r(30,90)*1000,d=r(3,12)*1000,a=r(1,9)*1000,p=r(1,8)*1000;return{q:`Net income ${M(n)}, depreciation ${M(d)}. Receivables rose ${M(a)} and payables rose ${M(p)}. What is cash flow from operations?`,num:n+d-a+p,why:`Add back depreciation, subtract the rise in receivables, add the rise in payables.`}},
 opinc(){const g=r(90,300)*1000,o=r(30,80)*1000,i=r(2,9)*1000;return{q:`Gross profit is ${M(g)}, operating expenses are ${M(o)} and interest expense is ${M(i)}. What is operating income?`,num:g-o,why:`Interest comes below operating income, so leave it out.`}},
 ebitda(){const n=r(40,120)*1000,i=r(2,9)*1000,t=r(5,20)*1000,d=r(4,18)*1000;return{q:`Net income ${M(n)}, interest ${M(i)}, taxes ${M(t)}, depreciation and amortization ${M(d)}. What is EBITDA?`,num:n+i+t+d,why:`Add interest, taxes, depreciation and amortization back to net income.`}}}),
...mc(`
Which statement shows a single date rather than a period?|the balance sheet|the income statement|the cash flow statement|the statement of retained earnings|It is a snapshot. The others cover a month, a quarter or a year.
Under US GAAP, principal payments on a loan appear where on the cash flow statement?|financing activities|operating activities|investing activities|nowhere|Principal repays a lender. Interest paid goes in operating activities under US GAAP.
Buying dental chairs for cash shows up in which section of the cash flow statement?|investing activities|operating activities|financing activities|noncash disclosures|Long-lived assets are investments, even when they keep the business running.
Why is depreciation added back in the indirect method?|It lowered net income without using cash.|It is a source of cash.|It was paid in a prior period by the lender.|It is not a real cost.|Adding it back undoes a noncash expense. Depreciation itself never brings in money.
Net income flows into which balance sheet account?|retained earnings|accounts receivable|cash|common stock|That link is why a wrong income statement makes the balance sheet wrong too.
Where does interest expense belong on a multi-step income statement?|below operating income|in cost of goods sold|above gross profit|in selling expenses|It comes from how the company is financed, not from how it runs.
A loan payment of $1,200 includes $200 of interest. What hits the income statement?|$200|$1,200|$1,000|$0|Principal reduces the loan balance. Only interest is an expense.
Which item is a current liability?|the part of a loan due within 12 months|a mortgage due in 2040|prepaid rent|treasury stock|Current means due within a year or one operating cycle, whichever is longer.
A common-size income statement shows every line as a percent of|sales|net income|total assets|gross profit|It lets you compare businesses of different sizes, or one business across years.
Equity on the balance sheet usually differs from what the business would sell for because|many assets are at historical cost and goodwill built in-house isn't recorded|the balance sheet leaves out debt|equity includes future sales|the balance sheet is in tax dollars|A strong brand or patient base can be worth a great deal and appear nowhere.
`)]},
{id:'inv',n:'Inventory and cost of sales',items:[...gen({
 cogs(){const b=r(10,40)*1000,p=r(40,120)*1000,e=r(8,35)*1000;return{q:`Beginning inventory ${M(b)}, purchases ${M(p)}, ending inventory ${M(e)}. What is cost of goods sold?`,num:b+p-e,why:`Goods available minus what is left: ${M(b+p)} − ${M(e)}.`}},
 fifo(){const a=r(2,6)*10,b=r(3,6)*10,x=r(5,9),y=x+r(1,4),s=a+10;return{q:`You buy ${a} units at $${x}, then ${b} at $${y}, and sell ${s}. What is FIFO cost of goods sold?`,num:a*x+10*y,why:`Oldest first: ${a} × ${x} + 10 × ${y}.`}},
 lifo(){const a=r(3,6)*10,b=r(2,5)*10,x=r(5,9),y=x+r(1,4),s=b+10;return{q:`You buy ${a} units at $${x}, then ${b} at $${y}, and sell ${s}. What is LIFO cost of goods sold?`,num:b*y+10*x,why:`Newest first: ${b} × ${y} + 10 × ${x}.`}},
 turns(){const i=r(5,20)*1000,k=r(3,12);return{q:`Cost of goods sold is ${M(i*k)} and average inventory is ${M(i)}. What is inventory turnover?`,num:k,why:`Cost of goods sold ÷ average inventory. Higher means stock sells faster.`}}}),
...mc(`
When prices are rising, which method reports the highest profit?|FIFO|LIFO|weighted average|they all match|FIFO puts the older, cheaper costs into cost of goods sold.
Why would a US company choose LIFO in inflationary times?|to lower taxable income|to raise reported profit|to match IFRS|to simplify counting|Newer, higher costs hit the income statement first, so profit and tax are lower.
Which inventory method is not allowed under IFRS?|LIFO|FIFO|weighted average|specific identification|US GAAP still permits LIFO. IFRS doesn't.
Ending inventory is overstated by $3,000. This year's net income is|overstated by $3,000|understated by $3,000|unaffected|overstated by $6,000|Too much ending inventory means too little cost of goods sold. Next year's profit is then understated.
Goods are shipped FOB shipping point on December 30 and arrive January 3. On December 31, who owns them?|the buyer|the seller|the carrier|both, half each|Title passes when the goods leave the seller's dock. With FOB destination, it passes on arrival.
A perpetual inventory system updates inventory|with every purchase and sale|once a year after a count|each quarter|only when prices change|A periodic system waits for a count to work out cost of goods sold.
Freight paid to bring inventory in is usually|part of the cost of the inventory|a selling expense|a financing cost|recorded as revenue|Costs needed to get goods ready for sale attach to the goods. Freight out to customers is a different matter.
Shrinkage is the gap between|recorded inventory and the physical count|cost and retail price|sales and returns|budget and actual sales|Theft, damage and counting mistakes all show up here.
`)]},
{id:'fixed',n:'Long-term assets and debt',items:[...gen({
 sl(){const n=pick([4,5,8,10]),d=r(2,12)*500,s=r(1,6)*500;return{q:`Equipment costs ${M(n*d+s)}, lasts ${n} years and has a ${M(s)} salvage value. What is yearly straight-line depreciation?`,num:d,why:`(Cost − salvage) ÷ life: ${M(n*d)} spread over ${n} years.`}},
 ddb(){const n=pick([4,5,8,10]),c=r(4,30)*2000;return{q:`An asset costs ${M(c)} and has a ${n}-year life. What is first-year double-declining-balance depreciation?`,num:c*2/n,why:`Twice the straight-line rate, 2/${n}, times full cost. Salvage isn't subtracted at the start.`}},
 book(){const n=pick([5,8,10]),d=r(2,10)*1000,k=r(1,4);return{q:`An asset costs ${M(n*d)}, with a ${n}-year life and no salvage value. What is its book value after ${k} ${k===1?'year':'years'} of straight-line depreciation?`,num:d*(n-k),why:`${M(d)} a year for ${k} ${k===1?'year':'years'} comes off the cost.`}},
 gain(){const c=r(20,60)*1000,a=r(5,18)*1000,g=pick([-3,-2,-1,1,2,3,4])*1000;return{q:`An asset cost ${M(c)} and has ${M(a)} of accumulated depreciation. It sells for ${M(c-a+g)}. What is the gain? (Use a minus sign for a loss.)`,num:g,why:`Book value is ${M(c-a)}. Compare the sale price with that, not with cost.`}},
 interest(){const p=r(10,90)*1000,i=pick([4,5,6,8,9]);return{q:`A loan balance is ${M(p)} at ${i}% a year. What is one month's interest?`,num:Math.round(p*i/12)/100,tol:1,why:`Balance × rate ÷ 12. The rest of the payment is principal.`}}}),
...mc(`
Which asset is not depreciated?|land|a building|a delivery van|computer equipment|Land has no limited useful life. Improvements such as parking lots do.
Which cost should be capitalized?|installation of a new x-ray machine|routine cleaning of the machine|paper for the front desk|a repair that restores normal use|Everything needed to get an asset ready for use is part of its cost.
Spreading the cost of a patent over its life is called|amortization|depletion|depreciation|accretion|Depreciation is for tangible assets, depletion for natural resources.
Under US GAAP for public companies, goodwill is|tested for impairment, not amortized|depreciated over 5 years|written up each year|expensed when bought|Private companies may elect to amortize it over 10 years or less.
Goodwill is recorded only when|a business is acquired for more than the fair value of its net assets|customers rate the business highly|brand spending exceeds a budget|a company goes public|Goodwill you build yourself never appears on your balance sheet.
A bond sells at a discount when its coupon rate is|below the market rate|above the market rate|equal to the market rate|variable|Buyers pay less up front to make up for the smaller interest payments.
Early in a level-payment loan, most of each payment goes to|interest|principal|escrow|fees|Interest is charged on the balance, which is largest at the start.
Switching an asset's useful life from 5 to 8 years is treated as|a change in estimate, applied going forward|an error, with past years restated|a change in principle|a gain|New information changes the plan. You don't rewrite the past.
`)]},
{id:'cash',n:'Cash, receivables and controls',items:[...gen({
 bankrec(){const b=r(8,30)*1000,d=r(2,20)*100,c=r(2,15)*100;return{q:`The bank statement shows ${M(b)}. Deposits in transit are ${M(d)} and outstanding checks are ${M(c)}. What is the true cash balance?`,num:b+d-c,why:`Add deposits the bank hasn't seen yet, subtract checks that haven't cleared.`}},
 allow(){const a=r(30,90)*1000,p=pick([2,3,4,5]),c=r(1,5)*100;return{q:`Receivables are ${M(a)} and you expect ${p}% to go bad. The allowance already has a ${M(c)} credit balance. How much bad debt expense do you record?`,num:a*p/100-c,why:`The allowance needs to end at ${M(a*p/100)}, and ${M(c)} is already there.`}},
 terms(){const a=r(10,90)*100;return{q:`An invoice for ${M(a)} has terms 2/10, net 30. How much do you pay on day 8?`,num:a*.98,why:`Paying within 10 days earns 2% off.`}},
 dso(){const d=pick([30,36,40,45,50,60]),s=365*r(2,12)*100;return{q:`Yearly credit sales are ${M(s)} and receivables are ${M(s/365*d)}. What is days sales outstanding? (365 days)`,num:d,why:`Receivables ÷ sales × 365. It is the average wait to get paid.`}}}),
...mc(`
Which item requires a journal entry on your books after a bank reconciliation?|a bank service charge|an outstanding check|a deposit in transit|a bank error|Your books haven't recorded the fee yet. The others are timing differences or the bank's to fix.
Under the allowance method, writing off a specific bad account|leaves net receivables unchanged|raises bad debt expense|lowers net income that day|raises total assets|Receivables and the allowance both fall. The expense was recorded earlier, when the loss was estimated.
Which duties should never belong to the same person?|receiving cash and recording it|answering phones and scheduling|ordering supplies and reading reports|preparing a budget and a forecast|Someone who holds both can take money and hide it in the books.
What best deters an employee from skimming cash receipts?|someone else comparing receipts with deposits each day|a larger petty cash fund|a yearly budget|a faster computer|Skimming happens before recording, so an outside comparison is what reveals it.
An imprest petty cash fund of $200 holds $60 in cash. The receipts should total|$140|$200|$260|$60|Cash plus receipts always equals the fund's fixed amount.
Lapping hides theft by|using one customer's payment to cover another's|writing checks to fake vendors|padding hours on a timesheet|inflating inventory counts|It needs constant upkeep, so a required vacation often exposes it.
Why require two signatures on large checks?|so one person can't move money alone|so the bank earns a fee|so checks clear faster|so taxes are withheld|Approval by a second person is a preventive control.
Terms of 2/10, net 30 mean|2% off if paid in 10 days, otherwise all due in 30|10% off if paid in 2 days|2 payments of 10% over 30 days|a 2% late fee after 10 days|Skipping the discount costs about 37% a year, so most firms take it.
`)]},
{id:'ratio',n:'Ratios and analysis',items:[...gen({
 current(){const l=r(10,50)*1000,k=pick([1.2,1.5,1.8,2,2.5,3]);return{q:`Current assets are ${M(l*k)} and current liabilities are ${M(l)}. What is the current ratio?`,num:k,why:`Current assets ÷ current liabilities.`}},
 quick(){const l=r(10,40)*1000,k=pick([.5,.8,1,1.2,1.5]),i=r(2,15)*1000;return{q:`Current assets are ${M(l*k+i)}, including ${M(i)} of inventory. Current liabilities are ${M(l)}. What is the quick ratio?`,num:k,why:`Leave inventory out: ${M(l*k)} ÷ ${M(l)}.`}},
 dupont(){const m=pick([5,8,10,12]),t=pick([.5,1,1.5,2]),e=pick([1.5,2,2.5,3]);return{q:`Net margin is ${m}%, asset turnover is ${t} and the equity multiplier is ${e}. What is return on equity?`,num:m*t*e,unit:'%',why:`DuPont: margin × turnover × leverage.`}},
 cover(){const i=r(2,15)*1000,k=r(2,9);return{q:`Operating income is ${M(i*k)} and interest expense is ${M(i)}. What is times interest earned?`,num:k,why:`Operating income ÷ interest expense.`}},
 netm(){const s=r(2,9)*100000,p=pick([4,6,8,10,12,15]);return{q:`Net income is ${M(s*p/100)} on sales of ${M(s)}. What is net profit margin?`,num:p,unit:'%',why:`Net income ÷ sales.`}}}),
...mc(`
Current ratio is 2.0. You pay off some accounts payable with cash. The ratio|rises|falls|stays at 2.0|becomes negative|Taking the same amount from top and bottom raises any ratio above 1. Try 200/100, then 150/50.
Return on equity is rising while return on assets is flat. The likely cause is|more debt|higher margins|faster inventory turnover|lower taxes|Leverage lifts return on equity, and adds risk.
Which ratio best shows whether a firm can pay bills due soon without selling inventory?|the quick ratio|debt to equity|gross margin|asset turnover|It counts only cash, short-term investments and receivables.
Days sales outstanding climbs from 30 to 55. What does that suggest?|Customers are paying more slowly.|Sales are falling.|Inventory is building up.|Suppliers are being paid late.|Check aging, billing delays and credit policy.
Vertical analysis compares each line with|a base figure in the same period|the same line last year|a competitor's stock price|the budget|Horizontal analysis is the one that compares across time.
A firm can raise its cash conversion speed by|collecting receivables sooner|paying suppliers sooner|holding more inventory|extending longer credit to customers|The cash conversion cycle is inventory days plus receivable days minus payable days.
Gross margin is steady but operating margin is falling. Where do you look first?|overhead and operating expenses|supplier prices|sales discounts|interest rates|Anything above the gross profit line is holding. The leak is below it.
EBITDA is a weak stand-in for cash flow because it ignores|capital spending and changes in working capital|revenue|wages|gross profit|A business can have strong EBITDA and still run out of money replacing equipment.
`)]},
{id:'mgr',n:'Managerial and cost accounting',items:[...gen({
 target(){const c=r(4,20),q=r(5,30)*100,t=r(1,9)*1000-0,fx=c*q-t;return fx>0?{q:`Fixed costs are ${M(fx)} and contribution margin is $${c} a unit. How many units give a ${M(t)} profit?`,num:q,why:`(Fixed costs + target profit) ÷ contribution margin = ${M(c*q)} ÷ $${c}.`}:{q:`Fixed costs are ${M(c*q)} and contribution margin is $${c} a unit. How many units break even?`,num:q,why:`Fixed costs ÷ contribution margin.`}},
 cmr(){const p=pick([20,40,50,80,100]),k=pick([30,40,50,60,75]);return{q:`Price is $${p} and variable cost is $${f(p*(1-k/100))}. What is the contribution margin ratio?`,num:k,unit:'%',why:`(Price − variable cost) ÷ price.`}},
 highlow(){const v=r(2,9),a=r(10,30)*100,b=a+r(5,20)*100,F=r(3,12)*1000;return{q:`Costs were ${M(F+v*b)} at ${b} units and ${M(F+v*a)} at ${a} units. By the high-low method, what is variable cost per unit?`,num:v,why:`Change in cost ÷ change in units: ${M(v*(b-a))} ÷ ${b-a}.`}},
 oh(){const h=r(20,90)*100,k=pick([4,5,8,10,12.5]);return{q:`Estimated overhead is ${M(h*k)} over ${h} direct labor hours. What is the predetermined overhead rate per hour?`,num:k,why:`Estimated overhead ÷ estimated hours, set before the year starts.`}},
 price(){const q=r(3,20)*100,s=r(4,15),d=pick([-.5,-.25,.25,.5]);return{q:`You bought ${q} pounds at $${(s+d).toFixed(2)}. The standard price is $${s}. What is the price variance in dollars, as a positive number?`,num:Math.abs(d)*q,why:`Price difference × pounds bought. It is ${d>0?'unfavorable, because you paid more':'favorable, because you paid less'}.`}}}),
...mc(`
As volume rises, fixed cost per unit|falls|rises|stays the same|doubles|The total stays flat, so each unit carries less of it.
A cost already spent that no decision can change is|a sunk cost|an opportunity cost|a variable cost|a marginal cost|Leave it out of the decision, however much it hurts.
You have idle capacity and get a one-time order below full cost. Accept if the price beats|variable cost plus any added fixed cost|full absorption cost|last year's price|average cost|Existing fixed costs are there either way. Check that it won't undercut regular customers.
Should you drop a product that shows a loss after allocated overhead?|Only if its contribution margin is less than the fixed costs you'd avoid.|Yes, always.|Only if sales are falling.|No, never.|Allocated overhead usually stays behind and lands on the other products.
With one limited resource, such as chair time, rank services by contribution margin per|unit of that resource|sale|customer|dollar of overhead|A high-dollar procedure that ties up the room all day can be the worse use of it.
Production exceeds sales. Compared with variable costing, absorption costing shows|higher income|lower income|the same income|no income|Some fixed overhead is parked in ending inventory and not expensed yet.
Activity-based costing assigns overhead using|what actually drives each cost|sales dollars only|a single plant-wide rate|headcount only|It matters most when products use support work very unevenly.
A flexible budget differs from a static budget because it|adjusts to the actual volume|has no fixed costs|is updated daily|leaves out labor|It separates "we sold more" from "we spent too much."
Operating leverage is high when costs are mostly|fixed|variable|deferred|mixed evenly|Profit then swings sharply with small changes in sales, in both directions.
`)]},
{id:'dental',n:'Dental practice books',items:[...gen({
 netcol(){const g=r(80,160)*1000,w=r(10,35)*1000,k=pick([92,94,95,96,98]);return{q:`Gross production is ${M(g)}, insurance write-offs are ${M(w)} and collections are ${M((g-w)*k/100)}. What is the net collection rate?`,num:k,unit:'%',why:`Collections ÷ (gross production − write-offs).`}},
 overhead(){const c=r(60,150)*1000,k=pick([55,58,60,62,65,70]);return{q:`Collections are ${M(c)} and operating expenses before doctor pay are ${M(c*k/100)}. What is the overhead percentage?`,num:k,unit:'%',why:`Operating expenses ÷ collections.`}},
 adjprod(){const g=r(70,150)*1000,w=r(8,30)*1000,d=r(1,5)*500;return{q:`Gross production ${M(g)}, PPO write-offs ${M(w)}, courtesy discounts ${M(d)}. What is net (adjusted) production?`,num:g-w-d,why:`Gross production at full fee, minus every adjustment you never expect to collect.`}},
 supply(){const c=r(60,140)*1000,k=pick([4,5,6,7,8]);return{q:`Collections are ${M(c)} and dental supplies cost ${M(c*k/100)}. What percent of collections goes to supplies?`,num:k,unit:'%',why:`Supplies ÷ collections.`}},
 deposit(){const c=r(5,40)*100,k=pick([2,2.5,3]);return{q:`Patients pay ${M(c)} by card and the processor keeps ${k}%. How much reaches the bank?`,num:c*(1-k/100),why:`Record the full ${M(c)} as collections and the fee as an expense.`}}}),
...mc(`
Production is $100 and the PPO allows $70. The $30 difference is|a contractual write-off|bad debt expense|a discount to chase the patient for|a prepaid asset|The office agreed to the plan's fee, so it was never collectible.
Practice software shows $92,000 collected and the bank shows $89,500 deposited. Best first step?|Match deposits by day and payment type.|Book the gap as a loss.|Adjust production down.|Change the software total to match.|Card fees, timing and financing company holdbacks explain many gaps. What is left needs a real answer.
A card processor deposits $970 on $1,000 of patient payments. The correct entry shows collections of|$1,000, with a $30 fee expense|$970|$1,030|$970, with a $30 write-off|Booking the net hides both income and a cost you could negotiate.
A patient has a $150 credit balance after insurance pays. On the balance sheet this is|a liability|revenue|an asset|equity|The money belongs to the patient or the insurer until it is refunded or used.
A new $120,000 CBCT machine should be recorded as|a fixed asset|dental supplies expense|cost of goods sold|a prepaid expense|It will be used for years. How fast it is deducted for taxes is a separate question.
Lab fees are best shown as|a direct cost of production|an administrative expense|a financing cost|an owner draw|They rise and fall with crowns and dentures, so track them as a percent of collections.
An owner's personal car payment was coded to office expense. The right fix is to|reclassify it to owner draws or distributions|leave it, since the owner approved it|code it to marketing|delete the transaction|Personal spending in expenses understates profit and distorts overhead.
Why track hygiene and doctor production separately?|They have different costs, capacity and goals.|Insurance requires separate books.|Hygiene income is not taxable.|It removes the need for a schedule.|One blended number can hide a slipping hygiene department.
Which pattern most suggests embezzlement at the front desk?|frequent write-offs on accounts that paid cash|high supply costs|a slow January|more new patients than last year|Writing off a balance after pocketing the cash keeps the patient from getting a bill.
Two practices each collect $1 million. One has 58% overhead and one has 72%. Before doctor pay, the gap in profit is|$140,000|$14,000|$58,000|$72,000|14% of $1 million. Small percentages are big money at this size.
`)]}]};
const at=window.COLLEGE.findIndex(s=>s.id==='mk');window.COLLEGE.splice(at+1,0,ac);
})();
