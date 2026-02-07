export default function AnnouncementBar({ announcements }: any) {
  if (!announcements || announcements.length === 0) return null;

  return (
    <div className="announcement-bar">
      {announcements.map((a: any) => (
        <p key={a.id}>{a.message}</p>
      ))}
    </div>
  );
}
