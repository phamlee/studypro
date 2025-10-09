import { useQuery } from "react-query";
import { QUERY_KEY } from "@/common/query-key";
// import { useAppDispatch } from "./hooks";

const getUser = async () => {
  //   const res = await api.get("/me");
  //   return res.data;
};

const useUser = () => {
  // const dispatch = useAppDispatch();

  const { data, isLoading, error } = useQuery([QUERY_KEY.user], getUser, {
    // onSuccess: (user) => dispatch(setUser(user)),
    // onError: () => dispatch(clearUser()),
    staleTime: 1000 * 60 * 5, // cache 5 phút
  });

  return {
    user: data || null,
    isLoading,
    error,
  };
};

export default useUser;
