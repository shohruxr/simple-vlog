import { lazy, useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import { getProfile } from "../api/profile";
import type { User } from "../types/user";
import type { Profile } from "../types/profileType";
import "./ProfilePage.css";

const Loader = lazy(() => import("../Navigation/Loader"));

type OutletContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
};
function ProfilePage() {
  const { username } = useParams();
  const { user } = useOutletContext<OutletContextType>();
  const [profile, setProfile] = useState<Profile | null>(null);
  const profileUsername = username || user?.username;
  useEffect(() => {
    if (!profileUsername) return;
    async function fetchProfile() {
      try {
        const data = await getProfile(profileUsername);
        setProfile(data);
      } catch (error) {
        alert(error);
      }
    }
    fetchProfile();
  }, [profileUsername]);
  if (!profile) {
    return <Loader/>
  }
  const myProfile = user?.username === profile.username;
  return (
    <div className="profile-page">
      <div className="profile-banner">
        <img
          src={profile.image ?? undefined}
          alt={profile.username}
          className="profile-avatar"
        />

        <h2>{profile.username}</h2>

        {profile.bio && <p>{profile.bio}</p>}

        {!myProfile && (
          <button className="follow-button">
            {profile.following ? "Unfollow" : "Follow"} {profile.username}
          </button>
        )}
      </div>
      <div className="profile-content">
        <div className="profile-tabs">
          <button> My Articles</button>
          <button>Favorited Articles</button>
        </div>
        <div className="profile-articles"></div>
      </div>
    </div>
  );
}
export default ProfilePage;
