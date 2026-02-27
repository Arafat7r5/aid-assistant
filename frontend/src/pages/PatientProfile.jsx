import React, { useEffect, useState } from "react";
import { getMyProfile } from "../services/api";

const PatientProfile = () => {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getMyProfile();
        setProfile(res.data);
      } catch (error) {
        alert("Failed to load profile");
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl mb-4">My Profile</h2>
      <p>Name: {profile.name}</p>
      <p>Phone: {profile.phone}</p>
    </div>
  );
};

export default PatientProfile;
