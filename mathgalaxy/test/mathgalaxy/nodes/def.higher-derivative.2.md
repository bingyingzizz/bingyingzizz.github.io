# 高阶导数与 C^k　`def.higher-derivative`　·　续页（第 2 页）
[在星图里打开](../#n=def.higher-derivative)　·　第 1 页 [nodes/def.higher-derivative.md](./def.higher-derivative.md)

## 陈述（续）
设 $I\subseteq\mathbb R$ 为非退化区间，$f:I\to\mathbb C$（包括实值函数），$x_0\in I$。属于 $I$ 的端点处，各阶导数均取区间内的单侧导数。约定 $f^{(0)} := f$。

对整数 $n\ge0$，若 $f^{(n)}$ 在 $I$ 中充分靠近 $x_0$ 的点上都有定义，且在 $x_0$ 处可导，则记

$$f^{(n+1)}(x_0) := \bigl( f^{(n)} \bigr)'(x_0).$$

称 $f^{(n)}$ 为 $f$ 的 **$n$ 阶导数**。于是 $f^{(1)}=f'$，二阶导数 $f^{(2)}$ 也记作 $f''$。

**连续可导类**：$f \in C^{0}(I)$ 表示 $f$ 在 $I$ 上连续。对整数 $k\ge1$，递归地规定 $f \in C^{k}(I)$ 表示 $f$ 在 $I$ 上可导且 $f' \in C^{k-1}(I)$。$f \in C^{\infty}(I)$ 表示对一切 $k$ 都有 $f \in C^{k}(I)$，此时称 $f$ **光滑**。

> 续见 [nodes/def.higher-derivative.3.md](./def.higher-derivative.3.md)
