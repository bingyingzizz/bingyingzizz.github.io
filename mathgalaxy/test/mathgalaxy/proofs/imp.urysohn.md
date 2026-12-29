# 用二进有理数逐层插入开集
`imp.urysohn` · 推出 · strong 边 · 根 `../`

`prop.normal-shrink` 正规空间的邻域收缩判据 + `def.normal-space` 正规空间 + `def.t1-space` T1 空间 + `prop.continuity-subbasis` 连续性的基与子基判据 + `thm.wellordering` 良序定理 → `lem.urysohn` Урысон 引理

**由正规性构造函数。** 设 $X$ 正规，$A,B$ 是不交闭集。由 `prop.normal-shrink`，闭集 $C$ 包含于开集 $V$ 时，存在开集 $U$ 满足 $C\subseteq U\subseteq\overline U\subseteq V$。由 `thm.wellordering` 将开集族良序化，每次收缩均取首个合适的 $U$，各步选取便唯一确定。取 $U_1=X\setminus B$，先在 $A$ 与 $U_1$ 间选 $U_0$，再在相邻下标 $s<t$ 的 $\overline{U_s}$ 与 $U_t$ 间反复插入 $U_{(s+t)/2}$。于是对 $[0,1]$ 内二进有理数 $s<t$ 都有 $\overline{U_s}\subseteq U_t$。

> 续见 proofs/imp.urysohn.2.md
