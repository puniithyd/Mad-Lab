import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { type ComponentProps } from 'react';
import { Pressable } from 'react-native';

type Props = ComponentProps<typeof Pressable> & { href: string };

export function ExternalLink({ href, onPress, ...rest }: Props) {
  return (
    <Pressable
      {...rest}
      onPress={async (event) => {
        onPress?.(event);

        if (process.env.EXPO_OS !== 'web') {
          await openBrowserAsync(href, {
            presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
          });
        }
      }}
    />
  );
}
