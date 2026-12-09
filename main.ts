import { writeFileSync } from "node:fs";

const text = `Sell AI booking + review replies to local clinics and salons.
Day 1: agent researches 200 nearby businesses with unanswered Google reviews and no online booking, then builds 20 personalized demo pages: booking link, review-reply drafts, missed-call text-back script.
Days 2-3: agent writes tailored outreach; you send 100/day by email/DM and visit the top 20. Expect ~166 no-reply, 22 no, 12 demos; close 4.
Offer: $250 setup, live in 48 hours. $125 deposit by Zelle/Wise (lands same day, no platform fee), $125 on launch. 4 clients x $250 = $1,000.
Days 4-6: agent builds each booking page/form, loads FAQs and prices, drafts review replies for owner approval. Collect each balance as it goes live.
Day 7: hand over logins, give 30-min training, ask for referrals.
Start cost: $0 (free hosting/Calendly/Google profile). First action today: list 200 businesses, build demo #1.`;

const outputDir = process.env.OUTPUT_DIR || "/output";
writeFileSync(outputDir + "/entry.txt", text);
