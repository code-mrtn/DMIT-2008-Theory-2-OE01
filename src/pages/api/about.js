// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import profileData from "@/data/profile.json";

// GET /api/about responds with the "about" section of profile.json
export default function handler(req, res) {
  res.status(200).json(profileData.about);
}
