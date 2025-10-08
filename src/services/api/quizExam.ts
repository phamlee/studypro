import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { ApiResponse, IQuizResultResponse, METHOD_TYPE } from "@/constant";
import { Answer, IQuestion } from "@/components/practice-page";
import { getLanguage } from "@/utils/language";
import { IQuestionHistoryResult, IQuizExamRequest, IQuizSummary, ISubmission, ISubmissionDetail, keySort } from "@/hooks/useQuiz";
import { PaginationResponse } from "@/common/constants";
export interface IQuizExamResponse {
  questions: IQuestion[];
  min: number;
  amount?: number;
  submissionId?: string;
}

export interface IAnswerExam {
  submissionId?: string;
  answers: Answer[];
  timeElapsed: number;
}
export interface IPaginationExamQuery {
  page?: number;
  limit?: number;
  keyword?: string;
  sortType?: 1 | -1;
  sortBy?: keySort;
  subjectId?: string;
}

const ApiUrl = `/submissions`;
const QuizService = {
  generateExamGuest(subjectId?: string): Promise<ApiResponse<IQuizExamResponse>> {
    const lang = getLanguage();
    return APIService.request(
      METHOD_TYPE.GET,
      `${ApiUrl}/generate-guest`,
      this.generateExamGuest.name,
      cancelTokenHandlerObject,
      { lang, subjectId },
      {},
      null,
      {},
      true,
    ); // response type
  },
  generateExamUser(query?: IQuizExamRequest): Promise<ApiResponse<IQuizExamResponse>> {
    const lang = getLanguage();
    return APIService.request(METHOD_TYPE.GET, `${ApiUrl}/generate`, this.generateExamUser.name, cancelTokenHandlerObject, { ...query, lang }); // response type
  },
  submitExamAnswerUser(data: IAnswerExam): Promise<ApiResponse<IQuizResultResponse>> {
    return APIService.request(METHOD_TYPE.POST, `${ApiUrl}/answer`, this.submitExamAnswerUser.name, cancelTokenHandlerObject, {}, data); // response type
  },
  submitExamAnswerGuest(data: IAnswerExam): Promise<ApiResponse<IQuizResultResponse>> {
    return APIService.request(
      METHOD_TYPE.POST,
      `${ApiUrl}/answer-guest`,
      this.submitExamAnswerUser.name,
      cancelTokenHandlerObject,
      {},
      data,
      null,
      {},
      true,
    ); // response type
  },
  getSummary(): Promise<ApiResponse<IQuizSummary>> {
    return APIService.request(METHOD_TYPE.GET, `${ApiUrl}/summary`, this.getSummary.name, cancelTokenHandlerObject); // response type
  },
  getSummaryHistories(query: IPaginationExamQuery): Promise<ApiResponse<PaginationResponse<ISubmission>>> {
    return APIService.request(METHOD_TYPE.GET, `${ApiUrl}/history`, this.getSummaryHistories.name, cancelTokenHandlerObject, { ...query }); // response type
  },
  getQuestionHistories(query: IPaginationExamQuery): Promise<ApiResponse<PaginationResponse<IQuestionHistoryResult>>> {
    return APIService.request(METHOD_TYPE.GET, `${ApiUrl}/question-history`, this.getQuestionHistories.name, cancelTokenHandlerObject, { ...query }); // response type
  },
  getLastExam(): Promise<ApiResponse<ISubmission[]>> {
    return APIService.request(METHOD_TYPE.GET, `${ApiUrl}/last-summary`, this.getLastExam.name, cancelTokenHandlerObject);
  },
  getDetail(id: string): Promise<ApiResponse<ISubmissionDetail>> {
    return APIService.request(METHOD_TYPE.GET, `${ApiUrl}/summary/${id}`, this.getDetail.name, cancelTokenHandlerObject);
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(QuizService);

export default QuizService;
