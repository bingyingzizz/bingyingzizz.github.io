# 模同态　`def.module-hom`
模同态：保持加法与环作用
layer 9 · 定义 · 模、子模与商模 · 抽象代数
[在星图里打开](../#n=def.module-hom)　·　[节点索引](../index.md)

> 主题与特例见 [第 2 页](./def.module-hom.2.md)

设 $A$ 是含幺环，$M, N$ 是 $A$-模。映射 $f : M \to N$ 称为 **$A$-模同态**，若
$f(m + m') = f(m) + f(m'), \qquad f(a m) = a f(m)$
对一切 $m, m' \in M$、$a \in A$ 成立。

全体 $A$-模同态记 $\operatorname{Hom}_A(M, N)$。有双侧逆模同态的模同态称为**模同构**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 3 页](./def.module-hom.3.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.module-hom.4.md)

refs: Lang, Algebra, Ch. III；Atiyah–Macdonald, Introduction to Commutative Algebra, Ch. 2；V. Astier, Ring Theory, MATH 40630, Definition 2.9, p. 22, https://maths.ucd.ie/~astier/math40630/notes.pdf

## 说明
模同态的核由映到零的元素组成，模同态的像由所有能取到的值组成。两者都是子模，核还能判别单射，见 `prop.module-kernel-image`。

引用：`def.module-hom`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
