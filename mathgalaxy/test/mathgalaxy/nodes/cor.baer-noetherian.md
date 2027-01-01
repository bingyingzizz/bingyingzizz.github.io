# 左 Noether 环上的 Baer 判据　`cor.baer-noetherian`
左 Noether 环上只需对有限生成左理想检验内射性
layer 12 · 推论 · 内射模与可除群 · 同调代数
[在星图里打开](../#n=cor.baer-noetherian)　·　[节点索引](../index.md)

一般结论 · [内射的理想判据](./thm.baer-criterion.md)

设 $R$ 是左 Noether 环，即 $R$ 是含幺环，且作为自身上的左模是 Noether 模。设 $I$ 是左 $R$-模。则 $I$ 内射，当且仅当对每个有限生成左理想 $J\subseteq R$ 与每个 $R$-线性映射 $f:J\to I$，都存在 $x\in I$ 使
$$f(a)=ax\qquad(\forall a\in J).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.baer-noetherian.2.md)

refs: C. A. Weibel, An Introduction to Homological Algebra (1994), §2.3, Baer's Criterion 2.3.1, p. 39（一般判据，原书写右模；Noether 情形由本条推出）

## 说明
Noether 条件只用来保证每个左理想都有限生成。去掉它以后必要性仍成立，充分性可以失败，见 `ex.fg-ideal-test-not-injective`。

引用：`cor.baer-noetherian`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
