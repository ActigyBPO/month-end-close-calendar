import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

// Run the actual calculator engine offline. No duplicated implementation or build step.
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const source = read('calculator.html').match(/<script id="model">([\s\S]*?)<\/script>/)[1]
const {run, defaults, csvFor} = runInNewContext(source + '\n;({run,defaults,csvFor})')
const calc = (changes={}) => run({...defaults,...changes})
// The published CSV snapshot uses unquoted fields with no embedded commas.
const [headers,...lines] = read('shared-close-dates-2027.csv').trimEnd().split(/\r?\n/).map(s=>s.split(','))
const rows = lines.map(r=>{
  assert.equal(r.length,headers.length)
  return Object.fromEntries(headers.map((name,i)=>[name,r[i]]))
})
test('CSV export includes the methodology and version',()=>{
  const text = csvFor(calc())
  assert.ok(text.includes('https://actigy.com/resources/'))
  assert.ok(text.includes('1.0.0'))
})
test('negative, empty and nonfinite numeric inputs are rejected',()=>{
  for(const n of [-1,'',Infinity,NaN]) assert.throws(()=>calc({target:n}))
})

test('all 12 months and 3rd, 5th and 7th shared dates reproduce the dataset',()=>{
  assert.equal(rows.length,12)
  for(const [target,shift] of [[3,3],[5,6],[7,7]]) {
    const [, ...schedule] = calc({target}).calendar
    schedule.forEach(([month,period,us,ew,shared,drift,count],i)=>{
      const row=rows[i]
      assert.equal(month,row.working_month)
      assert.equal(period,row.period_closed)
      assert.equal(shared,row['shared_day'+target])
      assert.equal(count,Number(row.shared_open_days))
      if (target===5) {
        assert.equal(us,row.us_day5)
        assert.equal(ew,row.england_wales_day5)
        assert.equal(drift,Number(row.day5_shift_calendar_days))
      }
    })
    assert.equal(schedule.reduce((s,r)=>s+r[5],0),shift)
  }
})
test('holiday shared by both offices only moves when both reopen',()=>{
  assert.equal(calc({month:0,us:''}).out.shared,'2027-01-08')
  assert.equal(calc({month:0,us:'',ew:''}).out.shared,'2027-01-07')
})
test('local overrides and month boundaries',()=>{
  assert.equal(calc().out.shared,'2027-05-10')
  assert.equal(calc({ew:''}).out.shared,'2027-05-07')
  assert.equal(calc({month:1,target:23}).out.shared,'')
  assert.equal(csvFor(calc()).trimEnd().split('\r\n').length,13)
})
test('reject invalid dates, weekend changes and invalid ordinals',()=>{
  for(const x of [{us:'2027-02-29'},{us:'2027-01-02'},{ew:'2026-03-03'},{target:0},{target:24},{target:2.5}]) {
    assert.throws(()=>calc(x))
  }
})
