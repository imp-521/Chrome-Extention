import { openDB } from "idb";

const getDB = () => {
  return openDB("PomodoroAudioDB", 1, {
    upgrade(db) {
      db.createObjectStore("audioFiles");
    },
  });
};

export const saveAudio = async (key: string, file: File) => {
  const db = await getDB();
  await db.put("audioFiles", file, key);
};

export const getAudio = async (key: string) => {
  const db = await getDB();
  return await db.get("audioFiles", key);
};

export const deleteAudio = async (key: string) => {
  const db = await getDB();
  await db.delete("audioFiles", key);
};