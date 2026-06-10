import { inject } from 'vue'
import { dependenciesKey } from '@/app/dependenciesKey'
import type { AppDependencies } from '@/app/types'

export function useDependencies(): AppDependencies {
  const dependencies = inject(dependenciesKey)

  if (!dependencies) {
    throw new Error('Application dependencies are not provided.')
  }

  return dependencies
}
