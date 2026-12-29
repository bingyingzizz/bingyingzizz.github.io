# 整体维数的 Ext 判据　`prop.global-dimension-ext`
同侧模的投射维数和内射维数有相同的上确界
layer 32 · 命题 · 消解与维数 · 同调代数
[在星图里打开](../#n=prop.global-dimension-ext)　·　[节点索引](../index.md)

所属主题 · [整体维数](./def.global-dimension.md)

取遍所有左 $R$-模时，$\sup_M\operatorname{pd}_R M=\sup_N\operatorname{id}_R N$，并且这一上确界不超过非负整数 $d$ 当且仅当 $\operatorname{Ext}^{d+1}_R(M,N)=0$ 对每对左模成立。

## 为什么成立（入边，证明在 proofs/）
- [`def.global-dimension`](../nodes/def.global-dimension.md) 整体维数 + [`prop.pd-vanishing`](../nodes/prop.pd-vanishing.md) 投射维数与消失 + [`prop.id-vanishing`](../nodes/prop.id-vanishing.md) 内射维数与消失：交换两个全称量词　[proofs/imp.global-dimension-ext.md](../proofs/imp.global-dimension-ext.md)

- …另有入边，续页见 [第 2 页](./prop.global-dimension-ext.2.md)

refs: C. A. Weibel, An Introduction to Homological Algebra (1994), Theorem 4.1.2, pp. 91–92（右模；左模换反环）

引用：`prop.global-dimension-ext`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
