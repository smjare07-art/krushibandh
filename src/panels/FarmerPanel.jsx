import React from "react";
import { db } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";

export default function FarmerPanel() {
  
  const addTestCrop = async () => {
    try {
      await addDoc(collection(db, "crops"), {
        name: "Pomegranate",
        qty: 100,
        farmer: "Shubham",
        createdAt: new Date(),
      });
      alert("Crop Added");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="animate__animated animate__zoomIn">
      <h1>Farmer Panel</h1>
      <button onClick={addTestCrop}>
        Add Test Crop
      </button>
    </div>
  );
}
