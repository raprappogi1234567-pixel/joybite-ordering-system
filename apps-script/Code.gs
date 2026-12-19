/**
 * JoyBite starter API for Google Sheets.
 * Setup: create a spreadsheet, open Extensions > Apps Script, paste this file,
 * set SHEET_ID below, run setupSheet() once, then Deploy > New deployment > Web app.
 * Prototype only: add authentication and validation before real-world use.
 */
const SHEET_ID = "PASTE_YOUR_GOOGLE_SHEET_ID_HERE";
const TAB = "Orders";
const HEADERS = ["id","createdAt","orderType","customer","phone","address","paymentMethod","itemsJson","total","status","updatedAt"];
function sheet_(){const ss=SpreadsheetApp.openById(SHEET_ID);let sh=ss.getSheetByName(TAB);if(!sh)sh=ss.insertSheet(TAB);if(sh.getLastRow()===0)sh.appendRow(HEADERS);return sh;}
function setupSheet(){sheet_();}
function doGet(e){try{if((e.parameter.action||"")!=="listOrders")return json_({success:true,message:"JoyBite API ready"});const sh=sheet_(),values=sh.getDataRange().getValues();const orders=values.slice(1).filter(r=>r[0]).map(row_);return json_({success:true,orders});}catch(err){return json_({success:false,error:String(err)});}}
function doPost(e){try{const body=JSON.parse(e.postData.contents||"{}");const sh=sheet_();if(body.action==="createOrder"){const o=body.order||{};if(!o.id||!Array.isArray(o.items)||!o.items.length)throw new Error("Invalid order");sh.appendRow([o.id,o.createdAt||new Date().toISOString(),o.orderType||"",o.customer||"",o.phone||"",o.address||"",o.paymentMethod||"",JSON.stringify(o.items),Number(o.total)||0,"Pending",new Date().toISOString()]);return json_({success:true,id:o.id});}
if(body.action==="updateStatus"){const rows=sh.getDataRange().getValues();for(let i=1;i<rows.length;i++){if(String(rows[i][0])===String(body.id)){sh.getRange(i+1,10).setValue(body.status);sh.getRange(i+1,11).setValue(new Date().toISOString());return json_({success:true});}}throw new Error("Order not found");}
throw new Error("Unknown action");}catch(err){return json_({success:false,error:String(err)});}}
function row_(r){let items=[];try{items=JSON.parse(r[7]||"[]")}catch(e){}return{id:r[0],createdAt:r[1],orderType:r[2],customer:r[3],phone:r[4],address:r[5],paymentMethod:r[6],items,total:Number(r[8])||0,status:r[9],updatedAt:r[10]};}
function json_(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}
