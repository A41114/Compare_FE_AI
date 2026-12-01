// Bấm vào icon extension -> mở app trong tab mới (app là trang đầy đủ, không vừa popup).
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL('index.html') });
});
