import { act, fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';
import ArticleDetailScreen from '../src/screens/ArticleDetailScreen';

const articles = [
  { id: 7, userId: 1, title: 'First article', body: 'First article body' },
  { id: 42, userId: 3, title: 'Second article', body: 'Second article body' },
];

function response(data: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  } as Response;
}

let fetchMock: jest.SpiedFunction<typeof fetch>;

beforeEach(() => {
  jest.useFakeTimers();
  fetchMock = jest.spyOn(globalThis, 'fetch');
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

async function openArticles() {
  render(<App />);
  await act(async () => {
    fireEvent.press(screen.getByRole('button', { name: '文章列表' }));
  });
}

test('主页显示两个入口，进入原始示例后仍可切换方向', async () => {
  render(<App />);
  expect(screen.getByRole('button', { name: '文章列表' })).toBeVisible();
  fireEvent.press(screen.getByRole('button', { name: '原始示例' }));
  expect(screen.getByText('The Image')).toBeVisible();
  fireEvent.press(screen.getByRole('button', { name: 'rtl' }));
  expect(
    screen.getByRole('button', { name: 'rtl', selected: true }),
  ).toBeVisible();
  expect(fetchMock).not.toHaveBeenCalled();
});

test('列表点击对应文章请求详情，返回后保留列表且不重复请求', async () => {
  fetchMock.mockImplementation(async input => {
    const url = String(input);
    return response(url.endsWith('/posts/42') ? articles[1] : articles);
  });
  await openArticles();
  expect(screen.getByText('共 2 篇文章')).toBeVisible();
  await act(async () => {
    fireEvent.press(
      screen.getByRole('button', { name: '阅读文章：Second article' }),
    );
  });
  expect(screen.getByRole('header', { name: 'Second article' })).toBeVisible();
  expect(screen.getByText('Second article body')).toBeVisible();
  expect(fetchMock).toHaveBeenLastCalledWith(
    'https://jsonplaceholder.typicode.com/posts/42',
    expect.objectContaining({ signal: expect.anything() }),
  );
  act(() =>
    screen.UNSAFE_getByType(ArticleDetailScreen).props.navigation.goBack(),
  );
  expect(screen.getByText('共 2 篇文章')).toBeVisible();
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test('列表请求失败后可重试并显示数据', async () => {
  fetchMock
    .mockRejectedValueOnce(new Error('Network request failed'))
    .mockResolvedValueOnce(response(articles));
  await openArticles();
  expect(
    screen.getByText('网络请求失败，请检查网络连接后重试。'),
  ).toBeVisible();
  await act(async () =>
    fireEvent.press(screen.getByRole('button', { name: '重试' })),
  );
  expect(screen.getByText('共 2 篇文章')).toBeVisible();
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test('列表为空时显示空数据提示', async () => {
  fetchMock.mockResolvedValue(response([]));
  await openArticles();
  expect(screen.getByText('暂无文章')).toBeVisible();
});

test('详情不存在时显示错误，重试可以恢复', async () => {
  fetchMock
    .mockResolvedValueOnce(response(articles))
    .mockResolvedValueOnce(response({}, 404))
    .mockResolvedValueOnce(response(articles[0]));
  await openArticles();
  await act(async () =>
    fireEvent.press(
      screen.getByRole('button', { name: '阅读文章：First article' }),
    ),
  );
  expect(screen.getByText('这篇文章不存在或已被移除。')).toBeVisible();
  await act(async () =>
    fireEvent.press(screen.getByRole('button', { name: '重试' })),
  );
  expect(screen.getByRole('header', { name: 'First article' })).toBeVisible();
});

test('加载期间退出会取消未完成的请求', async () => {
  fetchMock.mockImplementation(() => new Promise(() => {}));
  const { unmount } = render(<App />);
  fireEvent.press(screen.getByRole('button', { name: '文章列表' }));
  expect(screen.getByText('正在加载文章…')).toBeVisible();
  const signal = fetchMock.mock.calls[0][1]?.signal;
  expect(signal?.aborted).toBe(false);
  unmount();
  expect(signal?.aborted).toBe(true);
});
