import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";
import fetchWithAuth from "../utils/fetchWithAuth";
import withNav from "../utils/withNav";
import cx from 'clsx';
import { ScrollArea, Table } from '@mantine/core';
import classes from './styles/TableScrollArea.module.css';

interface IUsers {
  id: string;
  username: string;
  role: string;
}

const AdminDashboard = () => {
   const [scrolled, setScrolled] = useState(false);
  const [users, setUsers ] = useState<IUsers[]>([]);
   const fetchTasks = () => {

    fetchWithAuth(`/api/Users/allusers`, {
      method: 'GET',
      jwtToken: getToken()
    }).then(res => {
      const data: IUsers[] = res as IUsers[];
      setUsers(data);

    })
  };

  useEffect(() => {
    fetchTasks()
  }, []);

    const rows = users.map((row) => (
    <Table.Tr key={row.id}>
      <Table.Td>{row.username}</Table.Td>
      <Table.Td>{row.role}</Table.Td>
    </Table.Tr>
  ));

    return <>
    <h1>Admin Dashboard</h1>
    <h3>Users list</h3>
    <ScrollArea h={300} onScrollPositionChange={({ y }) => setScrolled(y !== 0)}>
      <Table miw={300}>
        <Table.Thead className={cx(classes.header, { [classes.scrolled]: scrolled })}>
          <Table.Tr>
            <Table.Th>Username</Table.Th>
            <Table.Th>Role</Table.Th>            
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </ScrollArea>
    </>;
  }


  export default withNav(AdminDashboard);