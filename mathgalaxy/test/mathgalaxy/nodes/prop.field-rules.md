# 环与域的基本等式　`prop.field-rules`
环与域里的基本等式
layer 18 · 命题 · 实数的运算与不等式 · 数学分析+抽象代数
[在星图里打开](../#n=prop.field-rules)　·　[节点索引](../index.md)

所属主题 · [环](./def.ring.md)

设 $A$ 是环，$a, b \in A$。则

**(i)** $0 \cdot a = a \cdot 0 = 0$；

**(ii)** $(-a)b = -(ab) = a(-b)$，且 $(-a)(-b) = ab$；

**(iii)** 若 $A$ 含幺元 $1$，则 $(-1)a = -a$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.field-rules.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.field-rules.3.md)

refs: Lang, Algebra, Ch. I；Atiyah–Macdonald, Introduction to Commutative Algebra, Ch. 1；V. Astier, Ring Theory, MATH 40630, Corollary 1.3 and Corollary 1.5, p. 6（环运算律与单位；域特例）, https://maths.ucd.ie/~astier/math40630/notes.pdf

## 说明
这些等式在非交换环中也成立。若要在等式两边消去同一个非零因子，还要额外的假设，见 `prop.domain-cancellation`。例如在 $\mathbb Z/6\mathbb Z$ 中，$2\cdot3=2\cdot0$，但 $3\ne0$。

引用：`prop.field-rules`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
