import { useState, useEffect } from "react";
import GroupChat from "../components/GroupChat"; 

const GroupChatPage = () => {
  const [groupId, setGroupId] = useState(null);

  useEffect(() => {
    const selectedGroupId = "some-group-id"; 
    setGroupId(selectedGroupId);
  }, []);

  if (!groupId) {
    return <div>Chargement du groupe...</div>;
  }

  return (
    <div>
      <h1>Chat de groupe</h1>
      <GroupChat groupId={groupId} /> {/* Passer l'ID du groupe au composant */}
    </div>
  );
};

export default GroupChatPage;
