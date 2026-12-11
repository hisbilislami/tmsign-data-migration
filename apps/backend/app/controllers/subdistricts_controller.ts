import MCity from "#models/m_city";
import MDistrict from "#models/m_district";
import MSubdistrict from "#models/m_subdistrict";
import app from "@adonisjs/core/services/app";
import type { HttpContext } from "@adonisjs/http-server";
import { readFile } from "node:fs/promises";

export default class SubdistrictsController {
  async index({ request, serialize, response }: HttpContext) {
    const filePath = app.makePath("../../data", "reference_subdistricts.json");
    const rawData = await readFile(filePath, "utf-8");
    const data = JSON.parse(rawData);

    const tmDistrict = await MDistrict.getAll();
    const districtByCode = new Map(
      tmDistrict.map((district) => [String(district.code).trim(), district]),
    );

    const subdistrictList = data.map(
      (d: {
        m_kecamatan_id: any;
        kelurahan_nama: any;
        kelurahan_kode: any;
      }) => {
        const matchedDistrict = districtByCode.get(
          String(d.m_kecamatan_id).trim(),
        );

        return {
          code: d.kelurahan_kode,
          name: d.kelurahan_nama,
          districtId: Number(matchedDistrict?.id),
          active: true,
        };
      },
    );

    const nanItems = subdistrictList
      .map((item: any, index: any) => ({ index, item }))
      .filter(({ item }) =>
        Object.values(item).some(
          (val) => typeof val === "number" && Number.isNaN(val),
        ),
      );

    console.log(`Found ${nanItems.length} items with NaN:`);
    console.dir(nanItems, { depth: null });

    const unmatchedDistrict = data.filter(
      (d: { m_kecamatan_id: string | number }) =>
        !districtByCode.has(String(d.m_kecamatan_id).trim()),
    );

    const insert = await MSubdistrict.createMany(subdistrictList);

    // const data = await MDistrict.getAll();

    // return serialize(MDistrictTransformer.transform(data));
    return response.ok(insert);
  }
}
