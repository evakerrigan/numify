import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { CheckIcon, CloseIcon } from '@/shared/assets/icons';
import { colors, radii } from '@/shared/styles';

type KeyboardKey =
  | '0'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | 'del'
  | 'ok';

const KEYBOARD_ROWS: KeyboardKey[][] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['del', '0', 'ok'],
];

export const MobileKeyboard = () => {
  const { answer, setAnswer, checkAnswer } = useGameStore(
    useShallow((s) => ({
      answer: s.answer,
      setAnswer: s.setAnswer,
      checkAnswer: s.checkAnswer,
    }))
  );

  const handleKeyPress = (key: KeyboardKey) => {
    if (key === 'del') {
      setAnswer(answer.slice(0, -1));
    } else if (key === 'ok') {
      checkAnswer();
    } else {
      setAnswer(answer + key);
    }
  };

  const renderKeyContent = (key: KeyboardKey) => {
    if (key === 'del') {
      return <CloseIcon size={20} color={colors.grey} />;
    }
    if (key === 'ok') {
      return <CheckIcon size={20} color={colors.grey} />;
    }
    return <Text style={styles.keyText}>{key}</Text>;
  };

  return (
    <View style={styles.keyboard}>
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key) => (
            <Pressable
              key={key}
              onPress={() => handleKeyPress(key)}
              accessibilityRole="button"
              accessibilityLabel={key}
              style={({ pressed }) => [
                styles.key,
                pressed && styles.keyPressed,
              ]}
            >
              {renderKeyContent(key)}
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  keyboard: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
  key: {
    flex: 1,
    marginHorizontal: 6,
    paddingVertical: 10,
    borderRadius: radii.md,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyPressed: {
    backgroundColor: '#444444',
  },
  keyText: {
    fontSize: 24,
    color: colors.primary,
    fontWeight: '500',
  },
});
