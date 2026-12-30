import { AiController } from "./ai.controller.js";
import { Module } from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { StudentsModule } from "./students/students.module.js";

@Module({
  imports: [StudentsModule],
  controllers: [AppController, AiController],
})
export class AppModule {}
