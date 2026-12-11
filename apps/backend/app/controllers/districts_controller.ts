import MCity from "#models/m_city";
import MDistrict from "#models/m_district";
import MDistrictTransformer from "#transformers/m_district_transformer";
import app from "@adonisjs/core/services/app";
import type { HttpContext } from "@adonisjs/http-server";
import { readFile } from "node:fs/promises";

export default class DistrictsController {
  async index({ request, serialize, response }: HttpContext) {
    const filePath = app.makePath("../../data", "reference_districts.json");
    const rawData = await readFile(filePath, "utf-8");
    const data = JSON.parse(rawData);

    const tmCities = await MCity.getAll();
    const cityByCode = new Map(
      tmCities.map((city) => [String(city.code).trim(), city]),
    );

    const districtList = data.map(
      (d: { kota_kode: any; kecamatan_id: any; kecamatan_nama: string }) => {
        const matchedCity = cityByCode.get(String(d.kota_kode).trim());

        return {
          code: d.kecamatan_id,
          name: d.kecamatan_nama,
          cityId: Number(matchedCity?.id),
          active: true,
        };
      },
    );

    const nanItems = districtList
      .map((item: any, index: any) => ({ index, item }))
      .filter(({ item }) =>
        Object.values(item).some(
          (val) => typeof val === "number" && Number.isNaN(val),
        ),
      );

    console.log(`Found ${nanItems.length} items with NaN:`);
    console.dir(nanItems, { depth: null });

    const unmatchedCities = data.filter(
      (d: { kota_kode: string | number }) =>
        !cityByCode.has(String(d.kota_kode).trim()),
    );

    const insert = await MDistrict.createMany(districtList);

    // const data = await MDistrict.getAll();

    // return serialize(MDistrictTransformer.transform(data));
    return response.ok(insert);
  }
}
