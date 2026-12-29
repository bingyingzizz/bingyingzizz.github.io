# 滤过极限的上同调　`prop.filtered-limit-cohomology`
紧 Hausdorff 的滤过极限上，常值系数的上同调是余极限
layer 52 · 命题 · 层上同调 · 同调代数+拓扑学
[在星图里打开](../#n=prop.filtered-limit-cohomology)　·　[节点索引](../index.md)

设 $X = \varprojlim_{i \in I} X_{i}$ 是紧 Hausdorff 空间的余滤过逆极限（过渡映射满），$A$ 是阿贝尔群，看作各空间上的常值层。则对一切 $n \ge 0$，

$$H^{n}(X, A) \cong \varinjlim_{i \in I^{\mathrm{op}}} H^{n}(X_{i}, A).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.filtered-limit-cohomology.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.filtered-limit-cohomology.4.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Proposition 7.3.12, p. 141

## 说明
对非空开集取值为 $A$、空集取零的常值预层，其覆盖上链由神经决定。满投影保持有限开覆盖的神经；这里没有假设常值层在任意开集上的截面经拉回都不变。

引用：`prop.filtered-limit-cohomology`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
