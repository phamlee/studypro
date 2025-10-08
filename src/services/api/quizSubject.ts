import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { ApiResponse, METHOD_TYPE } from "@/constant";
import { SubjectQuery } from "@/hooks/useSubject";
import { Subject } from "@/components/group/subject.group";
import { getLanguage } from "@/utils/language";
const ApiUrl = `/subject`;

const SubjectService = {
  getAll(query: SubjectQuery): Promise<ApiResponse<Subject[]>> {
    const lang = getLanguage();
    return APIService.request(METHOD_TYPE.GET, ApiUrl, this.getAll.name, cancelTokenHandlerObject, { lang, ...query } as Record<string, unknown>); // response type
  },
  getPopular(): Promise<ApiResponse<Subject[]>> {
    const lang = getLanguage();
    return APIService.request(METHOD_TYPE.GET, ApiUrl + "/popular", this.getPopular.name, cancelTokenHandlerObject, { lang } as Record<
      string,
      unknown
    >); // response type
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(SubjectService);

export default SubjectService;
