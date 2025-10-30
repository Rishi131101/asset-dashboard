import React, { useEffect, useState } from "react";
import axios from "axios";
import AssetModal from "./AssetModal";
import "./AssetTable.css";

function AssetTable() {
  const [assets, setAssets] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    axios
      .post(
        "http://mailpointapi.chenduratechnology.com/api/Asset/GetAssetList",
        {
          AssetKey: 0,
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
        if (res.data && Array.isArray(res.data.data)) {
          setAssets(res.data.data);
        } else {
          console.error("Unexpected data format:", res.data);
          setAssets([]);
        }
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  const filtered = assets.filter(
    (a) =>
      a.AssetName?.toLowerCase().includes(search.toLowerCase()) ||
      a.AssetCode?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="table-container">
      <input
        className="search-box"
        placeholder="Search by Asset Name or Code"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Asset ID</th>
            <th>Asset Name</th>
            <th>Category</th>
            <th>Status</th>
            <th>Created Date</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((asset) => (
              <tr key={asset.AssetKey} onClick={() => setSelected(asset)}>
                <td>{asset.AssetKey}</td>
                <td>{asset.AssetName}</td>
                <td>{asset.CategoryName || "-"}</td>
                <td>{asset.StatusName || "-"}</td>
                <td>{asset.CreatedOn || "-"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {selected && (
        <AssetModal asset={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export default AssetTable;










