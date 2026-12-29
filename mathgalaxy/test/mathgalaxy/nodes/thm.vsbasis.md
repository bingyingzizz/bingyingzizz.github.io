# 基扩充定理　`thm.vsbasis`
基扩充定理与生成集中的基
layer 19 · 定理 · 向量空间与基 · 抽象代数
[在星图里打开](../#n=thm.vsbasis)　·　[节点索引](../index.md)

设 $V$ 是向量空间，$S\subseteq G\subseteq V$，其中 $S$ 线性无关，$G$ 生成 $V$。则存在 $V$ 的基 $B$ 满足 $S\subseteq B\subseteq G$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.vsbasis.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.vsbasis.3.md)

refs: K. Conrad, Zorn’s Lemma, §4, Theorem 4.1 and Corollaries 4.2–4.3；S. Axler, Linear Algebra Done Right, 4th ed., 2.30, 2.32, pp. 40–41（原书有限维实、复空间的生成表约简和基扩充；本处一般情形由 Zorn 引理证明）

## 说明
取 $G=V$ 可把任一线性无关集扩充成基。取 $S=\emptyset$ 可从任一生成集中选出基。零空间 $\{0\}$ 的基是空集。

证明调用 Zorn 引理，因而依赖选择公理。空间具有一个有限生成表时，由 `thm.steinitz` 不用选择公理就得到一组基。

引用：`thm.vsbasis`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
