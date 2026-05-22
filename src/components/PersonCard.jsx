import { UserRound } from "lucide-react";
import { brand } from "../data/constants";

/**
 * PersonCard — shows a person with optional real photo.
 *
 * Props:
 *   name   {string}       — person's full name
 *   role   {string}       — designation / role
 *   image  {string|null}  — path like "/images/aflish/person.jpg" or null for icon avatar
 */
export default function PersonCard({ name, role, image }) {
  return (
    <article className="person-card">
      <div className={`person-avatar ${image ? "person-avatar--photo" : ""}`}>
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <UserRound size={38} />
        )}
      </div>
      <h3>{name}</h3>
      <p>{role}</p>
      <span>{brand.name}</span>
    </article>
  );
}
