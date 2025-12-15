import { describe, test, expect } from 'vitest';
import { capitalizeFirst } from '../../helpers/capitalize-first.helpers';

describe('capitalizeFirst Helper', () => {
  test('debe capitalizar la primera letra de una palabra', () => {
    expect(capitalizeFirst('hello')).toBe('Hello');
  });

  test('debe convertir el resto a minúsculas', () => {
    expect(capitalizeFirst('HELLO')).toBe('Hello');
  });

  test('debe manejar strings vacíos', () => {
    expect(capitalizeFirst('')).toBe('');
  });

  test('debe manejar una sola letra', () => {
    expect(capitalizeFirst('a')).toBe('A');
  });

  test('debe manejar palabras con espacios', () => {
    expect(capitalizeFirst('hello world')).toBe('Hello world');
  });

  test('debe manejar strings con números', () => {
    expect(capitalizeFirst('123abc')).toBe('123abc');
  });

  test('debe manejar caracteres especiales', () => {
    expect(capitalizeFirst('!hello')).toBe('!hello');
  });

  test('debe retornar string vacío si el input es undefined', () => {
    expect(capitalizeFirst(undefined as any)).toBe('');
  });

  test('debe retornar string vacío si el input es null', () => {
    expect(capitalizeFirst(null as any)).toBe('');
  });
});