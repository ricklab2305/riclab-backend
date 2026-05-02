import { Content } from "../models/Content.js";

const normalizeGoogleReview = (review) => ({
  id: review.time?.toString() || review.author_name,
  name: review.author_name || "Google Reviewer",
  role: review.relative_time_description || "Google review",
  message: review.text || "",
  rating: Number(review.rating || 5),
  profilePhotoUrl: review.profile_photo_url || "",
  source: "Google"
});

export const getGoogleReviews = async (req, res) => {
  const content = await Content.findOne({ key: "homepage" });
  const reviewSettings = content?.data?.reviewSettings || {};
  const googleReviewUrl = reviewSettings.googleReviewUrl || "";
  const googlePlaceId = reviewSettings.googlePlaceId || process.env.GOOGLE_PLACE_ID || "";
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || "";

  if (!googlePlaceId || !apiKey) {
    return res.json({
      reviews: [],
      googleReviewUrl,
      setupRequired: true,
      message: "Add GOOGLE_PLACES_API_KEY and a Google Place ID to show live Google reviews."
    });
  }

  const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  url.searchParams.set("place_id", googlePlaceId);
  url.searchParams.set("fields", "name,rating,user_ratings_total,reviews,url");
  url.searchParams.set("key", apiKey);

  const response = await fetch(url);
  const payload = await response.json();

  if (payload.status !== "OK") {
    return res.status(502).json({
      reviews: [],
      googleReviewUrl,
      setupRequired: false,
      message: payload.error_message || `Google Places API returned ${payload.status}`
    });
  }

  res.json({
    businessName: payload.result?.name || "RICLAB",
    rating: payload.result?.rating || null,
    totalReviews: payload.result?.user_ratings_total || null,
    googleReviewUrl: googleReviewUrl || payload.result?.url || "",
    reviews: (payload.result?.reviews || []).map(normalizeGoogleReview)
  });
};
