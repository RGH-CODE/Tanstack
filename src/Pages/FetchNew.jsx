import React, { useState } from 'react';
import { deletePost, fetchposts, updatePost } from '../API/api';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { NavLink } from 'react-router-dom';
export const FetchNew = () => {
  const getPostsData = async () => {
    try {
      const res = await fetchposts(pageNumber);
      return res.status === 200 ? res.data : [];
    } catch (error) {
      console.log(error);
      return [];
    }
  };
  const queryClient = useQueryClient();
  const [pageNumber, setPageNumber] = useState(0);
  const { data, isPending, isError, error } = useQuery({
    //isloading=ispending //tanstackv5
    queryKey: ['posts', pageNumber], //usestate.
    queryFn: () => getPostsData(pageNumber), //useEffect
    placeholderData: keepPreviousData,
    //gcTime: 1000,  //gc time is time upto when data is in still in cache

    staleTime: 5000, //fresh data upto 5 ms
    //refetchInterval:1000, //request. server in 1 ms
    refetchIntervalInBackground: true, //request server even if i am in another tab
  });

  //!!Mutation to delete the posr
  const getDeletePost = useMutation({
    mutationFn: (id) => deletePost(id),
    onSuccess: (data, id) => {
      queryClient.setQueryData(['posts', pageNumber], (element) => {
        return element?.filter((post) => post.id !== id);
      });
    },
  });

  //!Mutation to update the post
  const getUpdatePost = useMutation({
    mutationFn: (id) => updatePost(id),
    onSuccess: (apiData, postId) => {
      queryClient.setQueryData(['posts', pageNumber], (postsData) => {
        return postsData?.map((curPost) => {
          return curPost.id === postId
            ? { ...curPost, title: apiData.data.title }
            : curPost;
        });
      });
    },
  });

  if (isPending) return <p>Loading.......</p>;
  if (isError) return <p>Error:{error.message || 'something went wrong!'}</p>;
  return (
    <div>
      <ul className="section-accordion">
        {data?.map((element) => {
          const { id, title, body } = element;
          return (
            <li key={id}>
              <NavLink to={`/fnew/${id}`}>
                <p>{id}</p>
                <p>{title}</p>
                <p>{body}</p>
              </NavLink>
              <button onClick={() => getDeletePost.mutate(id)}>Delete</button>
              <button onClick={() => getUpdatePost.mutate(id)}>Update</button>
            </li>
          );
        })}
      </ul>
      <div className="pagination-section container">
        <button
          disabled={pageNumber == 0 ? true : false}
          onClick={() => setPageNumber((prev) => prev - 3)}
        >
          Prev
        </button>
        <p>{pageNumber / 3 + 1}</p>
        <button onClick={() => setPageNumber((prev) => prev + 3)}>Next</button>
      </div>
    </div>
  );
};
