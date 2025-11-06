# Exemplos de Uso Detalhados

## 📋 Índice

1. [Exemplo Básico](#exemplo-básico)
2. [Tabela com Filtros Avançados](#tabela-com-filtros-avançados)
3. [Tabela com Relações](#tabela-com-relações)
4. [Tabela com Imagens](#tabela-com-imagens)
5. [Tabela com Botões de Ação](#tabela-com-botões-de-ação)
6. [Tabela sem Paginação](#tabela-sem-paginação)
7. [Exportação de Dados](#exportação-de-dados)

---

## Exemplo Básico

### users.component.ts
```typescript
import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { TableData } from '@adryanmmm/firebase-table-kxp-lib';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  tableData: TableData;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.initTable();
  }

  initTable() {
    this.tableData = {
      name: 'users',
      collection: 'users',
      collectionRef: this.firestore.collection('users').ref,
      pagination: true,
      download: true,
      sortBy: {
        field: 'createdAt',
        order: 'desc'
      },
      displayedColumns: [
        {
          property: 'name',
          title: 'Nome',
          isFilterable: true,
          isSortable: true
        },
        {
          property: 'email',
          title: 'E-mail',
          isFilterable: true
        },
        {
          property: 'createdAt',
          title: 'Data de Criação',
          isFilterableByDate: true,
          isSortable: true,
          pipe: new DatePipe('pt-BR')
        }
      ]
    };
  }

  downloadTable = (arrange, conditions) => {
    // Implementar lógica de exportação
    console.log('Exportando tabela', { arrange, conditions });
  }
}
```

### users.component.html
```html
<div class="container mx-auto p-4">
  <h1 class="text-2xl font-bold mb-4">Usuários</h1>
  <lib-table 
    [data]="tableData"
    [downloadTable]="downloadTable">
  </lib-table>
</div>
```

---

## Tabela com Filtros Avançados

```typescript
import { Component, OnInit } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { TableData } from '@adryanmmm/firebase-table-kxp-lib';

@Component({
  selector: 'app-products',
  template: `
    <lib-table 
      [data]="tableData"
      [downloadTable]="downloadTable">
    </lib-table>
  `
})
export class ProductsComponent implements OnInit {
  tableData: TableData;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.tableData = {
      name: 'products',
      collection: 'products',
      collectionRef: this.firestore.collection('products').ref,
      pagination: true,
      download: true,
      displayedColumns: [
        {
          property: 'name',
          title: 'Produto',
          isFilterable: true,
          charLimit: 50  // Mostra tooltip para valores longos
        },
        {
          property: 'price',
          title: 'Preço',
          isSortable: true,
          calculateValue: (row) => {
            return `R$ ${row.price.toFixed(2)}`;
          }
        },
        {
          property: 'category',
          title: 'Categoria',
          isFilterable: true
        },
        {
          property: 'stock',
          title: 'Estoque',
          isSortable: true
        }
      ],
      // Filtros personalizados por dropdown
      filterableOptions: [
        {
          title: 'Status',
          items: [
            { property: 'status', value: 'active', label: 'Ativo' },
            { property: 'status', value: 'inactive', label: 'Inativo' },
            { property: 'status', value: 'discontinued', label: 'Descontinuado' }
          ]
        },
        {
          title: 'Categoria',
          items: [
            { property: 'category', value: 'electronics', label: 'Eletrônicos' },
            { property: 'category', value: 'clothing', label: 'Roupas' },
            { property: 'category', value: 'food', label: 'Alimentos' }
          ]
        }
      ],
      // Condições fixas (where clauses)
      conditions: [
        {
          operator: '==',
          firestoreProperty: 'deleted',
          dashProperty: false
        }
      ]
    };
  }

  downloadTable = (arrange, conditions) => {
    // Lógica de exportação
  }
}
```

---

## Tabela com Relações

```typescript
@Component({
  selector: 'app-orders',
  template: `<lib-table [data]="tableData" [downloadTable]="downloadTable"></lib-table>`
})
export class OrdersComponent implements OnInit {
  tableData: TableData;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.tableData = {
      name: 'orders',
      collection: 'orders',
      collectionRef: this.firestore.collection('orders').ref,
      pagination: true,
      download: true,
      displayedColumns: [
        {
          property: 'orderNumber',
          title: 'Pedido #',
          isFilterable: true
        },
        {
          property: 'customerName',
          title: 'Cliente',
          // Busca o nome do cliente na collection 'users'
          relation: {
            collection: 'users',
            property: 'customerId',  // Campo neste documento
            newProperty: 'name'       // Campo a buscar no documento relacionado
          }
        },
        {
          property: 'productName',
          title: 'Produto',
          relation: {
            collection: 'products',
            property: 'productId',
            newProperty: 'name'
          }
        },
        {
          property: 'status',
          title: 'Status',
          isFilterable: true
        },
        {
          property: 'total',
          title: 'Total',
          calculateValue: (row) => `R$ ${row.total.toFixed(2)}`
        }
      ]
    };
  }

  downloadTable = (arrange, conditions) => {}
}
```

---

## Tabela com Imagens

```typescript
@Component({
  selector: 'app-team',
  template: `<lib-table [data]="tableData" [downloadTable]="downloadTable"></lib-table>`
})
export class TeamComponent implements OnInit {
  tableData: TableData;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.tableData = {
      name: 'team',
      collection: 'team',
      collectionRef: this.firestore.collection('team').ref,
      pagination: true,
      download: false,
      displayedColumns: [
        {
          property: 'avatar',
          title: 'Foto',
          image: {
            url: true,  // Usar URL direta do campo
            class: 'w-12 h-12 rounded-full object-cover'
          }
        },
        // Ou usar path base + filename
        {
          property: 'photo',
          title: 'Foto',
          image: {
            path: 'https://storage.googleapis.com/my-bucket/team',
            class: 'w-12 h-12 rounded-full'
          }
        },
        {
          property: 'name',
          title: 'Nome',
          isFilterable: true
        },
        {
          property: 'role',
          title: 'Cargo',
          isFilterable: true
        },
        {
          property: 'email',
          title: 'E-mail'
        }
      ]
    };
  }

  downloadTable = (arrange, conditions) => {}
}
```

---

## Tabela com Botões de Ação

```typescript
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-customers',
  template: `<lib-table [data]="tableData" [downloadTable]="downloadTable"></lib-table>`
})
export class CustomersComponent implements OnInit {
  tableData: TableData;

  constructor(
    private firestore: AngularFirestore,
    private router: Router,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.tableData = {
      name: 'customers',
      collection: 'customers',
      collectionRef: this.firestore.collection('customers').ref,
      pagination: true,
      download: true,
      isNotClickable: true,  // Desabilita o clique na linha
      displayedColumns: [
        {
          property: 'name',
          title: 'Nome',
          isFilterable: true
        },
        {
          property: 'email',
          title: 'E-mail',
          isFilterable: true
        },
        {
          property: 'status',
          title: 'Status',
          iconClass: [
            {
              text: 'Ativo',
              class: 'px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs',
              condition: (row) => row.status === 'active'
            },
            {
              text: 'Inativo',
              class: 'px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs',
              condition: (row) => row.status === 'inactive'
            }
          ]
        },
        {
          property: 'actions',
          title: 'Ações',
          iconClass: [
            {
              class: 'fa fa-eye text-blue-500 cursor-pointer mx-1',
              buttonMethod: (row, event) => {
                event.stopPropagation();
                this.viewCustomer(row);
              }
            },
            {
              class: 'fa fa-edit text-yellow-500 cursor-pointer mx-1',
              buttonMethod: (row, event) => {
                event.stopPropagation();
                this.editCustomer(row);
              },
              condition: (row) => row.canEdit === true
            },
            {
              class: 'fa fa-trash text-red-500 cursor-pointer mx-1',
              buttonMethod: (row, event) => {
                event.stopPropagation();
                this.deleteCustomer(row);
              },
              condition: (row) => row.canDelete === true
            }
          ]
        }
      ],
      // Botão de ação principal no topo
      actionButton: {
        label: 'Novo Cliente',
        routerLink: '/customers/new',
        icon: 'fa fa-plus',
        colorClass: 'bg-blue-600',
        method: (event) => {
          console.log('Criando novo cliente');
        },
        condition: (row) => true  // Sempre visível
      }
    };
  }

  viewCustomer(customer: any) {
    this.router.navigate(['/customers', customer.id]);
  }

  editCustomer(customer: any) {
    this.router.navigate(['/customers', customer.id, 'edit']);
  }

  async deleteCustomer(customer: any) {
    if (confirm(`Deseja realmente excluir ${customer.name}?`)) {
      try {
        await this.firestore.collection('customers').doc(customer.id).delete();
        this.toastr.success('Cliente excluído com sucesso!');
        // Recarregar a tabela
      } catch (error) {
        this.toastr.error('Erro ao excluir cliente');
      }
    }
  }

  downloadTable = (arrange, conditions) => {}
}
```

---

## Tabela sem Paginação

```typescript
@Component({
  selector: 'app-categories',
  template: `<lib-table [data]="tableData"></lib-table>`
})
export class CategoriesComponent implements OnInit {
  tableData: TableData;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.tableData = {
      name: 'categories',
      collection: 'categories',
      collectionRef: this.firestore.collection('categories').ref,
      pagination: false,  // Sem paginação - carrega tudo de uma vez
      download: false,
      sortBy: {
        field: 'name',
        order: 'asc'
      },
      displayedColumns: [
        {
          property: 'name',
          title: 'Categoria',
          isSortable: true,
          isFilterable: true
        },
        {
          property: 'description',
          title: 'Descrição',
          isFilterable: true
        },
        {
          property: 'itemCount',
          title: 'Itens',
          isSortable: true,
          // Contar quantos produtos têm esta categoria
          queryLength: {
            collection: 'products',
            property: 'categoryId',
            operator: '==',
            value: 'id'  // Usa o campo 'id' do documento atual
          }
        }
      ]
    };
  }
}
```

---

## Exportação de Dados

```typescript
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { TableService } from '@adryanmmm/firebase-table-kxp-lib';

@Component({
  selector: 'app-sales',
  template: `<lib-table [data]="tableData" [downloadTable]="downloadTable"></lib-table>`
})
export class SalesComponent implements OnInit {
  tableData: TableData;

  constructor(
    private firestore: AngularFirestore,
    private tableService: TableService
  ) {}

  ngOnInit() {
    this.tableData = {
      name: 'sales',
      collection: 'sales',
      collectionRef: this.firestore.collection('sales').ref,
      pagination: true,
      download: true,
      displayedColumns: [
        {
          property: 'date',
          title: 'Data',
          pipe: new DatePipe('pt-BR')
        },
        {
          property: 'product',
          title: 'Produto'
        },
        {
          property: 'quantity',
          title: 'Quantidade'
        },
        {
          property: 'total',
          title: 'Total'
        }
      ]
    };
  }

  downloadTable = async (arrange, conditions) => {
    try {
      // Buscar todos os dados com os filtros aplicados
      const data = await this.tableService.getItemsData(
        'sales',
        arrange,
        conditions
      );

      // Preparar dados para exportação
      const exportData = data.map(item => ({
        'Data': new Date(item.date.toDate()).toLocaleDateString('pt-BR'),
        'Produto': item.product,
        'Quantidade': item.quantity,
        'Total': `R$ ${item.total.toFixed(2)}`
      }));

      // Criar planilha Excel
      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Vendas');

      // Salvar arquivo
      const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([wbout], { type: 'application/octet-stream' });
      saveAs(blob, `vendas_${new Date().getTime()}.xlsx`);

    } catch (error) {
      console.error('Erro ao exportar:', error);
    }
  }
}
```

### Instalação das dependências para exportação:

```bash
npm install xlsx file-saver
npm install --save-dev @types/file-saver
```

---

## Filtro Customizado (filterFn)

```typescript
@Component({
  selector: 'app-employees',
  template: `<lib-table [data]="tableData" [downloadTable]="downloadTable"></lib-table>`
})
export class EmployeesComponent implements OnInit {
  tableData: TableData;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.tableData = {
      name: 'employees',
      collection: 'employees',
      collectionRef: this.firestore.collection('employees').ref,
      pagination: true,
      download: true,
      displayedColumns: [
        {
          property: 'name',
          title: 'Nome',
          isFilterable: true
        },
        {
          property: 'age',
          title: 'Idade'
        },
        {
          property: 'department',
          title: 'Departamento',
          isFilterable: true
        }
      ],
      // Filtro customizado no lado do cliente
      filterFn: (employee) => {
        // Mostrar apenas funcionários maiores de 18 anos e ativos
        return employee.age >= 18 && employee.status === 'active';
      }
    };
  }

  downloadTable = (arrange, conditions) => {}
}
```

---

## Arrays e Nested Properties

```typescript
@Component({
  selector: 'app-projects',
  template: `<lib-table [data]="tableData" [downloadTable]="downloadTable"></lib-table>`
})
export class ProjectsComponent implements OnInit {
  tableData: TableData;

  constructor(private firestore: AngularFirestore) {}

  ngOnInit() {
    this.tableData = {
      name: 'projects',
      collection: 'projects',
      collectionRef: this.firestore.collection('projects').ref,
      pagination: true,
      download: true,
      displayedColumns: [
        {
          property: 'name',
          title: 'Projeto',
          isFilterable: true
        },
        {
          // Propriedade aninhada (nested)
          property: 'manager.name',
          title: 'Gerente'
        },
        {
          // Array de objetos - mostra os nomes separados por vírgula
          property: 'team',
          title: 'Equipe',
          arrayField: 'name'  // Campo a extrair de cada objeto do array
        },
        {
          // Array simples
          property: 'tags',
          title: 'Tags',
          calculateValue: (row) => {
            return row.tags.join(', ');
          }
        }
      ]
    };
  }

  downloadTable = (arrange, conditions) => {}
}
```

---

## Dicas e Boas Práticas

### 1. Performance

- Use paginação sempre que possível
- Evite muitas relações na mesma tabela
- Use `charLimit` para campos de texto longo

### 2. UX

- Sempre forneça feedback ao usuário (toastr)
- Use tooltips para ações
- Implemente confirmação para ações destrutivas

### 3. Filtros

- Combine filtros do Firestore com `filterFn` quando necessário
- Use `filterableOptions` para filtros com valores predefinidos
- Habilite filtros por data em campos de timestamp

### 4. Exportação

- Sempre trate erros na exportação
- Formate os dados antes de exportar
- Use nome de arquivo descritivo com timestamp

---

## Estrutura de Dados Firestore Recomendada

```typescript
// Documento de usuário
{
  id: 'auto-generated',
  name: 'João Silva',
  email: 'joao@example.com',
  status: 'active',
  role: 'admin',
  createdAt: Timestamp,
  updatedAt: Timestamp,
  deleted: false  // Soft delete
}

// Documento de pedido com relações
{
  id: 'auto-generated',
  orderNumber: 'ORD-2024-001',
  customerId: 'ref-to-customer',
  productId: 'ref-to-product',
  quantity: 2,
  total: 199.98,
  status: 'pending',
  createdAt: Timestamp
}
```

---

Para mais exemplos e documentação completa, consulte o [README.md](./README.md)


