import { MDistrictSchema } from "#database/schema";

export default class MDistrict extends MDistrictSchema {
  static table = "m_district";

  static async getAll() {
    return this.query()
      .where({
        active: true,
      })
      .orderBy("id", "asc");
  }
}
