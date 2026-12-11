import { BaseTransformer } from '@adonisjs/core/transformers'
import MCity from '#models/m_city'

export default class MCityTransformer extends BaseTransformer<MCity> {
  toObject() {
    return this.pick(this.resource, ['id'])
  }
}