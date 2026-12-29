# 非负连续函数的半轴积分　`prop.nonnegative-improper-lebesgue`
非负连续函数的半轴积分
layer 31 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.nonnegative-improper-lebesgue)　·　[节点索引](../index.md)

所属主题 · [反常积分](./def.improper-integral.md)

设 $f:[0,\infty)\to[0,\infty)$ 连续。半轴上的 Lebesgue 积分等于截断 Riemann 积分的极限，允许为正无穷：
$$\int_{[0,\infty)} f\,d x=\lim_{R\to\infty}\int_0^R f(x)\,dx.$$
因此该 Lebesgue 积分有限当且仅当反常积分收敛。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.arctan-half-line-integral`](../nodes/prop.arctan-half-line-integral.md) 反正切型半轴积分

- …另有出边，续页见 [第 3 页](./prop.nonnegative-improper-lebesgue.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.nonnegative-improper-lebesgue.2.md)

refs: Folland, Real Analysis, Theorem 2.14（单调收敛，结合有限区间 Riemann 积分与 Lebesgue 积分的一致性）

引用：`prop.nonnegative-improper-lebesgue`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
