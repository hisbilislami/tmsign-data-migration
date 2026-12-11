/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from "#start/kernel";
import router from "@adonisjs/core/services/router";
import { controllers } from "#generated/controllers";
import db from "@adonisjs/lucid/services/db";
import DistrictsController from "#controllers/districts_controller";
import SubdistrictsController from "#controllers/subdistricts_controller";

router.get("/", () => {
  return { hello: "world" };
});

router
  .group(() => {
    router
      .group(() => {
        router.post("signup", [controllers.NewAccount, "store"]);
        router.post("login", [controllers.AccessTokens, "store"]);
      })
      .prefix("auth")
      .as("auth");

    router
      .group(() => {
        router.get("profile", [controllers.Profile, "show"]);
        router.post("logout", [controllers.AccessTokens, "destroy"]);
      })
      .prefix("account")
      .as("profile")
      .use(middleware.auth());
  })
  .prefix("/api/v1");

router.get("/test-db", async () => {
  const result = await db.rawQuery(
    "SELECT current_database() AS db, current_schema() AS schema, now() AS time",
  );
  const tables = await db.rawQuery(
    `SELECT table_name FROM information_schema.tables WHERE table_schema = current_schema()`,
  );

  return {
    connected: true,
    info: result.rows[0],
    tables: tables.rows.map((r: { table_name: string }) => r.table_name),
  };
});

router.get("/districts", [DistrictsController, "index"]);
router.get("/subdistricts", [SubdistrictsController, "index"]);
