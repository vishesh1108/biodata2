// Sample profiles matching the requirements in Sample Biodata Set.pdf
// Updated to include Name as the first field inside the Personal Details section

export const sampleProfiles = {
  sample_01_normal: {
    name: "Ananya Kumari",
    subtitle: "Personal & Family Details",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=380",
    sections: [
      {
        id: "basic",
        title: "Personal Details",
        fields: [
          { key: "Name", value: "Ananya Kumari" },
          { key: "Date of Birth", value: "14 May 2000" },
          { key: "Age", value: "26 Years" },
          { key: "Height", value: "5'4\"" },
          { key: "Complexion", value: "Fair" },
          { key: "Rashi", value: "Kanya" },
          { key: "Gotra", value: "Bharadwaj" },
          { key: "Education", value: "B.Tech in Computer Science" },
          { key: "Profession", value: "Software Engineer at TechCorp" }
        ]
      },
      {
        id: "family",
        title: "Family Details",
        fields: [
          { key: "Father's Name", value: "Rajesh Kumar" },
          { key: "Father's Profession", value: "Business Owner (Retail)" },
          { key: "Mother's Name", value: "Sunita Devi" },
          { key: "Mother's Profession", value: "Homemaker" },
          { key: "Brothers", value: "1 Younger Brother (Studying)" },
          { key: "Sisters", value: "1 Elder Sister (Married)" }
        ]
      },
      {
        id: "contact",
        title: "Contact Details",
        fields: [
          { key: "Address", value: "Patna, Bihar" },
          { key: "Phone", value: "9876543210" },
          { key: "Email", value: "ananya.kumar@example.com" }
        ]
      },
      {
        id: "custom",
        title: "Additional Information",
        fields: [
          { key: "Native Place", value: "Nalanda, Bihar" }
        ]
      }
    ]
  },
  sample_02_long_content: {
    name: "Shivani Priyadarshini Kumari",
    subtitle: "Detailed Matrimonial Biodata",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=380",
    sections: [
      {
        id: "basic",
        title: "Personal & Academic Background",
        fields: [
          { key: "Name", value: "Shivani Priyadarshini Kumari" },
          { key: "Date of Birth", value: "2 January 1998" },
          { key: "Age", value: "28 Years" },
          { key: "Height", value: "5'6\"" },
          { key: "Complexion", value: "Wheatish" },
          { key: "Rashi", value: "Vrishchik" },
          { key: "Gotra", value: "Kashyap" },
          { key: "Education", value: "Bachelor of Technology in Computer Science and Engineering from National Institute of Technology" },
          { key: "Profession", value: "Senior Software Development Engineer working in Financial Technology Sector, Bangalore (CTC: 24 LPA)" }
        ]
      },
      {
        id: "family",
        title: "Detailed Family Background",
        fields: [
          { key: "Father's Name", value: "Sanjay Kumar Singh" },
          { key: "Father's Profession", value: "Retired Government Class-I Gazetted Officer (Irrigation Dept)" },
          { key: "Mother's Name", value: "Asha Devi" },
          { key: "Mother's Profession", value: "Senior Secondary School Teacher (Mathematics)" },
          { key: "Brothers", value: "2 Brothers (Elder: SDE at Amazon, Younger: Pursuing MBA)" },
          { key: "Sisters", value: "2 Sisters (Both Elder and happily married to well-placed professionals)" }
        ]
      },
      {
        id: "contact",
        title: "Contact & Permanent Address",
        fields: [
          { key: "Address", value: "Near Hanuman Mandir, Ward Number 12, Mithapur Area, Patna, Bihar - 800001" },
          { key: "Phone", value: "+91 98765 43210 / +91 612 234567" },
          { key: "Email", value: "shivani.priyadarshini@example.com" }
        ]
      },
      {
        id: "custom",
        title: "Lifestyle & Beliefs",
        fields: [
          { key: "Religion", value: "Hinduism" },
          { key: "Food Preference", value: "Pure Vegetarian (No Onion/Garlic preferred)" }
        ]
      }
    ]
  },
  sample_03_no_photo: {
    name: "Pooja Kumari",
    subtitle: "Matrimonial Biodata",
    photo: "", // No photo
    sections: [
      {
        id: "basic",
        title: "Personal Details",
        fields: [
          { key: "Name", value: "Pooja Kumari" },
          { key: "Date of Birth", value: "8 August 1999" },
          { key: "Age", value: "27 Years" },
          { key: "Height", value: "5'2\"" },
          { key: "Complexion", value: "Fair" },
          { key: "Rashi", value: "Mithun" },
          { key: "Gotra", value: "Kaushik" },
          { key: "Education", value: "MBA in Finance" },
          { key: "Profession", value: "Assistant Teacher at Private High School" }
        ]
      },
      {
        id: "family",
        title: "Family Profiles",
        fields: [
          { key: "Father's Name", value: "Ajit Kumar" },
          { key: "Father's Profession", value: "Farmer (Agriculturalist)" },
          { key: "Mother's Name", value: "Kiran Devi" },
          { key: "Mother's Profession", value: "Homemaker" },
          { key: "Brothers", value: "1 Younger Brother (Managing Farm)" },
          { key: "Sisters", value: "None" }
        ]
      },
      {
        id: "contact",
        title: "Address & Mobile",
        fields: [
          { key: "Address", value: "Gaya, Bihar" },
          { key: "Phone", value: "9876543210" },
          { key: "Email", value: "pooja@example.com" }
        ]
      }
    ]
  },
  sample_04_many_custom_fields: {
    name: "Ritika Sinha",
    subtitle: "Personal Profile",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=380",
    sections: [
      {
        id: "basic",
        title: "General Information",
        fields: [
          { key: "Name", value: "Ritika Sinha" },
          { key: "Date of Birth", value: "10 October 1997" },
          { key: "Age", value: "29 Years" },
          { key: "Height", value: "5'5\"" },
          { key: "Complexion", value: "Fair" },
          { key: "Rashi", value: "Tula" },
          { key: "Gotra", value: "Vashishtha" },
          { key: "Education", value: "BCA (Bachelor of Computer Applications)" },
          { key: "Profession", value: "Private Employee (Operations Analyst)" }
        ]
      },
      {
        id: "custom",
        title: "Social & Cultural Details",
        fields: [
          { key: "Religion", value: "Hindu" },
          { key: "Caste", value: "Bhumihar" },
          { key: "Manglik", value: "No" },
          { key: "Blood Group", value: "B+" },
          { key: "Hobbies", value: "Classical Music, Sketching, Gardening" },
          { key: "Native Place", value: "Muzaffarpur, Bihar" }
        ]
      },
      {
        id: "family",
        title: "Family Details",
        fields: [
          { key: "Father Name", value: "Mukesh Kumar" },
          { key: "Father Profession", value: "Business Owner (Logistics)" },
          { key: "Mother Name", value: "Rekha Devi" },
          { key: "Mother Profession", value: "Homemaker" },
          { key: "Brothers", value: "2 Elder Brothers (1 SDE, 1 Bank Manager)" },
          { key: "Sisters", value: "2 Sisters (Both Married)" }
        ]
      },
      {
        id: "contact",
        title: "Contact Details",
        fields: [
          { key: "Address", value: "Muzaffarpur, Bihar" },
          { key: "Phone", value: "9876543210" },
          { key: "Email", value: "ritika@example.com" }
        ]
      }
    ]
  },
  sample_05_hindi: {
    name: "आरती कुमारी",
    subtitle: "विवाह हेतु बायोडाटा",
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=300&h=380",
    sections: [
      {
        id: "basic",
        title: "व्यक्तिगत विवरण",
        fields: [
          { key: "नाम", value: "आरती कुमारी" },
          { key: "जन्म तिथि", value: "१२ जून २००१" },
          { key: "आयु", value: "२५ वर्ष" },
          { key: "ऊंचाई", value: "५ फुट ३ इंच" },
          { key: "रंग", value: "गोरा" },
          { key: "राशि", value: "मेष" },
          { key: "गोत्र", value: "शांडिल्य" },
          { key: "शिक्षा", value: "बी एड (B.Ed)" },
          { key: "व्यवसाय", value: "शिक्षिका (प्राइवेट स्कूल)" }
        ]
      },
      {
        id: "family",
        title: "पारिवारिक विवरण",
        fields: [
          { key: "पिता का नाम", value: "अशोक कुमार" },
          { key: "पिता का व्यवसाय", value: "व्यवसाय (कपड़ा व्यापारी)" },
          { key: "माता का नाम", value: "सीमा देवी" },
          { key: "माता का व्यवसाय", value: "गृहणी" },
          { key: "भाई", value: "१ छोटा भाई (पढ़ाई कर रहा है)" },
          { key: "बहनें", value: "२ बहनें (१ विवाहित, १ अविवाहित)" }
        ]
      },
      {
        id: "contact",
        title: "संपर्क सूत्र",
        fields: [
          { key: "पता", value: "पटना, बिहार" },
          { key: "मोबाइल नंबर", value: "9876543210" },
          { key: "ईमेल आईडी", value: "aarti@example.com" }
        ]
      }
    ]
  }
};
