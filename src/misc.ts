import type { SearchQuery } from './types'

export function isAlphabetic(str: string) {
  if (!str) return false

  for (const char of str) {
    const code = char.charCodeAt(0)

    if ((code > 64 && code < 91) || (code > 96 && code < 123)) {
      return true
    }
  }

  return false
}

export function isNumeric(str: string) {
  if (!str) return false

  for (const char of str) {
    const code = char.charCodeAt(0)

    if (code > 47 && code < 58) {
      return true
    }
  }

  return false
}

export function isAlphaNumeric(str: string) {
  if (!str) return false

  for (const char of str) {
    const code = char.charCodeAt(0)

    const isUppercase = code > 64 && code < 91
    const isLowercase = code > 96 && code < 123
    const isNumber = code > 47 && code < 58

    if (isLowercase || isUppercase || isNumber) {
      return true
    }
  }

  return false
}
/**
  Returns false if tag is null or undefined

  Tags can contain:
  - uppercase letters
  - lowercase letters
  - numbers
  - normal dashes (-)
  - underscores (_)

  Tags must contain (all of them):
  - at least one character besides the #
  - at least one letter

  Examples of valid tags:
  - #tag
  - #_tag
  - #-tag
  - #tag_
  - #tag-
  - #a
  - #-a-

  Examples of invalid tags:
  - #-
  - ##tag
  - #tag#
  - \##
  - \#
*/
export function getTagValidity(tag: string): boolean {
  if (!tag) return false
  if (tag.length === 1) return false // must not be only #
  if (!tag.startsWith('#')) return false // must start with #

  tag = tag.slice(1) // actual tag name

  let containsLetters = false
  for (const char of tag) {
    const code = char.charCodeAt(0)

    const isUppercase = code > 64 && code < 91
    const isLowercase = code > 96 && code < 123
    const isNumber = code > 47 && code < 58
    const isDash = code === 45
    const isUnderscore = code === 95
    const onlyValidChars = isLowercase || isUppercase || isNumber || isDash || isUnderscore
    if (isLowercase || isUppercase) containsLetters = true

    if (!onlyValidChars) {
      return false
    }
  }

  if (!containsLetters) {
    return false
  }

  return true
}

export function extractSearchQuery(query: string): SearchQuery {
  let text = ''
  const tags = new Set<string>()
  let valid = true

  query.split(' ').forEach((part) => {
    if (part.startsWith('#')) {
      valid = getTagValidity(part)
      tags.add(part.slice(1))
    } else {
      text = text.length === 0 ? text.concat(part) : text.concat(` ${part}`).trim()
    }
  })

  return {
    text,
    tags,
    valid,
    empty: tags.size === 0 && text.length === 0,
  }
}
