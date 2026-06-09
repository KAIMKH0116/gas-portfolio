// SEO順位自動取得ツール（GAS × SerpApi）
var SERPAPI_KEY = 'YOUR_API_KEY_HERE';
var TARGET_DOMAIN = 'bousai-energy.jp';

function fetchRankings() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  
  for (var i = 2; i <= lastRow; i++) {
    var kw = sheet.getRange(i, 3).getValue();
    if (!kw) continue;
    
    var url = 'https://serpapi.com/search.json?q=' + encodeURIComponent(kw) + 
              '&hl=ja&gl=jp&num=10&api_key=' + SERPAPI_KEY;
    
    try {
      var response = UrlFetchApp.fetch(url);
      var data = JSON.parse(response.getContentText());
      var rank = '-';
      
      if (data.organic_results) {
        for (var j = 0; j < data.organic_results.length; j++) {
          if (data.organic_results[j].link && 
              data.organic_results[j].link.indexOf(TARGET_DOMAIN) !== -1) {
            rank = j + 1;
            break;
          }
        }
      }
      sheet.getRange(i, 4).setValue(rank);
    } catch(e) {
      sheet.getRange(i, 4).setValue('error');
    }
    Utilities.sleep(1000);
  }
}
