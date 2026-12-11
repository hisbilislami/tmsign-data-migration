import { MCitySchema } from "#database/schema";

export default class MCity extends MCitySchema {
  static table = "m_cities";

  static async getAll() {
    return this.query()
      .where({
        active: true,
      })
      .orderBy("id", "asc");
  }
}
