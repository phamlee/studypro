import { createCancelTokenHandler } from "@/utils/utils";
import APIService from "./index";
import { ApiResponse, IQuizResultResponse, METHOD_TYPE } from "@/constant";
import { Answer, IQuestion } from "@/components/practice-page";
import { getLanguage } from "@/utils/language";
import { IQuizExamRequest, IQuizSummary } from "@/hooks/useQuiz";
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

const ApiUrl = `/submissions`;
const QuizService = {
  generateExamGuest(): Promise<ApiResponse<IQuizExamResponse>> {
    const lang = getLanguage();
    return APIService.request(
      METHOD_TYPE.GET,
      ApiUrl + "/generate-guest",
      this.generateExamGuest.name,
      cancelTokenHandlerObject,
      { lang },
      {},
      null,
      {},
      true,
    ); // response type
  },
  generateExamUser(query?: IQuizExamRequest): Promise<ApiResponse<IQuizExamResponse>> {
    const lang = getLanguage();
    return APIService.request(METHOD_TYPE.GET, ApiUrl + "/generate", this.generateExamUser.name, cancelTokenHandlerObject, { ...query, lang }); // response type
  },
  submitExamAnswerUser(data: IAnswerExam): Promise<ApiResponse<IQuizResultResponse>> {
    return APIService.request(METHOD_TYPE.POST, ApiUrl + "/answer", this.submitExamAnswerUser.name, cancelTokenHandlerObject, {}, data); // response type
  },
  submitExamAnswerGuest(data: IAnswerExam): Promise<ApiResponse<IQuizResultResponse>> {
    return APIService.request(
      METHOD_TYPE.POST,
      ApiUrl + "/answer-guest",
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
    return APIService.request(METHOD_TYPE.GET, ApiUrl + "/summary", this.getSummary.name, cancelTokenHandlerObject); // response type
  },
};

const cancelTokenHandlerObject = createCancelTokenHandler(QuizService);

export default QuizService;
