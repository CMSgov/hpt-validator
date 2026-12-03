import * as fs from "fs";
import * as path from "path";

export function createFixtureStream(fixture: string) {
  return fs.createReadStream(
    new URL(path.join("..", "fixtures", fixture), import.meta.url),
    {
      encoding: "utf-8",
      highWaterMark: 1024,
    }
  );
}

export function createFixtureBufferStream(fixture: string) {
  return fs.createReadStream(
    new URL(path.join("..", "fixtures", fixture), import.meta.url),
    {
      highWaterMark: 1024,
    }
  );
}

export class BrokenFile extends File {
  stream() {
    return new ReadableStream({
      pull(controller) {
        controller.error(new Error("file read failed!"));
      },
    });
  }
}
