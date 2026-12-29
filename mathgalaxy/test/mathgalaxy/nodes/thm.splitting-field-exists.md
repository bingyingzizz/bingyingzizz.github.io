# 分裂域的存在性　`thm.splitting-field-exists`
分裂域存在：次数不超过 $n!$
layer 25 · 定理 · 可分性、正规扩张与代数闭包 · 抽象代数
[在星图里打开](../#n=thm.splitting-field-exists)　·　[节点索引](../index.md)

所属主题 · [分裂域](./def.splitting-field.md)

设 $F$ 是域、$f\in F[x]$ 非零，$n=\deg f$。则 $f$ 在 $F$ 上有分裂域 $K$，且 $[K:F]\le n!$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.polynomial-galois-group-choice`](../nodes/prop.polynomial-galois-group-choice.md) 多项式的 Galois 群与分裂域的选择

- …另有出边，续页见 [第 5 页](./thm.splitting-field-exists.5.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.splitting-field-exists.2.md)

refs: J. S. Milne, Fields and Galois Theory (v5.10), Proposition 2.7, p. 29

## 说明
上界不必达到。例如 $X^3-1$ 在有理数域上已有根 $1$，剩下的二次因子只需再添一个根。

引用：`thm.splitting-field-exists`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
