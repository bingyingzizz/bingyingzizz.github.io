# 环同态　`def.ring-hom`
环同态、核与像
layer 8 · 定义 · 环、理想与局部化 · 抽象代数
[在星图里打开](../#n=def.ring-hom)　·　[节点索引](../index.md)

特例 · [固定基域的域嵌入](./def.base-field-embedding.md)
相关性质与结果 · [环同态的核与像](./prop.ring-kernel-image.md)

设 $R, S$ 是含幺环。映射 $f : R \to S$ 称为**环同态**，若
$f(a+b) = f(a)+f(b), \qquad f(ab) = f(a)f(b), \qquad f(1_R) = 1_S$
对一切 $a, b \in R$ 成立。

**核** $\ker f := \{\, a \in R : f(a) = 0 \,\}$，**像** $\operatorname{im} f:=f(R)$。双射的环同态称为**环同构**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.ring-hom.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.ring-hom.3.md)

refs: Lang, Algebra, Ch. II；Atiyah–Macdonald, Introduction to Commutative Algebra, Ch. 1；V. Astier, Ring Theory, MATH 40630, Definition 1.8, p. 7 and preceding discussion of kernels, p. 8, https://maths.ucd.ie/~astier/math40630/notes.pdf

> 说明见 `notes/def.ring-hom.md`

引用：`def.ring-hom`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
