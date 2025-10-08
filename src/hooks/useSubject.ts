import { useQuery, QueryFunctionContext } from "react-query";
import SubjectService from "@/services/api/quizSubject";
import { QUERY_KEY } from "@/common/query-key";
import { ApiResponse } from "@/constant";
import { Subject } from "@/components/group/subject.group";
import { HookConfig } from "./config";

export interface SubjectQuery {
  search?: string;
  categoryId?: string;
}

const getSubject = async ({ queryKey }: QueryFunctionContext<[string, SubjectQuery]>) => {
  const [, query] = queryKey;
  const res: ApiResponse<Array<Subject>> = await SubjectService.getAll(query);
  return res?.data;
};

const getPopularSubject = async () => {
  const res: ApiResponse<Array<Subject>> = await SubjectService.getPopular();
  return res?.data;
};

const useSubject = (query: SubjectQuery) => {
  const config = { ...HookConfig, staleTime: 1000 * 60 };
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.subjects, query], getSubject, config);

  return {
    isLoading,
    data: data || [],
    refetch,
  };
};

export const useSubjectPopular = () => {
  const { data, isLoading, refetch } = useQuery([QUERY_KEY.subjectsPopular], getPopularSubject, HookConfig);

  return {
    isLoading,
    data: data || [],
    refetch,
  };
};

export default useSubject;
