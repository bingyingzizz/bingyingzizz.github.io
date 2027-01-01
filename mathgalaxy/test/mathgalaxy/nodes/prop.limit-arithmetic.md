# 极限的四则运算与绝对值　`prop.limit-arithmetic`
极限的四则运算与绝对值
layer 22 · 命题 · 实数与极限 · 数学分析
[在星图里打开](../#n=prop.limit-arithmetic)　·　[节点索引](../index.md)

设 $x_n \to x$、$y_n \to y$（有限），$c \in \mathbb{R}$。则

- $x_n \pm y_n \to x \pm y$，$c\,x_n \to c\,x$，$x_n y_n \to xy$；
- 若 $y \ne 0$，则当 $n$ 充分大时 $y_n \ne 0$，且 $x_n / y_n \to x / y$；
- $|x_n| \to |x|$；

函数版中，设 $f,g$ 在同一定义域的聚点 $x_0$ 处分别有有限极限 $A,B$。把上式中的两列换成 $f,g$，把极限换成 $A,B$，结论仍成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.limit-arithmetic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.limit-arithmetic.4.md)

refs: J. Lebl, Basic Analysis I, v6.3, §2.2, 3.1.9–3.1.13

## 说明
实数极限的保序性及严格不等式的例子见 `prop.limit-order-preservation`。

引用：`prop.limit-arithmetic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
