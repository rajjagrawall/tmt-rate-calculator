function formatMoney(value) {
  return "₹ " + Number(value).toFixed(2);
}

function showTab(tabId) {
  const basicTab = document.getElementById("basicTab");
  const finalTab = document.getElementById("finalTab");
  const basicBtn = document.getElementById("tabBasicBtn");
  const finalBtn = document.getElementById("tabFinalBtn");

  basicTab.classList.remove("active-tab");
  finalTab.classList.remove("active-tab");
  basicBtn.classList.remove("active");
  finalBtn.classList.remove("active");

  if (tabId === "basicTab") {
    basicTab.classList.add("active-tab");
    basicBtn.classList.add("active");
  } else {
    finalTab.classList.add("active-tab");
    finalBtn.classList.add("active");
  }
}

function calculateFinalRate() {
  let basic = parseFloat(document.getElementById("basic").value) || 0;
  let conversion = parseFloat(document.getElementById("conversion").value) || 0;
  let cd = parseFloat(document.getElementById("cd").value) || 0;
  let transport = parseFloat(document.getElementById("transport").value) || 0;
  let labour = parseFloat(document.getElementById("labour").value) || 0;
  let gst = parseFloat(document.getElementById("gst").value) || 0;

  let cdAmount = (basic + conversion) * cd / 100;
  let netBeforeGST = basic + conversion - cdAmount + transport + labour;
  let gstAmount = netBeforeGST * gst / 100;
  let finalRate = netBeforeGST + gstAmount;

  document.getElementById("cdAmount").innerText = formatMoney(cdAmount);
  document.getElementById("netBeforeGST").innerText = formatMoney(netBeforeGST);
  document.getElementById("gstAmount").innerText = formatMoney(gstAmount);
  document.getElementById("finalRate").innerText = formatMoney(finalRate);
}

function calculateBasicRate() {
  let finalRateInput = parseFloat(document.getElementById("finalInput").value) || 0;
  let conversion = parseFloat(document.getElementById("conversion2").value) || 0;
  let cd = parseFloat(document.getElementById("cd2").value) || 0;
  let transport = parseFloat(document.getElementById("transport2").value) || 0;
  let labour = parseFloat(document.getElementById("labour2").value) || 0;
  let gst = parseFloat(document.getElementById("gst2").value) || 0;

  let netBeforeGST = finalRateInput / (1 + gst / 100);
  let valueAfterCharges = netBeforeGST - transport - labour;
  let totalBeforeCD = valueAfterCharges / (1 - cd / 100);
  let basicRate = totalBeforeCD - conversion;

  let cdAmount = totalBeforeCD * cd / 100;
  let gstAmount = finalRateInput - netBeforeGST;

  document.getElementById("cdAmount2").innerText = formatMoney(cdAmount);
  document.getElementById("netBeforeGST2").innerText = formatMoney(netBeforeGST);
  document.getElementById("gstAmount2").innerText = formatMoney(gstAmount);
  document.getElementById("basicRateResult").innerText = formatMoney(basicRate);
}

function clearFields() {
  const ids = [
    "basic", "conversion", "cd", "transport", "labour", "gst",
    "finalInput", "conversion2", "cd2", "transport2", "labour2", "gst2"
  ];

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  const resultIds = [
    "cdAmount", "netBeforeGST", "gstAmount", "finalRate",
    "cdAmount2", "netBeforeGST2", "gstAmount2", "basicRateResult"
  ];

  resultIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerText = "₹ 0.00";
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js")
      .then(function () {
        console.log("Service Worker Registered");
      });
  });
}