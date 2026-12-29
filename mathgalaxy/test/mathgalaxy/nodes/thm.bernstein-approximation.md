# Bernstein 多项式逼近　`thm.bernstein-approximation`
Bernstein 多项式逼近（Weierstrass 定理的显式证明）
layer 30 · 定理 · C(K) 与 Stone–Weierstrass · 泛函分析
[在星图里打开](../#n=thm.bernstein-approximation)　·　[节点索引](../index.md)

对连续函数 $f:[0,1]\to\mathbb R$ 及正整数 $n$，令

$$B_n f(x) := \sum_{k=0}^{n} \binom{n}{k} f\!\left(\frac{k}{n}\right) x^k (1 - x)^{n-k} .$$

则 $\|B_n f - f\|_\infty \to 0$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.bernstein-approximation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.bernstein-approximation.5.md)

refs: UC San Diego, Math 210A (Fall 2017), Polynomial Approximation, §1.1, Lemma 1.2 and proof of Theorem 1.1, pp. 5–7

## 说明
Bernstein 多项式给出显式逼近。因权重为实数，对复值函数可分别逼近实部和虚部。用仿射变换可推广到任意非退化紧区间。

引用：`thm.bernstein-approximation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
