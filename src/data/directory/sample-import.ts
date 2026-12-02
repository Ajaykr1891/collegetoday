import { csvCell } from "@/lib/csv";
import { templateHeaders } from "./import-fields";

// A tiny DEMO CSV so the import wizard can be tried without a file. Every name is fictional ("Sample ...").
// It deliberately contains each situation the checker must handle: a good row, a duplicate of an existing
// record, a possible separate campus, a repeated row, and rows with errors.
// The source address is example.org, a reserved address that never points to a real website.
const SRC = "https://example.org/demo-list";

//            name, campus, type, ownership, aishe, state, city, district, address, pin, website, affiliation, courses, recognition, source, lastVerified, status, phone, email
const rows: string[][] = [
  ["Sample Riverside Institute of Technology", "", "College", "Private", "", "Bihar", "Gaya", "Gaya", "Station Road", "823001", "", "", "B.Tech|M.Tech", "", SRC, "", "Unverified", "", ""],
  ["Sample Noida Institute of Engineering", "", "College", "Private", "", "Uttar Pradesh", "Noida", "Gautam Buddh Nagar", "", "", "", "", "B.Tech", "", SRC, "", "", "", ""],
  ["Sample Ganga Valley Institute of Technology", "Gaya campus", "College", "Private", "", "Bihar", "Gaya", "Gaya", "", "", "", "", "B.Tech", "", SRC, "", "Unverified", "", ""],
  ["Sample Kaveri Pharmacy College", "", "College", "Private", "", "Karnataka", "Mysuru", "Mysuru", "", "", "", "", "B.Pharm", "", SRC, "", "Unverified", "", ""],
  ["Sample Kaveri Pharmacy College", "", "College", "Private", "", "Karnataka", "Mysuru", "Mysuru", "", "", "", "", "B.Pharm", "", SRC, "", "Unverified", "", ""],
  ["Sample Sunrise Law College", "", "College", "Private", "", "", "Ranchi", "Ranchi", "", "", "", "", "LLB", "", SRC, "", "Unverified", "", ""],
  ["Sample Eastern Hotel Institute", "", "Institute", "Private", "", "Odisha", "Cuttack", "Cuttack", "", "", "", "", "BHMCT", "", SRC, "", "Verified", "", ""],
  ["Sample Malwa Private University", "", "University", "Private", "", "Madhya Pradesh", "", "Indore", "", "", "", "", "MBA|BBA", "", SRC, "", "Unverified", "", ""],
];

export const sampleImportCsv = [templateHeaders, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
