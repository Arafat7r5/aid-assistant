import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getDoctorProfile,
  getDoctorPublic,
  getMyPrescriptionsFromDoctor,
} from "../services/api";
import PrescriptionList from "../components/PrescriptionList.jsx";

const DoctorProfile = () => {
  const { doctorId } = useParams();
  const [doctor, setDoctor] = useState({});
  const [publicPres, setPublicPres] = useState([]);
  const [myPres, setMyPres] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRes = await getDoctorProfile(doctorId);
        const pubRes = await getDoctorPublic(doctorId);
        const myRes = await getMyPrescriptionsFromDoctor(doctorId);
        setDoctor(docRes.data);
        setPublicPres(pubRes.data);
        setMyPres(myRes.data);
      } catch (error) {
        alert("Failed to load profile");
      }
    };
    fetchData();
  }, [doctorId]);

  return (
    <div className="p-4">
      <h2 className="text-2xl mb-2">{doctor.name}'s Profile</h2>
      <p className="mb-4">Phone: {doctor.phone}</p>
      <h3 className="text-xl mb-2">Public Prescriptions</h3>
      <PrescriptionList prescriptions={publicPres} />
      <h3 className="text-xl mt-4 mb-2">My Prescriptions from this Doctor</h3>
      <PrescriptionList prescriptions={myPres} />
    </div>
  );
};

export default DoctorProfile;
