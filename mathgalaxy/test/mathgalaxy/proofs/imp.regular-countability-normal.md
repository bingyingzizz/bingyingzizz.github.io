# 用可数族覆盖开集，再逐项删去另一族的前有限个闭包
`imp.regular-countability-normal` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `def.second-countable` 第二可数空间 + `def.perfectly-normal-space` 完美正规空间 + `def.g-delta` Gδ 集与 Fσ 集 + `def.countable-choice` 可数选择公理 → `prop.regular-countability-normal` 正则空间的两种可数条件

**先覆盖开集。** 设 $O$ 非空且开。由 `prop.t3-shrink`，每个 $x\in O$ 都有开邻域 $W$ 满足 $\overline W\subseteq O$。若点集至多可数，用可数选择为每个 $x\in O$ 取一个这样的邻域。若有可数基，就取所有闭包包含于 $O$ 的基元，它们覆盖 $O$，因为对上述 $x,W$ 可取基元 $G$ 满足 $x\in G\subseteq W$，从而 $\overline G\subseteq\overline W\subseteq O$。

两种情形都得到一列开集 $W_n$，有限时允许重复，使 $O=\bigcup_n W_n=\bigcup_n\overline{W_n}$。空集可取各项均为空。因此每个开集都是 $F_\sigma$ 集。

> 续见 proofs/imp.regular-countability-normal.2.md
