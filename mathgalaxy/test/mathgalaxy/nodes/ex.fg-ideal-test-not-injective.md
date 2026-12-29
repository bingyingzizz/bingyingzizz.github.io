# 有限生成理想检验不足以判定内射　`ex.fg-ideal-test-not-injective`
通过有限生成理想检验而不内射的模
layer 11 · 例 · 内射模与可除群 · 同调代数
[在星图里打开](../#n=ex.fg-ideal-test-not-injective)　·　[节点索引](../index.md)

所属主题 · [内射的理想判据](./thm.baer-criterion.md)

设 $k$ 是域，$R=k^{\mathbb N}$ 按坐标相加和相乘，$I$ 是只有有限个非零坐标的序列组成的理想。

1. 对 $R$ 的每个有限生成理想 $J$ 与每个 $R$-线性映射 $f:J\to I$，存在 $x\in I$ 使 $f(a)=ax$ 对所有 $a\in J$ 成立。
2. $I$ 不是内射 $R$-模。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./ex.fg-ideal-test-not-injective.2.md)

refs: C. A. Weibel, An Introduction to Homological Algebra (1994), §2.3, Baer's Criterion 2.3.1, p. 39（须检验的全部理想；有限生成检验不足的反例在此直接证明）

## 说明
恒等映射 $I\to I$ 就是一个不能延拓到 $R$ 的映射。对照 `cor.baer-noetherian`，可知 $R$ 作为自身上的模不是 Noether 模。

引用：`ex.fg-ideal-test-not-injective`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
