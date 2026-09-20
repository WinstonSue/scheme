type SueSize = 'small' | 'medium' | 'large'

interface ISize {
  (
    fieldSize?: 'large' | 'default' | 'small' | 'medium' | 'middle',
    searchSize?: 'large' | 'middle' | 'small' | 'medium',
    tableSize?: 'large' | 'middle' | 'small' | 'medium'
  ): {
    searchSize: SueSize
    tableSize: SueSize
  }
}

const toSueSize = (
  size?: 'large' | 'default' | 'small' | 'medium' | 'middle'
): SueSize | undefined => {
  if (size === 'middle' || size === 'default') return 'medium'
  if (size === 'small' || size === 'large' || size === 'medium') return size
  return undefined
}

const useSize: ISize = (fieldSize = 'default', searchSize, tableSize) => {
  const fieldSizeMap: Record<string, { searchSize: SueSize; tableSize: SueSize }> = {
    small: {
      searchSize: 'small',
      tableSize: 'small',
    },
    default: {
      searchSize: 'medium',
      tableSize: 'medium',
    },
    medium: {
      searchSize: 'medium',
      tableSize: 'medium',
    },
    middle: {
      searchSize: 'medium',
      tableSize: 'medium',
    },
    large: {
      searchSize: 'large',
      tableSize: 'large',
    },
  }
  const { searchSize: fieldSearchSize, tableSize: fieldTableSize } =
    fieldSizeMap[fieldSize] || fieldSizeMap.default

  return {
    searchSize: toSueSize(searchSize) || fieldSearchSize,
    tableSize: toSueSize(tableSize) || fieldTableSize,
  }
}

export { useSize }
