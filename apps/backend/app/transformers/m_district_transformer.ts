import { BaseTransformer } from '@adonisjs/core/transformers'
import MDistrict from '#models/m_district'

export default class MDistrictTransformer extends BaseTransformer<MDistrict> {
  toObject() {
    return this.pick(this.resource, ['id'])
  }
}