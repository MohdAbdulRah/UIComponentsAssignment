import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { DataTable, Column } from '@/components/DataTable';

type Row = { id: number; name: string; age: number };

const data: Row[] = [
  { id: 1, name: 'B', age: 20 },
  { id: 2, name: 'A', age: 30 }
];

const columns: Column<Row>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true }
];

describe('DataTable', () => {
  it('renders rows', () => {
    render(<DataTable<Row> data={data} columns={columns} />);
    expect(screen.getByText('B')).toBeInTheDocument();
    expect(screen.getByText('A')).toBeInTheDocument();
  });

  it('sorts when header clicked', () => {
    render(<DataTable<Row> data={data} columns={columns} />);
    const nameHeader = screen.getByText('Name');
    fireEvent.click(nameHeader);
    const rows = screen.getAllByRole('row');
    const firstDataRow = rows[1];
    expect(within(firstDataRow).getByText('A')).toBeInTheDocument();
  });

  it('selects rows (multiple)', () => {
    let selected: Row[] = [];
    render(
      <DataTable<Row>
        data={data}
        columns={columns}
        selectable
        selectionMode="multiple"
        onRowSelect={(rows) => (selected = rows)}
      />
    );
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);
    expect(selected.length).toBe(1);
  });
});
