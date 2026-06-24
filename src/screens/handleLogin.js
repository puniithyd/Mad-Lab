const handleLogin = async () => {
  if (!email.trim() || !password.trim()) {
    alert("Please enter email and password");
    return;
  }

  try {
    try {
      await account.deleteSession("current");
    } catch (e) {}

    await account.createEmailPasswordSession(
      email.trim().toLowerCase(),
      password
    );

    const currentUser = await account.get();

    if (isDonor) {
      const donorData = await databases.listDocuments(
        DATABASE_ID,
        DONORS_COLLECTION_ID,
        [Query.equal("userId", currentUser.$id)]
      );

      if (donorData.documents.length === 0) {
        alert("Donor profile not found");
        return;
      }

      const donor = donorData.documents[0];

      donorProfile.name = donor.name;
      donorProfile.email = donor.email;
      donorProfile.phone = donor.phone;
      donorProfile.blood = donor.bloodgroup;

      navigation.replace("DonorTabs", {
        user: {
          name: donor.name,
          email: donor.email,
          phone: donor.phone,
          blood: donor.bloodgroup,
        },
      });

      return;
    }

    const hospitalData = await databases.listDocuments(
      DATABASE_ID,
      HOSPITAL_COLLECTION_ID,
      [Query.equal("userId", currentUser.$id)]
    );

    if (hospitalData.documents.length === 0) {
      alert("Hospital profile not found");
      return;
    }

    const hospital = hospitalData.documents[0];

    navigation.replace("HospitalTabs", {
      user: {
        hospitalName: hospital.hospitalName,
        email: hospital.email,
        kpmeId: hospital.kpmeId,
      },
    });
  } catch (error) {
    console.log("LOGIN ERROR:", error);
    alert(error.message);
  }
};