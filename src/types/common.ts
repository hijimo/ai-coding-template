/**
 * 响应数据结构
 */
export type ResponseData<T = unknown> = {
  /**
   * 响应代码
   */
  code: number;
  /**
   * 响应信息
   */
  message: string;
  /**
   * 响应数据
   */
  data?: T;
  /**
   * 响应结果
   */
  result?: T;
};
export type ResponseData2<T = unknown> = {
  /**
   * 响应代码
   */
  code: number;
  /**
   * 响应信息
   */
  message: string;
  /**
   * 响应结果
   */
  result: T;
};

export type SearchInfoRecord = {
  page_info: {
    page: number;
    page_size: number;
  };
  order_by?: {
    field: string;
    order: 'asc' | 'desc';
  };
};
export type ReponseSearchInfo = {
  page: number;
  page_size: number;
  total_count: number;
  total_page: number;
};
/**
 * 列表请求数据结构
 */
export type PageRequestParams = {
  /**
   * 请求数据
   */
  data: {
    search_info: SearchInfoRecord;
  };
};

/**
 * 带分页的响应数据结构
 */
export type ResponsePaginationData<T = unknown> = ResponseData<T> & {
  result: {
    /**
     * 数据
     */
    data: T;
    /**
     * 当前页码
     */
    pageNo: number;
    /**
     * 每页大小
     */
    pageSize: number;
    /**
     * 总记录数
     */
    totalCount: number;
    /**
     * 总页数
     */
    totalPage: number;
    page_info?: {
      page: number;
      page_size: number;
      total_count: number;
      total_page: number;
    };
  };
};
export type ResponsePaginationData2<T = unknown> = ResponseData<T> & {
  result: {
    /**
     * 数据
     */
    list: T[];
    /**
     * 当前页码
     */
    pageNo: number;
    /**
     * 每页大小
     */
    pageSize: number;
    /**
     * 总记录数
     */
    totalCount: number;
    /**
     * 总页数
     */
    totalPage: number;
    page_Info: {
      total_Count: number;
      page_Size: number;
      page: number;
    };
  };
};

/**
 * 分页参数
 */
export type PaginationParams = {
  /**
   * 当前页码
   */
  pageNo: number;
  /**
   * 每页大小
   */
  pageSize: number;
};

export type EnumDesc = Record<
  string,
  {
    text: React.ReactNode;
    label: string;
    value: number;
    desc?: string;
    status: 'error' | 'success' | 'warning' | 'default' | 'processing';
  }
>;
