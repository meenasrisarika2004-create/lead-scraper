function getLeads() {
  const leads = [
    { name: "ABC Dental", email: "contact@abcdental.com", score: "High" },
    { name: "Smile Care", email: "info@smilecare.com", score: "Medium" }
  ];

  const list = document.getElementById("leads");
  list.innerHTML = "";

  leads.forEach(lead => {
    list.innerHTML += `<li>
      <strong>${lead.name}</strong><br>
      Email: ${lead.email}<br>
      Score: ${lead.score}
    </li>`;
  });
}
