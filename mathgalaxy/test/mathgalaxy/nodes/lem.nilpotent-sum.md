# 幂零自同态之和　`lem.nilpotent-sum`
幂零自同态之和
layer 29 · 引理 · 代数表示与结构分解 · 抽象代数
[在星图里打开](../#n=lem.nilpotent-sum)　·　[节点索引](../index.md)

所属主题 · [不可分解表示](./def.indecomposable-representation.md)

设 $V$ 是有限维不可分解表示，$r,\eta\in\operatorname{End}_A(V)$ 幂零。则 $r+\eta$ 幂零。

## 为什么成立（入边，证明在 proofs/）
- [`lem.endomorphism-local`](../nodes/lem.endomorphism-local.md) 自同态环是局部环 + [`def.nilpotent`](../nodes/def.nilpotent.md) 幂零：利用局部自同态环　[proofs/imp.nilpotent-sum.md](../proofs/imp.nilpotent-sum.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, Lemma 2.20(ii), p. 29（有限和）

- …另有入边，续页见 [第 2 页](./lem.nilpotent-sum.2.md)

## 说明
不可分解性不可省。取 $A=F$ 按标量作用于 $V=F^2$，令 $r=E_{12}$、$\eta=E_{21}$，两者幂零但 $r+\eta$ 可逆。
无须假设 $r,\eta$ 交换。

引用：`lem.nilpotent-sum`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
