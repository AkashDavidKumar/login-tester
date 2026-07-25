export const exportLogsAsJson = (logs) => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `qa_auth_logs_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '_')}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

export const exportLogsAsTxt = (logs) => {
  let txt = `========================================================\n`;
  txt += `AUTHENTICATION QA DASHBOARD - API REQUEST LOGS\n`;
  txt += `Export Time: ${new Date().toLocaleString()}\n`;
  txt += `Total Requests Logged: ${logs.length}\n`;
  txt += `========================================================\n\n`;

  logs.forEach((log, idx) => {
    txt += `[#${idx + 1}] TIME: ${log.timestamp} | LATENCY: ${log.latency}ms\n`;
    txt += `METHOD: ${log.method} | ENDPOINT: ${log.url}\n`;
    txt += `STATUS: ${log.status} ${log.statusText || ''}\n`;
    txt += `cURL: \n${log.curl || 'N/A'}\n`;
    txt += `HEADERS: ${JSON.stringify(log.headers || {}, null, 2)}\n`;
    txt += `PAYLOAD: ${JSON.stringify(log.payload || {}, null, 2)}\n`;
    txt += `RESPONSE: ${JSON.stringify(log.response || {}, null, 2)}\n`;
    if (log.error) {
      txt += `ERROR DETAILS: ${JSON.stringify(log.error, null, 2)}\n`;
    }
    txt += `--------------------------------------------------------\n\n`;
  });

  const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(txt);
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `qa_auth_logs_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '_')}.txt`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};
