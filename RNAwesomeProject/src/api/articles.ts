export type Article = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

const baseUrl = 'https://jsonplaceholder.typicode.com';

async function request<T>(path: string, signal: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${baseUrl}${path}`, { signal });
  } catch (error) {
    if (signal.aborted) {
      throw error;
    }
    throw new Error('网络请求失败，请检查网络连接后重试。');
  }
  if (response.status === 404) {
    throw new Error('这篇文章不存在或已被移除。');
  }
  if (!response.ok) {
    throw new Error(`请求失败（${response.status}），请稍后重试。`);
  }
  return response.json();
}

export function getArticles(signal: AbortSignal) {
  return request<Article[]>('/posts', signal);
}

export function getArticle(postId: number, signal: AbortSignal) {
  return request<Article>(`/posts/${postId}`, signal);
}
