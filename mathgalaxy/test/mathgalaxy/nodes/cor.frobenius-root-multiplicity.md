# 正特征下根的精确重数　`cor.frobenius-root-multiplicity`
正特征下根的精确重数
layer 23 · 推论 · 可分性、正规扩张与代数闭包 · 抽象代数
[在星图里打开](../#n=cor.frobenius-root-multiplicity)　·　[节点索引](../index.md)

设 $F$ 特征为 $p>0$，$f(X)=g(X^{p^e})$，其中 $e\ge0$ 为整数，$g\in F[X]$ 为非常数可分多项式（即在分裂域中无重根）。则 $f$ 的每个根在其分裂域中恰有重数 $p^e$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.frobenius-root-multiplicity.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./cor.frobenius-root-multiplicity.5.md)

refs: J. S. Milne, Fields and Galois Theory (v5.10), proof of Proposition 2.20, p. 32 and Exercise 2-6, p. 34（Frobenius 代换对根重数的作用）

## 说明
与 `thm.irreducible-frobenius-form` 合用：特征 $p$ 的域上，不可约多项式可唯一写成 $g(X^{p^e})$，其中 $g$ 不可约且 $g'\ne0$，由 `cor.irreducible-inseparable` 知 $g$ 可分。所以不可约多项式的所有根重数相同，都等于 $p^e$。

引用：`cor.frobenius-root-multiplicity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
