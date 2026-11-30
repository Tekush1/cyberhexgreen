// CyberHx CTF community, in numbers: aggregated once from the registration exports of past CyberHx CTFs
// (Unstop exports 1683151 and 1698744, Oct 2026, the international team sheet, the subscriber and user lists).
// hackers = 7,518 unique emails + 808 teammates listed by handle on the international sheet. Only counts are kept here:
// no names, emails or phone numbers. Shown in "Where the hackers are" on the referral leaderboard, with live
// Beyond the Earth registrations added on top.
export const COMMUNITY = {"hackers": 8326, "emails": 7518, "teams": 4275, "colleges": 1612, "countries": 90};

/** Colleges with at least 15 players (unique by email; campuses of one university counted together). */
export const COMMUNITY_COLLEGES: { name: string; country: string; hackers: number; teams: number }[] = [
 {
  "name": "National Forensic Sciences University",
  "country": "IN",
  "hackers": 126,
  "teams": 64
 },
 {
  "name": "M. Kumarasamy College of Engineering",
  "country": "IN",
  "hackers": 123,
  "teams": 62
 },
 {
  "name": "Sri Eshwar College of Engineering",
  "country": "IN",
  "hackers": 81,
  "teams": 30
 },
 {
  "name": "Chennai Institute of Technology",
  "country": "IN",
  "hackers": 65,
  "teams": 37
 },
 {
  "name": "GLA University",
  "country": "IN",
  "hackers": 54,
  "teams": 32
 },
 {
  "name": "Sri Shakthi Institute of Engineering and Technology",
  "country": "IN",
  "hackers": 49,
  "teams": 18
 },
 {
  "name": "SRM Institute of Science and Technology",
  "country": "IN",
  "hackers": 45,
  "teams": 35
 },
 {
  "name": "Rashtriya Raksha University",
  "country": "IN",
  "hackers": 41,
  "teams": 25
 },
 {
  "name": "SNS College of Technology",
  "country": "IN",
  "hackers": 38,
  "teams": 26
 },
 {
  "name": "Sanjivani College of Engineering",
  "country": "IN",
  "hackers": 38,
  "teams": 17
 },
 {
  "name": "St. Joseph's College of Engineering",
  "country": "IN",
  "hackers": 38,
  "teams": 19
 },
 {
  "name": "SNS College of Pharmacy and Health Sciences",
  "country": "IN",
  "hackers": 37,
  "teams": 12
 },
 {
  "name": "Parul University",
  "country": "IN",
  "hackers": 36,
  "teams": 25
 },
 {
  "name": "St. Vincent Pallotti College of Engineering and Technology",
  "country": "IN",
  "hackers": 34,
  "teams": 17
 },
 {
  "name": "Shah and Anchor Kutchhi Engineering College",
  "country": "IN",
  "hackers": 31,
  "teams": 11
 },
 {
  "name": "Lovely Professional University",
  "country": "IN",
  "hackers": 29,
  "teams": 23
 },
 {
  "name": "Vignan's Institute of Information Technology",
  "country": "IN",
  "hackers": 27,
  "teams": 14
 },
 {
  "name": "Sri Krishna College of Engineering and Technology",
  "country": "IN",
  "hackers": 26,
  "teams": 14
 },
 {
  "name": "Vellore Institute of Technology, Vellore",
  "country": "IN",
  "hackers": 25,
  "teams": 16
 },
 {
  "name": "SIES Graduate School of Technology",
  "country": "IN",
  "hackers": 25,
  "teams": 11
 },
 {
  "name": "Vishwakarma Institute of Technology",
  "country": "IN",
  "hackers": 24,
  "teams": 17
 },
 {
  "name": "Amrita Vishwa Vidyapeetham, Chennai",
  "country": "IN",
  "hackers": 24,
  "teams": 11
 },
 {
  "name": "KIET Group of Institutions",
  "country": "IN",
  "hackers": 24,
  "teams": 16
 },
 {
  "name": "Chandigarh University",
  "country": "IN",
  "hackers": 23,
  "teams": 15
 },
 {
  "name": "Vellore Institute of Technology, Chennai",
  "country": "IN",
  "hackers": 23,
  "teams": 19
 },
 {
  "name": "Thakur College of Engineering and Technology",
  "country": "IN",
  "hackers": 23,
  "teams": 12
 },
 {
  "name": "BMS Institute of Technology and Management",
  "country": "IN",
  "hackers": 23,
  "teams": 13
 },
 {
  "name": "Geethanjali College of Engineering and Technology",
  "country": "IN",
  "hackers": 22,
  "teams": 15
 },
 {
  "name": "ABES Engineering College",
  "country": "IN",
  "hackers": 22,
  "teams": 11
 },
 {
  "name": "VIT Bhopal University",
  "country": "IN",
  "hackers": 22,
  "teams": 15
 }
];

