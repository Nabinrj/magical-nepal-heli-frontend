import { Search } from "lucide-react";
import { activities, destinations } from "@/data/gw";

export default function TripSearch() {
  return (
    <div className="trip-search">
      <form action="/packages" method="get">
        <div className="trip-search-field">
          <label htmlFor="ts-destination">Destination</label>
          <select id="ts-destination" name="destination" defaultValue="">
            <option value="">Any destination</option>
            {destinations.map((destination) => (
              <option key={destination.slug} value={destination.slug}>{destination.name}</option>
            ))}
          </select>
        </div>
        <div className="trip-search-field">
          <label htmlFor="ts-activity">Activity</label>
          <select id="ts-activity" name="activity" defaultValue="">
            <option value="">Any activity</option>
            {activities.map((activity) => (
              <option key={activity.slug} value={activity.slug}>{activity.title}</option>
            ))}
          </select>
        </div>
        <div className="trip-search-field">
          <label htmlFor="ts-duration">Duration</label>
          <select id="ts-duration" name="duration" defaultValue="">
            <option value="">Any length</option>
            <option value="1-5">1–5 days</option>
            <option value="6-10">6–10 days</option>
            <option value="11-15">11–15 days</option>
            <option value="16+">16+ days</option>
          </select>
        </div>
        <button type="submit">
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <Search size={15} /> Find trips
          </span>
        </button>
      </form>
    </div>
  );
}
