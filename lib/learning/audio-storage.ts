
import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

export type StoredAudio = {
  key: string;
  mimeType: string;
  sizeBytes: number;
};

export interface AudioStorage {
  save(input: {
    learnerId: string;
    sessionId: string;
    mimeType: string;
    bytes: Buffer;
  }): Promise<StoredAudio>;

  read(key: string): Promise<Buffer>;

  remove(key: string): Promise<void>;
}

const MAX_AUDIO_BYTES = 15 * 1024 * 1024;

const ALLOWED_AUDIO_TYPES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
  "audio/mpeg",
  "audio/wav",
]);

function audioDirectory(): string {
  return path.resolve(process.cwd(), "private-audio");
}

function validateKey(key: string): void {
  if (!/^[a-f0-9-]+\.audio$/.test(key)) {
    throw new Error("Invalid audio storage key.");
  }
}

export const localAudioStorage: AudioStorage = {
  async save({ mimeType, bytes }) {
    if (!ALLOWED_AUDIO_TYPES.has(mimeType)) {
      throw new Error("Unsupported audio format.");
    }

    if (bytes.length === 0 || bytes.length > MAX_AUDIO_BYTES) {
      throw new Error("Audio file size is invalid.");
    }

    const key = `${randomUUID()}.audio`;
    const directory = audioDirectory();

    await mkdir(directory, { recursive: true });

    await writeFile(path.join(directory, key), bytes, {
      flag: "wx",
      mode: 0o600,
    });

    return {
      key,
      mimeType,
      sizeBytes: bytes.length,
    };
  },

  async read(key) {
    validateKey(key);
    return readFile(path.join(audioDirectory(), key));
  },

  async remove(key) {
    validateKey(key);
    await rm(path.join(audioDirectory(), key), { force: true });
  },
};
