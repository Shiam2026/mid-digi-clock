function updateUI() {
  let color = document.getElementById("colorPicker").value;
  document.getElementById("hexVal").innerText = color.toUpperCase();

  let brightValue = document.getElementById("brightness").value;
  let percentage = Math.round((brightValue / 255) * 100);
  document.getElementById("brightVal").innerText = percentage;
}

// নতুন ফিচার: প্রিসেট কালার সেট করার জন্য
function setPresetColor(hexCode) {
  document.getElementById("colorPicker").value = hexCode;
  updateUI();
  syncClock(); // সাথে সাথেই ঘড়িতে কালার চেঞ্জ হবে
}

function syncClock() {
  let ip = document.getElementById("espIp").value.trim();
  let statusDiv = document.getElementById("statusMessage");

  if (ip === "") {
    statusDiv.innerText = "⚠️ Please enter Clock IP Address!";
    statusDiv.style.color = "#e74c3c";
    return;
  }

  let color = document.getElementById("colorPicker").value;
  let r = parseInt(color.substr(1, 2), 16);
  let g = parseInt(color.substr(3, 2), 16);
  let b = parseInt(color.substr(5, 2), 16);
  let bright = document.getElementById("brightness").value;
  let power = document.getElementById("powerBtn").checked ? 1 : 0;
  let alarm = document.getElementById("alarmTime").value;

  statusDiv.innerText = "⏳ Syncing...";
  statusDiv.style.color = "#f39c12";

  // API Call
  let url = `http://${ip}/api/update?r=${r}&g=${g}&b=${b}&bright=${bright}&state=${power}&alarm=${alarm}`;

  fetch(url)
    .then((response) => {
      if (response.ok) {
        statusDiv.innerText = "✅ Synced Successfully!";
        statusDiv.style.color = "#2ecc71";

        // বাটন এনিমেশন
        let btn = document.getElementById("syncBtn");
        btn.innerText = "✨ Synced!";
        setTimeout(() => {
          statusDiv.innerText = "";
          btn.innerText = "✨ Sync Clock";
        }, 2500);
      }
    })
    .catch((error) => {
      statusDiv.innerText = "❌ Connection Failed! Check IP & Network.";
      statusDiv.style.color = "#e74c3c";
      console.error("Error:", error);
    });
}

// পেজ লোড হওয়ার সাথে সাথে UI আপডেট করে রাখা
window.onload = updateUI;
