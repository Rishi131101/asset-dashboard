import React from "react";
import "./AssetModal.css";

function AssetModal({ asset, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Asset Details</h3>
        <p><b>Asset Name:</b> {asset.AssetName}</p>
        <p><b>Category:</b> {asset.CategoryName || "-"}</p>
        <p><b>Status:</b> {asset.StatusName || "-"}</p>
        <p><b>Created Date:</b> {asset.CreatedOn || "-"}</p>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default AssetModal;


