import React, { useEffect, useState } from "react";
import axios from "axios";
import "./SummaryCards.css";

function SummaryCards() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    axios
      .post(
        "http://mailpointapi.chenduratechnology.com/api/Asset/GetAssetDataDashboard",
        {
          CompanyKey: "0",
          CityKey: 0,
          SiteKey: 0,
          CreatedUserKey: 1022,
          CreatedBy: "Vigramraj",
        },
        {
          headers: {
            TokenVal: "JOKvcOEV3kgVtNryyByRRo++k4Bkixts",
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        if (res.data && Array.isArray(res.data.Result)) {
          const merged = res.data.Result.flat();
          const totals = merged.find((item) => item.TotalAssets !== undefined);
          if (totals) setSummary(totals);
        }
      })
      .catch((err) => console.error("Dashboard API Error:", err));
  }, []);

  if (!summary) return <p>Loading summary...</p>;

  return (
    <div className="summary-container">
      <div className="card total">
        <h3>Total Assets</h3>
        <p>{summary.TotalAssets}</p>
      </div>
      <div className="card active">
        <h3>Active Assets</h3>
        <p>{summary.ActiveAssets}</p>
      </div>
      <div className="card inactive">
        <h3>Inactive Assets</h3>
        <p>{summary.InActiveAssets}</p>
      </div>
    </div>
  );
}

export default SummaryCards;







