// HeartTrack Google Sheets connector. Create a Sheet > Extensions > Apps Script.
// Replace SECRET with a long random value (32+ chars). Deploy as Web app, Execute as Me,
// access Anyone. Protect both the deployment URL and token; this is a starter shared-secret
// connector, not OAuth. Do not use for highly sensitive medical data.
const SECRET='REPLACE_WITH_A_LONG_RANDOM_SECRET_32_CHARS_MIN';
const SHEET_NAME='HeartTrack';
function doGet(e){const p=e.parameter||{};if(p.token!==SECRET)return output({ok:false,error:'Unauthorized'},p.callback);if(p.action==='ping')return output({ok:true,message:'Connected'},p.callback);return output({ok:true,message:'HeartTrack endpoint ready'},p.callback)}
function doPost(e){try{const p=JSON.parse((e.postData&&e.postData.contents)||'{}');if(p.token!==SECRET)return ContentService.createTextOutput('Unauthorized');const s=getSheet(),r=p.record||{};s.appendRow([new Date(),p.kind||'food',r.id||'',r.date||'',r.time||'',r.type||'',r.name||'',r.portion||'',r.prep||'',r.cal??'',r.pro??'',r.carb??'',r.fatIn??'',r.satIn??'',r.fib??'',r.sug??'',r.mins??'',r.steps??'',r.notes||'',JSON.stringify(r)]);return ContentService.createTextOutput('{"ok":true}')}catch(err){return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)}))}}
function getSheet(){const ss=SpreadsheetApp.getActiveSpreadsheet();let s=ss.getSheetByName(SHEET_NAME);if(!s)s=ss.insertSheet(SHEET_NAME);if(s.getLastRow()===0)s.appendRow(['Saved at','Kind','ID','Date','Time','Entry type','Food/activity','Portion','Preparation','Calories kcal','Protein g','Carbs g','Fat g','Saturated fat g','Fibre g','Added sugar g','Exercise minutes','Steps','Notes','Full record JSON']);return s}
function output(obj,cb){const j=JSON.stringify(obj);if(cb&&/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(cb))return ContentService.createTextOutput(cb+'('+j+');').setMimeType(ContentService.MimeType.JAVASCRIPT);return ContentService.createTextOutput(j).setMimeType(ContentService.MimeType.JSON)}
