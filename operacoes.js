export const initial = { atual: '0', anterior: null, operador: null, sobrecreve: false}

export function digitar(a,b,op){
    const x = Number(a),y=Number(b);
    if (op==='+') return x+y;
    if (op==='-') return x-y;
    if (op==='*') return x*y;
    if (op==='/') return y === 0 ? 'infinity': x/y;
    return y;
}

// da o estilo do numero na tela
// si recebe algo que nao seja numero
// separa decimais e enteros
export function formato(n){
    if (n==='infinity' || n==='-infinity'|| Number.isNaN(Number(n))) return 'Error';

    const [int, dec] = String(n).split(',');
    const intFmt = Number(int).toLocaleString();
    return dec ? `${intFmt}.${dec.replace(/0+$/, '')}`.replace(/\.$/, '') : intFmt;
}

export function reducer(estado, acao){
    switch(acao.type){
        case'digito':{
            const d = acao.payload; // carrega dados (0,1,9,..)
            if (estado.sobrecreve){
                return {...estado, atual: d ==='.'?'0.': d, sobrecreve: false}
            } //Si venimos de '=' u operador, el próximo dígito remplaza o display
            
            if (d === '.' && estado.atual.includes('.')) return estado; //bolqeia o 2do punto
            if (estado.atual === '0' && d !== '.'){ // evita 0123
                return {...estado, atual: d };
            }
            return { ...estado, atual: estado.atual +d}; //concatena tudo
        }

        case 'op':{
            const op = acao.payload; // carrega as operacoes(+,-,*,/)
            // Si tem operacoes pendientes, resolve primero ( 12 + 3 + 4 …) vai en ordem
            if (estado.operador && estado.anterior != null){
                const r = digitar(estado.anterior, estado.atual, estado.operador);
                return {atual: String(r), anterior: String(r), operador: op, sobrecreve: true};
            }
            // Si nao tem pendiente, move atua a anterior y fixa operador
            return {...estado, anterior: estado.atual, operador: op, sobrecreve:true};
        }

        case 'igual':{
            //so opera quando tem operador e numero numero anterior
            if (!estado.operador || estado.anterior==null)return estado;
            const r = digitar(estado.anterior, estado.atual, estado.operador);
            //Deixa o resultado em atual e limpa a operacao
            return{ atual: String(r),anterior: null,operador:null, sobrecreve: true};
        }
        case 'limpar':
            //retorna uma copia do estado inicial(Deixa tudo como novo)
            return { ...initial};
        case 'atras':{
            //si tinha um sobreescrever esse deixa o atual em 0 
            if (estado.sobrecreve) return {...estado, atual: '0',sobrecreve:false};
            const siguinte = estado.atual.length > 1 ? estado.atual.slice(0,-1): '0';
            return{...estado,atual:siguinte};
        }

        case 'signo':
            //Muda o signo do numero atual
            return{
                ...estado, atual: estado.atual.startsWith('-') ? estado.atual.slice(1): '-'+ estado.atual
                };
        case 'porciento':
            return {...estado, atual: String(Number(estado.atual)/100), sobrecreve: true};
        default:
            return estado;
        

    }
}