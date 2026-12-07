import assert from "node:assert/strict";
import { test } from "node:test";
import { tools, validInputs } from "../src/lib/seller-tools.ts";
const get = slug => tools.find(t=>t.slug===slug);
test("all tool defaults valid and finite",()=>{for(const t of tools){const v=Object.fromEntries(t.fields.map(f=>[f.key,f.initial]));assert.equal(validInputs(t,v),true);assert.ok(t.calculate(v).every(r=>r.value===null||Number.isFinite(r.value)));}});
test("profit and advertising formulas",()=>{assert.equal(get("profit-calculator").calculate({sales:69,cost:15,fees:14,ship:4,ads:10,returns:2})[0].value,24);assert.equal(get("acos-roas").calculate({spend:250,revenue:1000,margin:30})[0].value,25);assert.equal(get("acos-roas").calculate({spend:0,revenue:0,margin:0})[0].value,null);});
test("shipment and reorder point",()=>{assert.ok(Math.abs(get("cbm-calculator").calculate({length:50,width:40,height:30,count:20,weight:12})[1].value-1.2)<1e-10);assert.equal(get("inventory-calculator").calculate({daily:5,lead:30,safety:40,position:120})[0].value,190);});
test("invalid and nonprofitable inputs",()=>{const t=get("landed-cost");assert.equal(validInputs(t,{units:0,goods:1,freight:0,duties:0,other:0}),false);assert.equal(get("break-even").calculate({price:1,variable:2,fixed:100})[1].value,null);});
