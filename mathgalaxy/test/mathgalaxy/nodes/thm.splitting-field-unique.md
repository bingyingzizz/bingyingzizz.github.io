# 分裂域的唯一性　`thm.splitting-field-unique`
分裂域唯一：同构意义下
layer 26 · 定理 · 可分性、正规扩张与代数闭包 · 抽象代数
[在星图里打开](../#n=thm.splitting-field-unique)　·　[节点索引](../index.md)

所属主题 · [分裂域](./def.splitting-field.md)

设 $\sigma:F\to F'$ 是域同构，$f\in F[x]$ 非零，$f^{\sigma}$ 是系数像，$K/F$ 与 $K'/F'$ 分别是 $f$ 与 $f^{\sigma}$ 的分裂域。则 $\sigma$ 可延拓为域同构 $K\to K'$；特别地，$f$ 在 $F$ 上的任意两个分裂域是 $F$-同构的。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.splitting-field-unique.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.splitting-field-unique.4.md)

refs: J. S. Milne, Fields and Galois Theory (v5.10), Proposition 2.12 and Corollary 2.13, pp. 29–30

## 说明
唯一性针对分裂域的同构类。即使固定基域，同构也可能有多个。例如 $x^2+1$ 在 $\mathbb R$ 上的分裂域是 $\mathbb C$，恒等映射与复共轭都固定 $\mathbb R$，却把 $i$ 送到不同的根。

引用：`thm.splitting-field-unique`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
