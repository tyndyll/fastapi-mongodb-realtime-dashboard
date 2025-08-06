const ws = new WebSocket(`ws://${location.host}/ws`);
const container = document.getElementById("orders");

ws.onmessage = (e) => {
  const { event, document_id, before, after } = JSON.parse(e.data);

  const div = document.createElement("div");
  div.classList.add("order", event);

  div.innerHTML = `
    <strong>${event.toUpperCase()}</strong><br/>
    <strong>ID:</strong> ${document_id}<br/>
    <strong>Before:</strong><pre>${JSON.stringify(before, null, 2)}</pre>
    <strong>After:</strong><pre>${JSON.stringify(after, null, 2)}</pre>
  `;

  container.prepend(div);
};
