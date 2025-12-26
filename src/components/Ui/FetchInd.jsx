import React from 'react';
import { fetchIndPosts } from '../../API/api';
import { useQuery } from '@tanstack/react-query';
import { NavLink, useParams } from 'react-router-dom';

export const FetchInd = () => {
  const { id } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['post', id],
    queryFn: () => fetchIndPosts(id), //if we have to pass argument then use ()=>
  });
  if (isLoading) return <p>Loading....</p>;
  if (isError) return <p> Error:{error.message || 'something went wrong'}</p>;
  return (
    <div className="section-accordion">
      <h1 className="">Post Number-{id}</h1>

      <div>
        <p>ID:{data.id}</p>
        <p>Title:{data.title}</p>
        <p>Body:{data.body}</p>
      </div>
      <div className="flex">
        <NavLink to="/fnew">
          <button>Go Back</button>
        </NavLink>

        <NavLink to={`/fnew/${Number(id) - 1}`}>
          <button disabled={id == 1 ? true : false}>Prevoius</button>
        </NavLink>
        <NavLink to={`/fnew/${Number(id) + 1}`}>
          <button disabled={id == 100 ? true : false}>Next</button>
        </NavLink>
      </div>
    </div>
  );
};
