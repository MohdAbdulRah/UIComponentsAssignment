import React from 'react';
import { InputField } from './components/InputField'
import { DataTable, Column } from './components/DataTable';

interface User {
id: number;
name: string;
email: string;
role: 'Admin' | 'User';
}


const demoData: User[] = [
{ id: 1, name: 'Asha', email: 'asha@example.com', role: 'Admin' },
{ id: 2, name: 'Rahul', email: 'rahul@example.com', role: 'User' },
{ id: 3, name: 'Fatima', email: 'fatima@example.com', role: 'User' }
];


const columns: Column<User>[] = [
{ key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
{ key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
{ key: 'role', title: 'Role', dataIndex: 'role', sortable: true }
];


export default function App() {
const [query, setQuery] = React.useState('');


return (
<div className="p-6 max-w-5xl mx-auto space-y-8">
<header className="flex items-center justify-between">
<h1 className="text-2xl font-bold">UI Components Playground</h1>
<button
className="px-3 py-1.5 rounded-xl text-sm border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
onClick={() => document.documentElement.classList.toggle('dark')}
>
Toggle Theme
</button>
</header>


<section className="grid md:grid-cols-2 gap-6">
<div className="space-y-4">
<h2 className="font-semibold">InputField</h2>
<InputField
label="Search"
placeholder="Type to filter table..."
helperText="Try typing a name"
value={query}
onChange={(e) => setQuery(e.target.value)}
variant="outlined"
size="md"
clearable
/>
<InputField label="Password" type="password" passwordToggle variant="filled" />
<InputField label="Loading" loading variant="ghost" helperText="Fetching..." />
<InputField label="Invalid" invalid errorMessage="This field is required" />
<InputField label="Disabled" disabled placeholder="Can't type here" />
</div>


<div className="space-y-4">
<h2 className="font-semibold">DataTable</h2>
<DataTable<User>
data={demoData.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()))}
columns={columns}
selectable
selectionMode="multiple"
onRowSelect={(rows) => console.log('Selected rows', rows)}
/>
</div>
</section>
</div>
);
}
