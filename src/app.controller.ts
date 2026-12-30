import { Controller, Get, Header } from "@nestjs/common";
import { readFileSync } from "node:fs";
import { join } from "node:path";

@Controller()
export class AppController {
  @Get()
  @Header("Content-Type", "text/html; charset=utf-8")
  home() {
    return readFileSync(join(process.cwd(), "public", "index.html"), "utf8");
  }
  @Get("config.js")
  @Header("Content-Type", "application/javascript")
  config() {
    return 'window.API_URL=""';
  }
  @Get("logic.js")
  @Header("Content-Type", "application/javascript")
  logic() {
    return readFileSync(join(process.cwd(), "public", "logic.js"), "utf8");
  }
}
