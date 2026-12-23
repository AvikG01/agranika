import Sponsor from "../Models/Sponsorship.js";
import Child from "../Models/Child.js";

export const createSponsor = async (req, res) => {
  try {
   
    const { firstName, lastName, phone, children, interval } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized! Please login." });
    }

    const sponsor = new Sponsor({
      firstName,
      lastName,
      email: req.user.email, 
      phone,
      children,
      interval,
      userId: req.user.id,    
    });

    await sponsor.save();

    res.status(201).json({
      message: "Sponsorship successful!",
      sponsor,
    });

  } catch (err) {
    console.log("Sponsor Create Error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getSponsorSummary = async (req, res) => {
  try {
    const totalChildren = (await Child.countDocuments()) || 20;
    const sponsorships = await Sponsor.find().select("children");
    const sponsoredChildrenCount = sponsorships.reduce(
      (sum, item) => sum + (Number(item.children) || 0),
      0
    );
    const remaining = Math.max(0, totalChildren - sponsoredChildrenCount);

    res.status(200).json({
      totalChildren,
      sponsoredChildrenCount,
      remaining,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
