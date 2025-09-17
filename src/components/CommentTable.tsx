import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { useState } from 'react';

interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

interface Props {
  comments: Comment[];
  onDelete: (id: number) => void;
  onSearch: (term: string) => void;
}

export const CommentTable: React.FC<Props> = ({ comments, onDelete, onSearch }) => {
  const [globalFilter, setGlobalFilter] = useState('');

  const handleGlobalFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setGlobalFilter(value);
    onSearch(value);
  };

  const actionBodyTemplate = (rowData: Comment) => {
    return (
      <Button
        icon="pi pi-trash"
        className="p-button-danger p-button-sm"
        onClick={() => onDelete(rowData.id)}
      />
    );
  };

  return (
    <div className="card">
      <div className="d-flex justify-content-between mb-3">
        <h6> </h6>
        <span className="p-input-icon-left w-100 w-md-auto">
          <i className="pi pi-search" />
          <InputText
            value={globalFilter}
            onChange={handleGlobalFilterChange}
            placeholder="   Search..."
            className="w-100 w-md-auto"
          />
        </span>
      </div>

      <DataTable
        value={comments}
        paginator rows={10}
        className="p-datatable-sm"
        data-scroll-behavior="smooth"
      >
        <Column field="id" header="ID" sortable></Column>
        <Column field="name" header="Name" sortable></Column>
        <Column field="email" header="Email" sortable></Column>
        <Column field="body" header="Comment"></Column>
        <Column body={actionBodyTemplate} header="Actions" style={{ width: '100px' }} />
      </DataTable>
    </div>
  );
};
