import type { InjectionKey } from 'vue'
import type { AppDependencies } from './types'

export const dependenciesKey: InjectionKey<AppDependencies> = Symbol('AppDependencies')
