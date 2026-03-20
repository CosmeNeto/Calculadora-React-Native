import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

type Botao = {
  label: string;
  tipo: 'numero' | 'operacao' | 'igual' | 'limpar' | 'backspace' | 'potencia' | 'virgula';
};

const botoes: Botao[][] = [
  [
    { label: 'C',    tipo: 'limpar' },
    { label: 'x^y',  tipo: 'potencia' },
    { label: '<',    tipo: 'backspace' },
    { label: '/',    tipo: 'operacao' },
  ],
  [
    { label: '7', tipo: 'numero' },
    { label: '8', tipo: 'numero' },
    { label: '9', tipo: 'numero' },
    { label: 'X', tipo: 'operacao' },
  ],
  [
    { label: '4', tipo: 'numero' },
    { label: '5', tipo: 'numero' },
    { label: '6', tipo: 'numero' },
    { label: '-', tipo: 'operacao' },
  ],
  [
    { label: '1', tipo: 'numero' },
    { label: '2', tipo: 'numero' },
    { label: '3', tipo: 'numero' },
    { label: '+', tipo: 'operacao' },
  ],
  [
    { label: '=',  tipo: 'igual' },
    { label: '0',  tipo: 'numero' },
    { label: ',',  tipo: 'virgula' },
    { label: '=',  tipo: 'igual' },
  ],
];

export default function App() {
  const [display, setDisplay] = useState('0');
  const [operando1, setOperando1] = useState<number | null>(null);
  const [operador, setOperador] = useState<string | null>(null);
  const [novaEntrada, setNovaEntrada] = useState(false);

  const calcular = (a: number, op: string, b: number): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case 'X': return a * b;
      case '/': return b !== 0 ? a / b : 0;
      case 'x^y': return Math.pow(a, b);
      default: return b;
    }
  };

  const formatar = (n: number): string => {
    const s = parseFloat(n.toPrecision(10)).toString();
    return s.replace('.', ',');
  };

  const handleBotao = (botao: Botao) => {
    if (botao.tipo === 'limpar') {
      setDisplay('0');
      setOperando1(null);
      setOperador(null);
      setNovaEntrada(false);
      return;
    }

    if (botao.tipo === 'backspace') {
      if (display.length > 1) {
        setDisplay(display.slice(0, -1));
      } else {
        setDisplay('0');
      }
      return;
    }

    if (botao.tipo === 'numero') {
      if (novaEntrada || display === '0') {
        setDisplay(botao.label);
        setNovaEntrada(false);
      } else {
        setDisplay(display + botao.label);
      }
      return;
    }

    if (botao.tipo === 'virgula') {
      if (!display.includes(',')) {
        setDisplay(display + ',');
      }
      return;
    }

    if (botao.tipo === 'operacao' || botao.tipo === 'potencia') {
      const atual = parseFloat(display.replace(',', '.'));
      if (operando1 !== null && operador && !novaEntrada) {
        const resultado = calcular(operando1, operador, atual);
        setDisplay(formatar(resultado));
        setOperando1(resultado);
      } else {
        setOperando1(atual);
      }
      setOperador(botao.label);
      setNovaEntrada(true);
      return;
    }

    if (botao.tipo === 'igual') {
      if (operando1 !== null && operador) {
        const atual = parseFloat(display.replace(',', '.'));
        const resultado = calcular(operando1, operador, atual);
        setDisplay(formatar(resultado));
        setOperando1(null);
        setOperador(null);
        setNovaEntrada(true);
      }
      return;
    }
  };

  const corBotao = (tipo: string) => {
    if (tipo === 'operacao' || tipo === 'potencia') return styles.btnVerde;
    if (tipo === 'igual') return styles.btnVerde;
    if (tipo === 'limpar') return styles.btnCinza;
    if (tipo === 'backspace') return styles.btnCinza;
    return styles.btnCinza;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
          {display}
        </Text>
        {operador && (
          <Text style={styles.operadorText}>{operador}</Text>
        )}
      </View>

      <View style={styles.teclado}>
        {botoes.map((linha, i) => (
          <View key={i} style={styles.linha}>
            {linha.map((botao, j) => (
              <TouchableOpacity
                key={j}
                style={[styles.btn, corBotao(botao.tipo)]}
                onPress={() => handleBotao(botao)}
                activeOpacity={0.7}
              >
                <Text style={styles.btnTexto}>{botao.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  display: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 20,
    margin: 16,
    borderRadius: 16,
  },
  displayText: {
    color: '#fff',
    fontSize: 52,
    fontWeight: '300',
  },
  operadorText: {
    color: '#4caf50',
    fontSize: 20,
    marginTop: 4,
  },
  teclado: {
    paddingHorizontal: 12,
    paddingBottom: 24,
    gap: 10,
  },
  linha: {
    flexDirection: 'row',
    gap: 10,
  },
  btn: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnCinza: {
    backgroundColor: '#3a3a3a',
  },
  btnVerde: {
    backgroundColor: '#2e7d32',
  },
  btnTexto: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '500',
  },
})