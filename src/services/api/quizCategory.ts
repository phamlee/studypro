import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { ApiResponse, METHOD_TYPE } from "@/constant";
import { Category } from "@/components/group/category.group";
import { CategoryQuery } from "@/hooks/useCategory";
const ApiUrl = `/category`;
const CategoryService = {
  getAll(query: CategoryQuery): Promise<ApiResponse<Category[]>> {
    return APIService.request(METHOD_TYPE.GET, ApiUrl, this.getAll.name, cancelTokenHandlerObject, query as Record<string, unknown>); // response type
  },
  getAllBySubject(subject: string): Promise<ApiResponse<Category[]>> {
    return APIService.request(METHOD_TYPE.GET, ApiUrl + `/subject/${subject}`, this.getAllBySubject.name, cancelTokenHandlerObject); // response type
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(CategoryService);

export default CategoryService;
