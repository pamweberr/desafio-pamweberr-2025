class AbrigoAnimais {
  constructor() {
    this.animais = {
      'Rex': { especie: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { especie: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { especie: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { especie: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { especie: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { especie: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { especie: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };
    
    this.brinquedosValidos = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']);
  }

  encontraPessoas(brinquedosPessoa1Str, brinquedosPessoa2Str, ordemAnimaisStr) {
    try {
      const brinquedos1 = this.validarBrinquedos(brinquedosPessoa1Str);
      const brinquedos2 = this.validarBrinquedos(brinquedosPessoa2Str);
      const ordem = this.validarAnimais(ordemAnimaisStr);

      const resultados = [];
      const adocoes = { 'pessoa 1': 0, 'pessoa 2': 0 };

      for (const nomeAnimal of ordem) {
        const animal = this.animais[nomeAnimal];

        const pessoa1Apta = (adocoes['pessoa 1'] < 3) && this.verificaAptidao(animal, brinquedos1, brinquedos2);
        const pessoa2Apta = (adocoes['pessoa 2'] < 3) && this.verificaAptidao(animal, brinquedos2, brinquedos1);

        if (pessoa1Apta && pessoa2Apta) {
          resultados.push(`${nomeAnimal} - abrigo`);
        } else if (pessoa1Apta) {
          resultados.push(`${nomeAnimal} - pessoa 1`);
          adocoes['pessoa 1']++;
        } else if (pessoa2Apta) {
          resultados.push(`${nomeAnimal} - pessoa 2`);
          adocoes['pessoa 2']++;
        } else {
          resultados.push(`${nomeAnimal} - abrigo`);
        }
      }

      resultados.sort();
      return { lista: resultados };

    } catch (e) {
      return { erro: e.message };
    }
  }

  verificaAptidao(animal, brinquedosPessoa, outrosBrinquedosPessoa) {
    if (animal.especie === 'jabuti' && outrosBrinquedosPessoa.length > 0) {
      return true;
    }

    const brinquedosDoAnimal = animal.brinquedos;
    let index = 0;

    for (const brinquedoAnimal of brinquedosDoAnimal) {
      const posicaoEncontrada = brinquedosPessoa.indexOf(brinquedoAnimal, index);
      
      if (posicaoEncontrada === -1) {
        return false;
      }

      if (animal.especie === 'gato' && posicaoEncontrada > index) {
        return false;
      }
      
      index = posicaoEncontrada + 1;
    }
    return true;
  }

  validarBrinquedos(brinquedosStr) {
    if (!brinquedosStr) return [];
    const brinquedos = brinquedosStr.split(',').map(b => b.trim().toUpperCase());
    const unicos = new Set(brinquedos);
    
    if (brinquedos.length !== unicos.size) {
      throw new Error('Brinquedo inválido');
    }
    for (const brinquedo of brinquedos) {
      if (!this.brinquedosValidos.has(brinquedo)) {
        throw new Error('Brinquedo inválido');
      }
    }
    return brinquedos;
  }
  
  validarAnimais(animaisStr) {
    if (!animaisStr) return [];
    const animais = animaisStr.split(',').map(a => a.trim());
    const unicos = new Set(animais);
    
    if (animais.length !== unicos.size) {
      throw new Error('Animal inválido');
    }
    for (const animal of animais) {
      if (!this.animais.hasOwnProperty(animal)) {
        throw new Error('Animal inválido');
      }
    }
    return animais;
  }
}

export { AbrigoAnimais as AbrigoAnimais };