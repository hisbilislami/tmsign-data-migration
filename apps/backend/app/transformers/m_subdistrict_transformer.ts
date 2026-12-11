import { BaseTransformer } from '@adonisjs/core/transformers'
import MSubdistrict from '#models/m_subdistrict'

export default class MSubdistrictTransformer extends BaseTransformer<MSubdistrict> {
  toObject() {
    return this.pick(this.resource, ['id'])
  }
}