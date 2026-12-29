# 把没有有限子覆盖的开覆盖扩充到极大
`imp.alexander-subbase` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `def.topology-base` 基与子基 + `def.compact` 紧 → `lem.alexander-subbase` Alexander 子基引理

紧空间的任意开覆盖都有有限子覆盖，当然包括子基覆盖。反过来，假设每个子基覆盖都有有限子覆盖，但有开覆盖 $\mathcal U$ 没有有限子覆盖。

把包含 $\mathcal U$ 且仍无有限子覆盖的开集族按包含关系排序。空链以 $\mathcal U$ 为上界。非空链的并仍覆盖空间，且其中任意有限多个成员已同属链中的某一族，因而不能覆盖空间。由 `lem.zorn` 取极大元 $\mathcal M$。

固定 $x\in X$，取 $x\in U\in\mathcal M$。按 `def.topology-base` 的子基条件，有 $x\in S_1\cap\cdots\cap S_n\subseteq U$，各 $S_i$ 属于子基。这里 $n>0$，否则 $U=X$ 就已覆盖全空间。

> 续见 proofs/imp.alexander-subbase.2.md