/** Every country with players: international team sheet (leader + teammates) plus Unstop players by location (India when not given). */
export const COMMUNITY_COUNTRIES: { code: string; name: string; players: number }[] = [{"code": "IN", "name": "India", "players": 6228}, {"code": "VN", "name": "Vietnam", "players": 84}, {"code": "ID", "name": "Indonesia", "players": 68}, {"code": "PK", "name": "Pakistan", "players": 53}, {"code": "CN", "name": "China", "players": 44}, {"code": "EG", "name": "Egypt", "players": 41}, {"code": "US", "name": "United States", "players": 41}, {"code": "KR", "name": "South Korea", "players": 40}, {"code": "BD", "name": "Bangladesh", "players": 36}, {"code": "NP", "name": "Nepal", "players": 30}, {"code": "JO", "name": "Jordan", "players": 29}, {"code": "AU", "name": "Australia", "players": 21}, {"code": "FR", "name": "France", "players": 19}, {"code": "TN", "name": "Tunisia", "players": 19}, {"code": "SA", "name": "Saudi Arabia", "players": 18}, {"code": "BJ", "name": "Benin", "players": 18}, {"code": "BY", "name": "Belarus", "players": 17}, {"code": "TR", "name": "Turkey", "players": 17}, {"code": "MA", "name": "Morocco", "players": 16}, {"code": "KH", "name": "Cambodia", "players": 14}, {"code": "RU", "name": "Russia", "players": 14}, {"code": "PH", "name": "Philippines", "players": 14}, {"code": "KG", "name": "Kyrgyzstan", "players": 14}, {"code": "PL", "name": "Poland", "players": 13}, {"code": "MY", "name": "Malaysia", "players": 12}, {"code": "KZ", "name": "Kazakhstan", "players": 11}, {"code": "UA", "name": "Ukraine", "players": 11}, {"code": "NG", "name": "Nigeria", "players": 10}, {"code": "BR", "name": "Brazil", "players": 9}, {"code": "KE", "name": "Kenya", "players": 8}, {"code": "TH", "name": "Thailand", "players": 8}, {"code": "MX", "name": "Mexico", "players": 8}, {"code": "ZA", "name": "South Africa", "players": 7}, {"code": "DZ", "name": "Algeria", "players": 7}, {"code": "IE", "name": "Ireland", "players": 7}, {"code": "TG", "name": "Togo", "players": 7}, {"code": "AL", "name": "Albania", "players": 7}, {"code": "CA", "name": "Canada", "players": 6}, {"code": "RO", "name": "Romania", "players": 6}, {"code": "UZ", "name": "Uzbekistan", "players": 6}, {"code": "AF", "name": "Afghanistan", "players": 5}, {"code": "AE", "name": "United Arab Emirates", "players": 5}, {"code": "ES", "name": "Spain", "players": 5}, {"code": "LS", "name": "Lesotho", "players": 5}, {"code": "SG", "name": "Singapore", "players": 4}, {"code": "LK", "name": "Sri Lanka", "players": 4}, {"code": "NO", "name": "Norway", "players": 4}, {"code": "SE", "name": "Sweden", "players": 4}, {"code": "HT", "name": "Haiti", "players": 4}, {"code": "GB", "name": "United Kingdom", "players": 4}, {"code": "ML", "name": "Mali", "players": 3}, {"code": "JP", "name": "Japan", "players": 3}, {"code": "AZ", "name": "Azerbaijan", "players": 3}, {"code": "GH", "name": "Ghana", "players": 3}, {"code": "TW", "name": "Taiwan", "players": 3}, {"code": "NL", "name": "Netherlands", "players": 3}, {"code": "IL", "name": "Israel", "players": 3}, {"code": "IT", "name": "Italy", "players": 3}, {"code": "BN", "name": "Brunei", "players": 3}, {"code": "IR", "name": "Iran", "players": 3}, {"code": "AO", "name": "Angola", "players": 3}, {"code": "OM", "name": "Oman", "players": 3}, {"code": "ET", "name": "Ethiopia", "players": 2}, {"code": "TT", "name": "Trinidad and Tobago", "players": 2}, {"code": "IQ", "name": "Iraq", "players": 2}, {"code": "DO", "name": "Dominican Republic", "players": 2}, {"code": "UG", "name": "Uganda", "players": 2}, {"code": "LT", "name": "Lithuania", "players": 2}, {"code": "LB", "name": "Lebanon", "players": 2}, {"code": "CI", "name": "Ivory Coast", "players": 2}, {"code": "VE", "name": "Venezuela", "players": 2}, {"code": "BA", "name": "Bosnia and Herzegovina", "players": 2}, {"code": "SD", "name": "Sudan", "players": 2}, {"code": "NZ", "name": "New Zealand", "players": 2}, {"code": "SK", "name": "Slovakia", "players": 2}, {"code": "AM", "name": "Armenia", "players": 2}, {"code": "IS", "name": "Iceland", "players": 2}, {"code": "BB", "name": "Barbados", "players": 1}, {"code": "PE", "name": "Peru", "players": 1}, {"code": "LY", "name": "Libya", "players": 1}, {"code": "TV", "name": "Tuvalu", "players": 1}, {"code": "KW", "name": "Kuwait", "players": 1}, {"code": "MK", "name": "North Macedonia", "players": 1}, {"code": "PS", "name": "Palestine", "players": 1}, {"code": "BO", "name": "Bolivia", "players": 1}, {"code": "MG", "name": "Madagascar", "players": 1}, {"code": "AT", "name": "Austria", "players": 1}, {"code": "EC", "name": "Ecuador", "players": 1}, {"code": "PA", "name": "Panama", "players": 1}, {"code": "CD", "name": "DR Congo", "players": 1}];
