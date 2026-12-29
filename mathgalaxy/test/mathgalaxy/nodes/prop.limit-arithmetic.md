# 极限的四则运算与保序性　`prop.limit-arithmetic`
极限的四则运算、保序性与绝对值
layer 22 · 命题 · 实数与极限 · 数学分析
[在星图里打开](../#n=prop.limit-arithmetic)　·　[节点索引](../index.md)

设 $x_n \to x$、$y_n \to y$（有限），$c \in \mathbb{R}$。则

- $x_n \pm y_n \to x \pm y$，$c\,x_n \to c\,x$，$x_n y_n \to xy$；
- 若 $y \ne 0$，则当 $n$ 充分大时 $y_n \ne 0$，且 $x_n / y_n \to x / y$；
- $|x_n| \to |x|$；
- **保序性**：若存在 $N_0$ 使 $n \ge N_0$ 时 $x_n \le y_n$，则 $x \le y$。

函数版中，设 $f,g$ 在同一定义域的聚点 $x_0$ 处分别有有限极限 $A,B$。把上式中的两列换成 $f,g$，把极限换成 $A,B$，结论仍成立。保序性只要求在 $x_0$ 的某个去心邻域内对定义域中的点有 $f\le g$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.limit-arithmetic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.limit-arithmetic.4.md)

refs: J. Lebl, Basic Analysis I, v6.3, §2.2, 3.1.9–3.1.13

> 说明见 `notes/prop.limit-arithmetic.md`

引用：`prop.limit-arithmetic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
