import React, { useCallback, useEffect, useRef, useState } from "react";
import fetchWithAuth from "../utils/fetchWithAuth";
import { getToken } from "../utils/auth";
import withLayout from "../utils/withNav";
import { Button } from "@mantine/core";

interface Task {

  title: string;
  status: string;
}

interface ITaskRes {
  page: number;
  pageSize: number;
  totalCount: number;
  tasks: Task[];
}

const LIMIT = 40;

const TaskFeed = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef<IntersectionObserver | null>(null);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [status, setStatus] = useState('');

  const fetchTasks = (filterBy: string = '', page: number = 1) => {
    setIsDataLoading(true);
    fetchWithAuth(`/api/Tasks/list?status=${filterBy}&page=${page}&pageSize=${LIMIT}`, {
      method: 'GET',
      jwtToken: getToken()
    }).then((res: ITaskRes) => {
      const data: Task[] = res?.tasks || [];
      setTasks(prev => [...prev, ...data]);
      const currentNumberOfTasks = res?.page * res.pageSize;
      if (currentNumberOfTasks > res?.totalCount) {
        setHasMore(false);

      }
      setPage(prev => prev += 1);
      setIsDataLoading(false);
    })
  };


  useEffect(() => {
    fetchTasks();
  }, []);

  const lastItemRef = useCallback(
    (node: any) => {
      if (isDataLoading || !hasMore) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          fetchTasks(status, page);
        }
      });

      if (node) observer.current.observe(node);
    },
    [isDataLoading, hasMore]
  );

  const filterBy = (status: string) => {
    setTasks([]); // clear out the list of tasks
    setPage(1);
    setStatus(status);
    fetchTasks(status, 1);
  }

  return (
    <div>
      <h2>Task Feed</h2>
      <div>
        <span>
          Filter by :
        </span>
        <Button fullWidth onClick={(e) => filterBy('open')}>
          Opened
        </Button>
        <Button fullWidth onClick={(e) => filterBy('closed')}>
          Closed
        </Button>
        <Button fullWidth onClick={(e) => filterBy('')}>
          All                </Button>
      </div>
      <div style={{ overflow: 'scroll', height: '500px'}}>
      {tasks.map((item, index) => {
        const isLastItem = index === tasks.length - 1;
        return (
          <li
            key={`${item?.title}${index}`}
            ref={isLastItem ? lastItemRef : null}
            style={{ padding: '10px 0', borderBottom: '1px solid #ccc' }}
          >
            {item?.title} | {item?.status}
          </li>
        );
      })}
      </div>
    </div>
  );
};

export default withLayout(TaskFeed);
