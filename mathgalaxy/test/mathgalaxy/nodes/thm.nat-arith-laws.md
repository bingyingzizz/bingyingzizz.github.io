# 自然数的运算律　`thm.nat-arith-laws`
自然数加法、乘法的运算律
layer 12 · 定理 · 数系的构造 · 集合论
[在星图里打开](../#n=thm.nat-arith-laws)　·　[节点索引](../index.md)

所属主题 · [自然数的加法与乘法](./def.nat-arith.md)

在 $\mathbb{N} = \omega$ 上取 `def.nat-arith` 定义的加法与乘法。则对一切 $m, n, k \in \mathbb{N}$：

$$0 + n = n, \qquad S(m) + n = S(m + n),$$

$$m + n = n + m, \qquad (m + n) + k = m + (n + k),$$

$$m \cdot 0 = 0, \qquad m \cdot 1 = m, \qquad m \cdot n = n \cdot m, \qquad (m n) k = m (n k), \qquad m(n + k) = m n + m k,$$

以及**消去律**

$$m + k = n + k \implies m = n.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.nat-arith-laws.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.nat-arith-laws.3.md)

refs: H. B. Enderton, Elements of Set Theory (1977), Ch. 4, Natural Numbers；H. B. Enderton, Elements of Set Theory (1977), Theorem 4K, p. 81 ff., Corollary 4P and Well Ordering of ω, p. 86

> 说明见 `notes/thm.nat-arith-laws.md`

引用：`thm.nat-arith-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
