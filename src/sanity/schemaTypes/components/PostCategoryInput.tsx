import {Button, Flex, Text} from '@sanity/ui'
import {useEffect, useState} from 'react'
import {set, useClient, useFormValue, type StringInputProps} from 'sanity'

/**
 * The category is free text. The categories already used by other posts in the same language
 * are offered as one-click suggestions, so editors reuse the same wording (the blog filter
 * chips are built from these values).
 */
export function PostCategoryInput(props: StringInputProps) {
  const client = useClient({apiVersion: '2025-02-19'})
  const language = useFormValue(['language']) as string | undefined
  const [suggestions, setSuggestions] = useState<string[]>([])

  useEffect(() => {
    let cancelled = false
    client
      .fetch<string[]>(
        `array::unique(*[_type == "post" && defined(category) && (!defined($language) || language == $language)].category)`,
        {language: language ?? null},
      )
      .then((values) => {
        if (!cancelled) setSuggestions(values.filter(Boolean).sort((a, b) => a.localeCompare(b)))
      })
      .catch(() => {
        if (!cancelled) setSuggestions([])
      })
    return () => {
      cancelled = true
    }
  }, [client, language])

  return (
    <Flex direction="column" gap={3}>
      {props.renderDefault(props)}
      {suggestions.length > 0 && (
        <Flex direction="column" gap={2}>
          <Text size={1} muted>
            Categories used by other posts
          </Text>
          <Flex gap={2} wrap="wrap">
            {suggestions.map((suggestion) => (
              <Button
                key={suggestion}
                text={suggestion}
                mode="ghost"
                fontSize={1}
                padding={2}
                tone={suggestion === props.value ? 'primary' : 'default'}
                onClick={() => props.onChange(set(suggestion))}
              />
            ))}
          </Flex>
        </Flex>
      )}
    </Flex>
  )
}
