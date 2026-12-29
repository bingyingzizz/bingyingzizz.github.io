# 凸函数　`def.convex-function`
区间上的凸函数与凹函数
layer 21 · 定义 · 微分中值定理与 Taylor · 数学分析+序理论
[在星图里打开](../#n=def.convex-function)　·　[节点索引](../index.md)

相关性质与结果 · [凸函数的割线斜率判据](./prop.convex-secant-slopes.md) · [凸性的导数判据](./thm.convex-criterion.md)

设 $I$ 是区间，$f : I \to \mathbb{R}$。称 $f$ **凸**，当且仅当对一切 $x, y \in I$ 与一切 $t \in [0, 1]$，

$$f\bigl( (1 - t) x + t y \bigr) \le (1 - t) f(x) + t f(y)$$

即图像不高于弦。若当 $x\ne y$ 且 $0<t<1$ 时上式总是严格不等式，则称 $f$ **严格凸**。把两处不等号反向，分别得到**凹函数**（concave）与**严格凹函数**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.convex-function.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.convex-function.3.md)

refs: R. T. Rockafellar, Convex Analysis (1970), §4, Theorem 4.1（取实直线上的区间和有限实值函数）

> 说明见 `notes/def.convex-function.md`

引用：`def.convex-function`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
