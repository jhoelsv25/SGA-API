import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { JwtAuthGuard, MenuAccessGuard, RolesGuard } from "./common/guards";
import { PermisosModule } from "./common/permisos/permisos.module";
import { RolMenusService } from "./common/services/rol-menus.service";
import { CoreModule } from "./core";
import { FeaturesModule } from "./features/features.module";

@Module({
  imports: [
    PermisosModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CoreModule,
    FeaturesModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    RolMenusService,
    {
      provide: APP_GUARD,
      useClass: MenuAccessGuard,
    },
  ],
})
export class AppModule {}
