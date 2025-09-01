import { Button, Container, Group, MantineProvider, Text, Title } from '@mantine/core';
import classes from './styles/forbidden.module.css';
import { useNavigate } from 'react-router-dom';
import withNav from '../utils/withNav';

const Forbidden = () => {
const navigate = useNavigate();
  return <MantineProvider> <Container className={classes.root}>
    <div className={classes.label}>403</div>
    <Title className={classes.title}>Helou there.</Title>
    <Text c="dimmed" size="lg" ta="center" className={classes.description}>
      You don't have permissions for this page.
    </Text>
    <Group justify="center">
      <Button onClick={() => navigate('/tasks')} variant="subtle" size="md">
        Take me back to home page
      </Button>
    </Group>
  </Container>
  </MantineProvider>
}

export default withNav(Forbidden);