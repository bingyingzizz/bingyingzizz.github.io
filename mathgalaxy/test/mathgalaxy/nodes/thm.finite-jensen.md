# 有限 Jensen 不等式　`thm.finite-jensen`
凸函数在有限加权平均处的估计
layer 22 · 定理 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=thm.finite-jensen)　·　[节点索引](../index.md)

设 $f:I\to\mathbb R$ 是区间 $I$ 上的凸函数，$n\ge1$ 为整数，$x_1,\ldots,x_n\in I$，$\lambda_1,\ldots,\lambda_n\ge0$ 且 $\sum_{i=1}^n\lambda_i=1$，则 $\sum_{i=1}^n\lambda_i x_i\in I$，且

$$f\Bigl( \sum_{i=1}^n \lambda_i x_i \Bigr) \le \sum_{i=1}^n \lambda_i f(x_i)$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.finite-jensen.2.md)

refs: R. T. Rockafellar, Convex Analysis (1970), §4, Theorem 4.3（区间外可延拓为正无穷，零权项可删去。原书留作练习，此处用归纳法证明）

## 说明
权重可为零。取两个点时，结论正是凸性的定义。对凹函数，不等号反向。

这里只处理有限个点。复分析中的 `prop.jensen` 讨论全纯函数的零点，与本条是不同的结果。

引用：`thm.finite-jensen`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
