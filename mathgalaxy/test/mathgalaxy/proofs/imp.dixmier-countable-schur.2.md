# 预解元的不可数线性无关性
`imp.dixmier-countable-schur` · 推出 · strong 边 · 根 `../`

`thm.schur-lemma-simple-modules` 单模的 Schur 引理 + `def.simple-module` 单模 + `def.module-hom` 模同态 + `thm.fundamental-algebra` 代数基本定理 + `thm.real-uncountable` ℝ 不可数 + `thm.steinitz` Steinitz 交换引理 + `prop.countable-union` 至多可数集的可数并 → `thm.dixmier-countable-schur` 可数维单模的 Schur 引理

由代数基本定理，对每个非零多项式 $Q$，$Q(T)$ 是这类映射与非零纯量的乘积，故可逆。取 $v\ne0$。元素 $(T-c)^{-1}v$（$c\in\mathbb C$）线性无关：若有限和 $\sum_ia_i(T-c_i)^{-1}v=0$，其中 $c_i$ 互异、$a_i\ne0$，两边作用 $\prod_i(T-c_i)$ 得 $Q(T)v=0$，其中 $Q(x)=\sum_ia_i\prod_{k\ne i}(x-c_k)$。因 $Q(c_i)\ne0$，$Q$ 非零，$Q(T)$ 可逆，矛盾。

> 续见 proofs/imp.dixmier-countable-schur.3.md
