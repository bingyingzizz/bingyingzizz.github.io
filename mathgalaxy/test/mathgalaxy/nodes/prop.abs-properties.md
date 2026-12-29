# 绝对值的运算性质　`prop.abs-properties`
绝对值的运算性质
layer 19 · 命题 · 实数的运算与不等式 · 数学分析
[在星图里打开](../#n=prop.abs-properties)　·　[节点索引](../index.md)

所属主题 · [绝对值 |x|](./def.abs.md)

设 $K$ 是有序域，$x, y \in K$，$c \ge 0$。则

**(i)** $|x| \ge 0$，$|x| = 0 \iff x = 0$，$|-x| = |x|$，$-|x| \le x \le |x|$；

**(ii)** $|xy| = |x|\,|y|$，且 $y \ne 0 \implies \left|\dfrac{x}{y}\right| = \dfrac{|x|}{|y|}$；

**(iii)** $|x|^{2} = x^{2}$；

**(iv)** $|x| \le c \iff -c \le x \le c$；$|x| < c \iff -c < x < c$；

**(v)** $|x| > c \iff x > c \ \vee\ x < -c$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.abs-properties.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.abs-properties.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 1.3.1–1.3.3 (real case)

## 说明
绝对值把一个元素及其相反数送到同一个非负元素。解含绝对值的不等式时，要先检查右端的符号。例如 $|x|\le c$ 在 $c<0$ 时无解，而在 $c\ge0$ 时等价于 $-c\le x\le c$。

引用：`prop.abs-properties`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
