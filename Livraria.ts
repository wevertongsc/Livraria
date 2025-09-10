interface IPublicacao {
    titulo: string;
    ano: string;
    isbn: string;
    preco: number;
    escritor: string;
    editora: string;
    quantidade: number;

    exibir(): void;
    incluir(qtd: number): void;
    retirar(qtd: number): void;
}

class Livro implements IPublicacao {
    titulo: string;
    ano: string;
    isbn: string;
    preco: number;
    escritor: string;
    editora: string;
    quantidade: number;

    constructor(titulo: string, ano: string, isbn: string, preco: number, escritor: string, editora: string, quantidade: number) {
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.preco = preco;
        this.escritor = escritor;
        this.editora = editora;
        this.quantidade = quantidade;
    }

    exibir(): void {
        console.log(` Livro físico: ${this.titulo} (${this.ano})`);
        console.log(`ISBN: ${this.isbn} | Escritor: ${this.escritor}`);
        console.log(`Editora: ${this.editora} | Preço: R$${this.preco}`);
        console.log(`Disponível em estoque: ${this.quantidade}`);
        console.log("-----------------------------------");
    }

    incluir(qtd: number): void {
        this.quantidade += qtd;
    }

    retirar(qtd: number): void {
        this.quantidade = Math.max(0, this.quantidade - qtd); 
    }
}

class Ebook implements IPublicacao {
    titulo: string;
    ano: string;
    isbn: string;
    preco: number;
    escritor: string;
    editora: string;
    quantidade: number;
    tamanhoArquivo: number;

    constructor(titulo: string, ano: string, isbn: string, preco: number, escritor: string, editora: string, quantidade: number, tamanhoArquivo: number) {
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.preco = preco;
        this.escritor = escritor;
        this.editora = editora;
        this.quantidade = quantidade;
        this.tamanhoArquivo = tamanhoArquivo;
    }

    exibir(): void {
        console.log(` Ebook: ${this.titulo} (${this.ano})`);
        console.log(`ISBN: ${this.isbn} | Escritor: ${this.escritor}`);
        console.log(`Editora: ${this.editora} | Preço: R$${this.preco}`);
        console.log(`Disponível: ${this.quantidade} | Tamanho do arquivo: ${this.tamanhoArquivo}MB`);
        console.log("-----------------------------------");
    }

    incluir(qtd: number): void {
        this.quantidade += qtd;
    }

    retirar(qtd: number): void {
        this.quantidade = this.quantidade - qtd >= 0 ? this.quantidade - qtd : 0;
    }
}

class SistemaLivraria {
    private publicacoes: IPublicacao[] = [];

    adicionar(pub: IPublicacao): void {
        this.publicacoes.push(pub);
        console.log(` "${pub.titulo}" cadastrado no sistema.`);
    }

    excluir(isbn: string): void {
        const idx = this.publicacoes.findIndex(p => p.isbn === isbn);
        if (idx !== -1) {
            this.publicacoes.splice(idx, 1); 
            console.log(` Item com ISBN ${isbn} foi excluído.`);
        } else {
            console.log(` Nenhum item encontrado com ISBN ${isbn}.`);
        }
    }

    registrarVenda(isbn: string, qtd: number): void {
        const item = this.publicacoes.find(p => p.isbn === isbn);
        if (!item) {
            console.log(` Produto não localizado (${isbn}).`);
            return;
        }
        if (item.quantidade >= qtd) {
            item.retirar(qtd);
            console.log(` Venda registrada: ${qtd} unidade(s) de "${item.titulo}".`);
        } else {
            console.log(` Estoque insuficiente para "${item.titulo}".`);
        }
    }

    mostrarCatalogo(): void {
        console.log("\n=== Catálogo Atual ===");
        if (this.publicacoes.length === 0) {
            console.log("Nenhum item cadastrado.");
            return;
        }
        this.publicacoes.forEach(p => p.exibir());
    }
}

const sistema = new SistemaLivraria();

const livro1 = new Livro("Revolução dos Bichos", "1949", "2025", 120.0, "George Orwell", "Paulus Editora", 10);
const ebook1 = new Ebook("1984", "1949", "3035", 60.0, "George Orwell", "Paulus Editora", 50, 5);

sistema.adicionar(livro1);
sistema.adicionar(ebook1);

sistema.mostrarCatalogo();
sistema.registrarVenda("2025", 2);
sistema.registrarVenda("3035", 5);

sistema.mostrarCatalogo();
sistema.excluir("2025");
sistema.mostrarCatalogo();
