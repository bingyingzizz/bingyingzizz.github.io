# 局部极值　`def.local-extremum`
局部极大与局部极小
layer 21 · 定义 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=def.local-extremum)　·　[节点索引](../index.md)

设 $D\subseteq\mathbb R$，$f:D\to\mathbb R$，$x_0\in D$，以下只比较 $x\in D$。称 $x_0$ 是 $f$ 的

- **局部极大值点**：存在 $\delta > 0$，使 $|x - x_0| < \delta$ 时 $f(x) \le f(x_0)$；
- **局部极小值点**：存在 $\delta > 0$，使 $|x - x_0| < \delta$ 时 $f(x) \ge f(x_0)$。

两者统称**局部极值点**。把 $\le$、$\ge$ 换成 $<$、$>$（对 $x \ne x_0$）就得到**严格**局部极值。

若 $x_0$ 在定义域**内部**且是局部极值点，则称它是**内点极值点**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.local-extremum.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.local-extremum.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, Definition 4.2.1, p. 162；M. Spivak, Calculus, 4th ed., Ch. 11, definition of local maximum and minimum on a set

> 说明见 `notes/def.local-extremum.md`

引用：`def.local-extremum`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
