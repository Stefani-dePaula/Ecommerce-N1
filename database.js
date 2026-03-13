//=======================================================
// PASSO 1: Importar o motor do banco (sqlite3) e o tradutor (open)
//=========================================================

const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

//=========================================================
//PASSO 2: criar a função assincrona para gerenciar o banco
//==========================================================


const criarBanco = async () => {

//========================================================
//PASSO 3: abrir (ou criar) o banco de dados - Open
//========================================================

    //O await (espere) diz para o node esperar o banco abrir antes de continuar.

    const db = await open({
        filename: "./database.db",
        driver: sqlite3.Database,
    })

//PASSO 4 - Criar a tabela de produtos - Table - CREATE TABLE

    await db.exec(`
        CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            categoria TEXT,
            quantidade INTEGER,
            preco REAL
        )
    `);

    console.log("tabela criada com sucesso!");

    //PASSO 5 : Inserir Dados na nossa tabela (linhas) - C - Create - INSERT

    await db.exec(`
        INSERT INTO produtos (name, categoria, quantidade, preco) VALUES
        ('Smartphone Samsung G24', 'Eletrônicos', 50, 2500.00),
        ('Notebook Dell Inspiron', 'Eletrônicos', 15, 4200.00),
        ('Cadeira Gamer RGB', 'Moveis', 10, 1200.00)
        
    `);

    console.log("tabela criada e estoque abastecido !");
        
//PASSO 6

const inventario = await db.all("SELECT * FROM produtos");

console.table(inventario);

//PASSO 7: Buscando um produto específico

const produtoEspecifico = await db.all(`SELECT preco FROM produtos WHERE id = 2 
    `);

console.log(produtoEspecifico);


//Atualizar informações  (U - Update)

await db.run(`
    UPDATE produtos        --Atualize a tabela produtos
    SET preco = 4500.00    --Defina o novo preço para 4500.00
    WHERE id = 2           --Aplique a atualização apenas ao produto com id 2 (sem ele  vai atualizar todos os preços)
    `)
    console.log("preço do notebook atualizado com sucesso !");


//Consultando novamente se a alteração realmente aconteceu.

const produtoAtualizado = await db.get (`
    SELECT * FROM produtos WHERE id = 2
    `);
    console.table(produtoAtualizado);


    //Atualizando multiplos campos

    await db.run(`
        UPDATE produtos
        SET preco = 5100.23,
        quantidade = 30
        WHERE id = 2
    `);



//REmover um produto (D - Delete)

await db.run(`
    DELETE FROM produtos
    WHERE id = 3
`)


await db.exec(`
    INSERT INTO produtos (name, categoria, quantidade, preco) VALUES
    ("mouse",  "Eletrônicos", 10, 40.00)
    `);


};

criarBanco();
    